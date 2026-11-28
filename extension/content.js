"use strict";(()=>{var ZD=Object.create;var Cx=Object.defineProperty;var JD=Object.getOwnPropertyDescriptor;var QD=Object.getOwnPropertyNames;var tF=Object.getPrototypeOf,eF=Object.prototype.hasOwnProperty;var Ur=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Wr=(r,t)=>{for(var e in t)Cx(r,e,{get:t[e],enumerable:!0})},rF=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of QD(t))!eF.call(r,n)&&n!==e&&Cx(r,n,{get:()=>t[n],enumerable:!(o=JD(t,n))||o.enumerable});return r};var vx=(r,t,e)=>(e=r!=null?ZD(tF(r)):{},rF(t||!r||!r.__esModule?Cx(e,"default",{value:r,enumerable:!0}):e,r));var IC=Ur((vq,vC)=>{vC.exports=xe;var Hr=null;try{Hr=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function xe(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}xe.prototype.__isLong__;Object.defineProperty(xe.prototype,"__isLong__",{value:!0});function Er(r){return(r&&r.__isLong__)===!0}xe.isLong=Er;var mC={},dC={};function Mi(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=dC[r],o)?o:(e=be(r,(r|0)<0?-1:0,!0),n&&(dC[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=mC[r],o)?o:(e=be(r,r<0?-1:0,!1),n&&(mC[r]=e),e))}xe.fromInt=Mi;function Kr(r,t){if(isNaN(r))return t?Oi:qr;if(t){if(r<0)return Oi;if(r>=bC)return CC}else{if(r<=-gC)return Nr;if(r+1>=gC)return wC}return r<0?Kr(-r,t).neg():be(r%fl|0,r/fl|0,t)}xe.fromNumber=Kr;function be(r,t,e){return new xe(r,t,e)}xe.fromBits=be;var mm=Math.pow;function _x(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return qr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return _x(r.substring(1),t,e).neg();for(var n=Kr(mm(e,8)),s=qr,i=0;i<r.length;i+=8){var a=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+a),e);if(a<8){var c=Kr(mm(e,a));s=s.mul(c).add(Kr(l))}else s=s.mul(n),s=s.add(Kr(l))}return s.unsigned=t,s}xe.fromString=_x;function bo(r,t){return typeof r=="number"?Kr(r,t):typeof r=="string"?_x(r,t):be(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}xe.fromValue=bo;var hC=65536,NF=1<<24,fl=hC*hC,bC=fl*fl,gC=bC/2,xC=Mi(NF),qr=Mi(0);xe.ZERO=qr;var Oi=Mi(0,!0);xe.UZERO=Oi;var pl=Mi(1);xe.ONE=pl;var yC=Mi(1,!0);xe.UONE=yC;var Fx=Mi(-1);xe.NEG_ONE=Fx;var wC=be(-1,2147483647,!1);xe.MAX_VALUE=wC;var CC=be(-1,-1,!0);xe.MAX_UNSIGNED_VALUE=CC;var Nr=be(0,-2147483648,!1);xe.MIN_VALUE=Nr;var pt=xe.prototype;pt.toInt=function(){return this.unsigned?this.low>>>0:this.low};pt.toNumber=function(){return this.unsigned?(this.high>>>0)*fl+(this.low>>>0):this.high*fl+(this.low>>>0)};pt.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(Nr)){var e=Kr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Kr(mm(t,6),this.unsigned),i=this,a="";;){var l=i.div(s),c=i.sub(l.mul(s)).toInt()>>>0,u=c.toString(t);if(i=l,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};pt.getHighBits=function(){return this.high};pt.getHighBitsUnsigned=function(){return this.high>>>0};pt.getLowBits=function(){return this.low};pt.getLowBitsUnsigned=function(){return this.low>>>0};pt.getNumBitsAbs=function(){if(this.isNegative())return this.eq(Nr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};pt.isZero=function(){return this.high===0&&this.low===0};pt.eqz=pt.isZero;pt.isNegative=function(){return!this.unsigned&&this.high<0};pt.isPositive=function(){return this.unsigned||this.high>=0};pt.isOdd=function(){return(this.low&1)===1};pt.isEven=function(){return(this.low&1)===0};pt.equals=function(t){return Er(t)||(t=bo(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};pt.eq=pt.equals;pt.notEquals=function(t){return!this.eq(t)};pt.neq=pt.notEquals;pt.ne=pt.notEquals;pt.lessThan=function(t){return this.comp(t)<0};pt.lt=pt.lessThan;pt.lessThanOrEqual=function(t){return this.comp(t)<=0};pt.lte=pt.lessThanOrEqual;pt.le=pt.lessThanOrEqual;pt.greaterThan=function(t){return this.comp(t)>0};pt.gt=pt.greaterThan;pt.greaterThanOrEqual=function(t){return this.comp(t)>=0};pt.gte=pt.greaterThanOrEqual;pt.ge=pt.greaterThanOrEqual;pt.compare=function(t){if(Er(t)||(t=bo(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};pt.comp=pt.compare;pt.negate=function(){return!this.unsigned&&this.eq(Nr)?Nr:this.not().add(pl)};pt.neg=pt.negate;pt.add=function(t){Er(t)||(t=bo(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,i=t.high>>>16,a=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,p=0,f=0,m=0;return m+=s+c,f+=m>>>16,m&=65535,f+=n+l,p+=f>>>16,f&=65535,p+=o+a,u+=p>>>16,p&=65535,u+=e+i,u&=65535,be(f<<16|m,u<<16|p,this.unsigned)};pt.subtract=function(t){return Er(t)||(t=bo(t)),this.add(t.neg())};pt.sub=pt.subtract;pt.multiply=function(t){if(this.isZero())return qr;if(Er(t)||(t=bo(t)),Hr){var e=Hr.mul(this.low,this.high,t.low,t.high);return be(e,Hr.get_high(),this.unsigned)}if(t.isZero())return qr;if(this.eq(Nr))return t.isOdd()?Nr:qr;if(t.eq(Nr))return this.isOdd()?Nr:qr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(xC)&&t.lt(xC))return Kr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=t.high>>>16,l=t.high&65535,c=t.low>>>16,u=t.low&65535,p=0,f=0,m=0,d=0;return d+=i*u,m+=d>>>16,d&=65535,m+=s*u,f+=m>>>16,m&=65535,m+=i*c,f+=m>>>16,m&=65535,f+=n*u,p+=f>>>16,f&=65535,f+=s*c,p+=f>>>16,f&=65535,f+=i*l,p+=f>>>16,f&=65535,p+=o*u+n*c+s*l+i*a,p&=65535,be(m<<16|d,p<<16|f,this.unsigned)};pt.mul=pt.multiply;pt.divide=function(t){if(Er(t)||(t=bo(t)),t.isZero())throw Error("division by zero");if(Hr){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Hr.div_u:Hr.div_s)(this.low,this.high,t.low,t.high);return be(e,Hr.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Oi:qr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Oi;if(t.gt(this.shru(1)))return yC;s=Oi}else{if(this.eq(Nr)){if(t.eq(pl)||t.eq(Fx))return Nr;if(t.eq(Nr))return pl;var i=this.shr(1);return o=i.div(t).shl(1),o.eq(qr)?t.isNegative()?pl:Fx:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(Nr))return this.unsigned?Oi:qr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=qr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var a=Math.ceil(Math.log(o)/Math.LN2),l=a<=48?1:mm(2,a-48),c=Kr(o),u=c.mul(t);u.isNegative()||u.gt(n);)o-=l,c=Kr(o,this.unsigned),u=c.mul(t);c.isZero()&&(c=pl),s=s.add(c),n=n.sub(u)}return s};pt.div=pt.divide;pt.modulo=function(t){if(Er(t)||(t=bo(t)),Hr){var e=(this.unsigned?Hr.rem_u:Hr.rem_s)(this.low,this.high,t.low,t.high);return be(e,Hr.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};pt.mod=pt.modulo;pt.rem=pt.modulo;pt.not=function(){return be(~this.low,~this.high,this.unsigned)};pt.and=function(t){return Er(t)||(t=bo(t)),be(this.low&t.low,this.high&t.high,this.unsigned)};pt.or=function(t){return Er(t)||(t=bo(t)),be(this.low|t.low,this.high|t.high,this.unsigned)};pt.xor=function(t){return Er(t)||(t=bo(t)),be(this.low^t.low,this.high^t.high,this.unsigned)};pt.shiftLeft=function(t){return Er(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?be(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):be(0,this.low<<t-32,this.unsigned)};pt.shl=pt.shiftLeft;pt.shiftRight=function(t){return Er(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?be(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):be(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};pt.shr=pt.shiftRight;pt.shiftRightUnsigned=function(t){if(Er(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return be(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?be(e,0,this.unsigned):be(e>>>t-32,0,this.unsigned)};pt.shru=pt.shiftRightUnsigned;pt.shr_u=pt.shiftRightUnsigned;pt.toSigned=function(){return this.unsigned?be(this.low,this.high,!1):this};pt.toUnsigned=function(){return this.unsigned?this:be(this.low,this.high,!0)};pt.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};pt.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};pt.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};xe.fromBytes=function(t,e,o){return o?xe.fromBytesLE(t,e):xe.fromBytesBE(t,e)};xe.fromBytesLE=function(t,e){return new xe(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};xe.fromBytesBE=function(t,e){return new xe(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var c0=Ur(()=>{});var u0=Ur(()=>{});var N0=Ur((T0,Db)=>{(function(r,t,e){function o(a){var l=this,c=i();l.next=function(){var u=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=u-(l.c=u|0)},l.c=1,l.s0=c(" "),l.s1=c(" "),l.s2=c(" "),l.s0-=c(a),l.s0<0&&(l.s0+=1),l.s1-=c(a),l.s1<0&&(l.s1+=1),l.s2-=c(a),l.s2<0&&(l.s2+=1),c=null}function n(a,l){return l.c=a.c,l.s0=a.s0,l.s1=a.s1,l.s2=a.s2,l}function s(a,l){var c=new o(a),u=l&&l.state,p=c.next;return p.int32=function(){return c.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,c),p.state=function(){return n(c,{})}),p}function i(){var a=4022871197,l=function(c){c=String(c);for(var u=0;u<c.length;u++){a+=c.charCodeAt(u);var p=.02519603282416938*a;a=p>>>0,p-=a,p*=a,a=p>>>0,p-=a,a+=p*4294967296}return(a>>>0)*23283064365386963e-26};return l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(T0,typeof Db=="object"&&Db,typeof define=="function"&&define)});var $0=Ur((E0,Fb)=>{(function(r,t,e){function o(i){var a=this,l="";a.x=0,a.y=0,a.z=0,a.w=0,a.next=function(){var u=a.x^a.x<<11;return a.x=a.y,a.y=a.z,a.z=a.w,a.w^=a.w>>>19^u^u>>>8},i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(E0,typeof Fb=="object"&&Fb,typeof define=="function"&&define)});var R0=Ur((A0,_b)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.x^a.x>>>2;return a.x=a.y,a.y=a.z,a.z=a.w,a.w=a.v,(a.d=a.d+362437|0)+(a.v=a.v^a.v<<4^(u^u<<1))|0},a.x=0,a.y=0,a.z=0,a.w=0,a.v=0,i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,c==l.length&&(a.d=a.x<<10^a.x>>>4),a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a.v=i.v,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(A0,typeof _b=="object"&&_b,typeof define=="function"&&define)});var F0=Ur((D0,Ob)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.x,u=a.i,p,f,m;return p=c[u],p^=p>>>7,f=p^p<<24,p=c[u+1&7],f^=p^p>>>10,p=c[u+3&7],f^=p^p>>>3,p=c[u+4&7],f^=p^p<<7,p=c[u+7&7],p=p^p<<13,f^=p^p<<9,c[u]=f,a.i=u+1&7,f};function l(c,u){var p,f,m=[];if(u===(u|0))f=m[0]=u;else for(u=""+u,p=0;p<u.length;++p)m[p&7]=m[p&7]<<15^u.charCodeAt(p)+m[p+1&7]<<13;for(;m.length<8;)m.push(0);for(p=0;p<8&&m[p]===0;++p);for(p==8?f=m[7]=-1:f=m[p],c.x=m,c.i=0,p=256;p>0;--p)c.next()}l(a,i)}function n(i,a){return a.x=i.x.slice(),a.i=i.i,a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(c.x&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(D0,typeof Ob=="object"&&Ob,typeof define=="function"&&define)});var O0=Ur((_0,Mb)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.w,u=a.X,p=a.i,f,m;return a.w=c=c+1640531527|0,m=u[p+34&127],f=u[p=p+1&127],m^=m<<13,f^=f<<17,m^=m>>>15,f^=f>>>12,m=u[p]=m^f,a.i=p,m+(c^c>>>16)|0};function l(c,u){var p,f,m,d,h,g=[],x=128;for(u===(u|0)?(f=u,u=null):(u=u+"\0",f=0,x=Math.max(x,u.length)),m=0,d=-32;d<x;++d)u&&(f^=u.charCodeAt((d+32)%u.length)),d===0&&(h=f),f^=f<<10,f^=f>>>15,f^=f<<4,f^=f>>>13,d>=0&&(h=h+1640531527|0,p=g[d&127]^=f+h,m=p==0?m+1:0);for(m>=128&&(g[(u&&u.length||0)&127]=-1),m=127,d=512;d>0;--d)f=g[m+34&127],p=g[m=m+1&127],f^=f<<13,p^=p<<17,f^=f>>>15,p^=p>>>12,g[m]=f^p;c.w=h,c.X=g,c.i=m}l(a,i)}function n(i,a){return a.i=i.i,a.w=i.w,a.X=i.X.slice(),a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(c.X&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(_0,typeof Mb=="object"&&Mb,typeof define=="function"&&define)});var L0=Ur((M0,Lb)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.b,p=a.c,f=a.d,m=a.a;return u=u<<25^u>>>7^p,p=p-f|0,f=f<<24^f>>>8^m,m=m-u|0,a.b=u=u<<20^u>>>12^p,a.c=p=p-f|0,a.d=f<<16^p>>>16^m,a.a=m-u|0},a.a=0,a.b=0,a.c=-1640531527,a.d=1367130551,i===Math.floor(i)?(a.a=i/4294967296|0,a.b=i|0):l+=i;for(var c=0;c<l.length+20;c++)a.b^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.a=i.a,a.b=i.b,a.c=i.c,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(M0,typeof Lb=="object"&&Lb,typeof define=="function"&&define)});var P0=Ur(()=>{});var B0=Ur((z0,Lm)=>{(function(r,t,e){var o=256,n=6,s=52,i="random",a=e.pow(o,n),l=e.pow(2,s),c=l*2,u=o-1,p;function f(C,w,v){var S=[];w=w==!0?{entropy:!0}:w||{};var E=g(h(w.entropy?[C,y(t)]:C??x(),3),S),A=new m(S),F=function(){for(var _=A.g(n),z=a,B=0;_<l;)_=(_+B)*o,z*=o,B=A.g(1);for(;_>=c;)_/=2,z/=2,B>>>=1;return(_+B)/z};return F.int32=function(){return A.g(4)|0},F.quick=function(){return A.g(4)/4294967296},F.double=F,g(y(A.S),t),(w.pass||v||function(_,z,B,V){return V&&(V.S&&d(V,A),_.state=function(){return d(A,{})}),B?(e[i]=_,z):_})(F,E,"global"in w?w.global:this==e,w.state)}function m(C){var w,v=C.length,S=this,E=0,A=S.i=S.j=0,F=S.S=[];for(v||(C=[v++]);E<o;)F[E]=E++;for(E=0;E<o;E++)F[E]=F[A=u&A+C[E%v]+(w=F[E])],F[A]=w;(S.g=function(_){for(var z,B=0,V=S.i,W=S.j,G=S.S;_--;)z=G[V=u&V+1],B=B*o+G[u&(G[V]=G[W=u&W+z])+(G[W]=z)];return S.i=V,S.j=W,B})(o)}function d(C,w){return w.i=C.i,w.j=C.j,w.S=C.S.slice(),w}function h(C,w){var v=[],S=typeof C,E;if(w&&S=="object")for(E in C)try{v.push(h(C[E],w-1))}catch{}return v.length?v:S=="string"?C:C+"\0"}function g(C,w){for(var v=C+"",S,E=0;E<v.length;)w[u&E]=u&(S^=w[u&E]*19)+v.charCodeAt(E++);return y(w)}function x(){try{var C;return p&&(C=p.randomBytes)?C=C(o):(C=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(C)),y(C)}catch{var w=r.navigator,v=w&&w.plugins;return[+new Date,r,v,r.screen,y(t)]}}function y(C){return String.fromCharCode.apply(0,C)}if(g(e.random(),t),typeof Lm=="object"&&Lm.exports){Lm.exports=f;try{p=P0()}catch{}}else typeof define=="function"&&define.amd?define(function(){return f}):e["seed"+i]=f})(typeof self<"u"?self:z0,[],Math)});var Pb=Ur((itt,V0)=>{var nM=N0(),sM=$0(),iM=R0(),aM=F0(),lM=O0(),cM=L0(),Xi=B0();Xi.alea=nM;Xi.xor128=sM;Xi.xorwow=iM;Xi.xorshift7=aM;Xi.xor4096=lM;Xi.tychei=cM;V0.exports=Xi});var ni=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},sn=class{refCount(t){return Tr("refCount")}incRef(t){return Tr("incRef")}timerAvailable(){return!0}time(t){return Tr("time")}read(t){return Tr("read")}readSync(t){return Tr("readSync")}readToGPU(t,e){return Tr("readToGPU")}numDataIds(){return Tr("numDataIds")}disposeData(t,e){return Tr("disposeData")}write(t,e,o){return Tr("write")}move(t,e,o,n,s){return Tr("move")}createTensorFromGPUData(t,e,o){return Tr("createTensorFromGPUData")}memory(){return Tr("memory")}floatPrecision(){return Tr("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Tr("dispose")}};function Tr(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function rC(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Mf(r,t,e)}function oF(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Mf(r,e,o),Mf(t,e,o)}function Ia(r,t,e){return Math.max(r,Math.min(t,e))}function nF(r){return r%2===0?r:r+1}function Mf(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function sF(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function iF(r,t){let e=Math.random();return t*e+(1-e)*r}function aF(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function T(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Lf(r,t,e=""){T(Xn(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function ii(r){T(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function zt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function lF(r){return r.length===0}function cF(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function Xn(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function ai(r){return r%1===0}function uF(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function pF(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function fF(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return rC(t),t}function li(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function mF(r,t=n=>0,e,o){return new Promise((n,s)=>{let i=0,a=()=>{if(r()){n();return}i++;let l=t(i);if(e!=null&&i>=e){s();return}o!=null?o(a,l):setTimeout(a,l)};a()})}function dF(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function $e(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),T(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),T(r.every(o=>ai(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Ix(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:$e(t,r).sort(),i=0;for(let a=0;a<r.length;++a){if(s!=null){if(s[i]===a&&r[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${r[a]}' is not 1`);(s[i]==null||s[i]>a)&&r[a]===1&&(e.push(r[a]),o.push(a)),s[i]<=a&&i++}r[a]!==1&&(e.push(r[a]),o.push(a))}return{newShape:e,keptDims:o}}function hF(r,t){return Pf(r,t)}function Pf(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function Sx(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function kx(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function gF(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Sa(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Tx(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function ka(r){return typeof r=="string"||r instanceof String}function oC(r){return typeof r=="boolean"}function nC(r){return typeof r=="number"}function Yn(r){return Array.isArray(r)?Yn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":nC(r)?"float32":ka(r)?"string":oC(r)?"bool":"float32"}function Ta(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Na(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Mo(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function sC(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let i=0;i<s;i++)n[i]=e[r+i]}else{let s=t[0],i=t.slice(1),a=i.reduce((l,c)=>l*c)*(o?2:1);for(let l=0;l<s;l++)n[l]=sC(r+l*a,i,e,o)}return n}function si(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return sC(0,r,t,e)}function xF(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function Hc(r,t){let e=Ea(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Ea(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function bF(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return si(r,new Float32Array(e));if(t==="int32")return si(r,new Int32Array(e));if(t==="bool")return si(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Ve(r){r.forEach(t=>{T(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function yF(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function wF(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function ci(r){return r&&r.then&&typeof r.then=="function"}var iC="tfjsflags",Kc=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=vF,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(M().getBool("IS_TEST")||M().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];M().getBool("IS_TEST")||M().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(ci(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);iC in t&&t[iC].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=SF(n,s)})}};function vF(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(IF(t,o[0],o[1]),o.join("="))),t}function IF(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function SF(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function M(){return Nx}var Nx=null;function aC(r){Nx=r}var Ex;function $x(){if(Ex==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Ex=r}return Ex}function kF(){let r=$x();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function qc(r,t){let e=kF();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var ui="Acos",pi="Acosh";var $a="AddN";var Zn="ArgMax",Aa="ArgMin",fi="Asin",mi="Asinh",di="Atan",hi="Atanh",gi="Atan2",Jn="AvgPool",Ra="AvgPoolGrad",Qn="AvgPool3D",Da="AvgPool3DGrad",ts="BatchMatMul",es="BatchToSpaceND",Fa="Bincount",jc="BitwiseAnd",lC="BroadcastTo",zf="BroadcastArgs",Lo="Cast",xi="Ceil",an="ClipByValue",_a="Complex",rs="ComplexAbs",os="Concat",ns="Conv2D",Oa="Conv2DBackpropFilter",ss="Conv2DBackpropInput",is="Conv3D",Ma="Conv3DBackpropFilterV2",La="Conv3DBackpropInputV2";var ln="Cosh",Pa="Cumprod",as="Cumsum",za="CropAndResize",Ba="DenseBincount",Bf="DepthToSpace",ls="DepthwiseConv2dNative",Va="DepthwiseConv2dNativeBackpropFilter",Ga="DepthwiseConv2dNativeBackpropInput",Vf="Diag",Ua="Dilation2D",Xc="Dilation2DBackpropInput",Yc="Dilation2DBackpropFilter",Zc="Draw",cn="RealDiv",Wa="Einsum";var Ha="EluGrad";var bi="Equal";var cs="ExpandDims",yi="Expm1";var Ka="Fill",qa="FlipLeftRight",un="Floor",pn="FloorDiv",us="FusedBatchNorm",ps="GatherV2",Gf="GatherNd",wi="Greater",fn="GreaterEqual",Po="Identity",Uf="IFFT",ja="Imag",Ci="IsFinite",vi="IsInf",Ii="IsNan",fs="LeakyRelu",Si="Less",ki="LessEqual",Wf="LinSpace";var mn="Log1p",Ti="LogicalAnd",Ni="LogicalNot",Jc="LogicalOr";var cC="LogSoftmax";var Xa="LRNGrad";var dn="Maximum",ms="MaxPool",Ya="MaxPoolGrad",ds="MaxPool3D",Za="MaxPool3DGrad",Hf="MaxPoolWithArgmax",hs="Mean";var hn="Minimum",Ja="MirrorPad";var Kf="Multinomial",gn="Multiply";var Ei="NotEqual",Qa="NonMaxSuppressionV3",tl="NonMaxSuppressionV4",el="NonMaxSuppressionV5",gs="OnesLike",xs="OneHot",bs="Pack",ys="PadV2";var ws="Prelu",rl="Prod",qf="RaggedGather",jf="RaggedRange",Xf="RaggedTensorToTensor",ol="Range",nl="Real",$i="Reciprocal",xn="Relu",Cs="Reshape",vs="ResizeNearestNeighbor",sl="ResizeNearestNeighborGrad",Is="ResizeBilinear",il="ResizeBilinearGrad",bn="Relu6",Ss="Reverse",yn="Round",wn="Rsqrt",Yf="ScatterNd",Zf="TensorScatterUpdate",Jf="SearchSorted",ks="Select",Cn="Selu",Ts="Slice";var vn="Sinh",Ai="Sign",In="Sigmoid",Sn="Softplus",kn="Sqrt";var Ns="SpaceToBatchND",Es="SplitV",$s="Softmax",Qf="SparseFillEmptyRows",tm="SparseReshape",em="SparseSegmentMean",rm="SparseSegmentSum",om="SparseToDense",Ri="SquaredDifference",al="Square",Qc="StaticRegexReplace",nm="StridedSlice",sm="StringNGrams",im="StringSplit",am="StringToHashBucketFast";var Tn="Tanh",zo="Tile",lm="TopK",ll="Transform",Bo="Transpose",cm="Unique",As="Unpack",Rs="UnsortedSegmentSum";var Ds="ZerosLike",Nn="Step",tu="FromPixels",cl="RotateWithOffset",Di="_FusedMatMul",Fi="FusedConv2D",_i="FusedDepthwiseConv2D";function Vo(...r){M().getBool("IS_TEST")||M().getBool("PROD")||console.warn(...r)}function TF(...r){M().getBool("IS_TEST")||M().getBool("PROD")||console.log(...r)}var um=qc("kernelRegistry",()=>new Map),Ax=qc("gradRegistry",()=>new Map);function ul(r,t){let e=fC(r,t);return um.get(e)}function Rx(r){return Ax.get(r)}function Dx(r){let t=um.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,i]=n,[a]=s.split("_");a===r&&e.push(i)}return e}function pm(r){let{kernelName:t,backendName:e}=r,o=fC(t,e);um.has(o)&&Vo(`The kernel '${t}' for backend '${e}' is already registered`),um.set(o,r)}function pC(r){let{kernelName:t}=r;Ax.has(t)&&M().getBool("DEBUG")&&Vo(`Overriding the gradient for '${t}'`),Ax.set(t,r)}function fC(r,t){return`${t}_${r}`}var b={};Wr(b,{arraysEqual:()=>Xn,arraysEqualWithNull:()=>cF,assert:()=>T,assertNonNegativeIntegerDimensions:()=>Ve,assertNonNull:()=>ii,assertShapesMatch:()=>Lf,bytesFromStringArray:()=>Tx,bytesPerElement:()=>Sa,checkConversionForErrors:()=>Sx,clamp:()=>Ia,computeStrides:()=>Mo,convertBackendValuesAndArrayBuffer:()=>xF,createScalarValue:()=>FF,createShuffledIndices:()=>fF,decodeString:()=>hl,distSquared:()=>aF,encodeString:()=>dl,fetch:()=>OF,fingerPrint64:()=>DF,flatten:()=>_s,getArrayFromDType:()=>Pf,getTypedArrayFromDType:()=>hF,hasEncodingLoss:()=>gF,hexToLong:()=>eu,indexToLoc:()=>wF,inferDtype:()=>Yn,inferFromImplicitShape:()=>dF,isBoolean:()=>oC,isFunction:()=>Ta,isInt:()=>ai,isNumber:()=>nC,isPromise:()=>ci,isScalarShape:()=>lF,isString:()=>ka,isTypedArray:()=>Qe,isValidDtype:()=>kx,locToIndex:()=>yF,makeOnesTypedArray:()=>Hc,makeZerosNestedTypedArray:()=>bF,makeZerosTypedArray:()=>Ea,nearestDivisor:()=>Na,nearestLargerEven:()=>nF,now:()=>zi,parseAxisParam:()=>$e,randUniform:()=>iF,repeatedTry:()=>mF,rightPad:()=>li,shuffle:()=>rC,shuffleCombo:()=>oF,sizeFromShape:()=>zt,sizeToSquarishShape:()=>pF,squeezeShape:()=>Ix,sum:()=>sF,swap:()=>Mf,tanh:()=>uF,toNestedArray:()=>si,toTypedArray:()=>ml});function fm(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Mx=vx(IC());var Pi=Mx.default||Mx;function eu(r){return Pi.fromString(r,!0,16)}var kC=eu("c3a5c85c97cb3127"),Li=eu("b492b66fbe98f273"),ir=eu("9ae16a3b2f90404f");function Ox(r){return r.xor(r.shru(47))}function TC(r,t,e){let o=r.slice(t,t+e);return Pi.fromBytes(Array.from(o),!0,!0)}function pe(r,t){return TC(r,t,8)}function SC(r,t){return TC(r,t,4)}function Ge(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Fs(r,t,e=eu("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function EF(r,t,e,o,n,s){n=n.add(r),s=Ge(s.add(n).add(o),21);let i=n;return n=n.add(t),n=n.add(e),s=s.add(Ge(n,44)),[n.add(o),s.add(i)]}function dm(r,t,e,o){return EF(pe(r,t),pe(r,t+8),pe(r,t+16),pe(r,t+24),e,o)}function $F(r,t=r.length){if(t>=8){let e=ir.add(t*2),o=pe(r,0).add(ir),n=pe(r,t-8),s=Ge(n,37).mul(e).add(o),i=Ge(o,25).add(n).mul(e);return Fs(s,i,e)}if(t>=4){let e=ir.add(t*2),o=SC(r,0);return Fs(o.shl(3).add(t),SC(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),i=t+(n<<2);return Ox(ir.mul(s).xor(kC.mul(i))).mul(ir)}return ir}function AF(r,t=r.length){let e=ir.add(t*2),o=pe(r,0).mul(Li),n=pe(r,8),s=pe(r,t-8).mul(e),i=pe(r,t-16).mul(ir);return Fs(Ge(o.add(n),43).add(Ge(s,30)).add(i),o.add(Ge(n.add(ir),18)).add(s),e)}function RF(r,t=r.length){let e=ir.add(t*2),o=pe(r,0).mul(ir),n=pe(r,8),s=pe(r,t-8).mul(e),i=pe(r,t-16).mul(ir),a=Ge(o.add(n),43).add(Ge(s,30)).add(i),l=Fs(a,o.add(Ge(n.add(ir),18)).add(s),e),c=pe(r,16).mul(e),u=pe(r,24),p=a.add(pe(r,t-32)).mul(e),f=l.add(pe(r,t-24)).mul(e);return Fs(Ge(c.add(u),43).add(Ge(p,30)).add(f),c.add(Ge(u.add(o),18)).add(p),e)}function DF(r,t=r.length){let e=Pi.fromNumber(81,!0);if(t<=32)return t<=16?$F(r,t):AF(r,t);if(t<=64)return RF(r,t);let o=e,n=e.mul(Li).add(113),s=Ox(n.mul(ir).add(113)).mul(ir),i=[Pi.UZERO,Pi.UZERO],a=[Pi.UZERO,Pi.UZERO];o=o.mul(ir).add(pe(r,0));let l=0,c=(t-1>>6)*64,u=c+(t-1&63)-63;do o=Ge(o.add(n).add(i[0]).add(pe(r,l+8)),37).mul(Li),n=Ge(n.add(i[1]).add(pe(r,l+48)),42).mul(Li),o=o.xor(a[1]),n=n.add(i[0]).add(pe(r,l+40)),s=Ge(s.add(a[0]),33).mul(Li),i=dm(r,l,i[1].mul(Li),o.add(a[0])),a=dm(r,l+32,s.add(a[1]),n.add(pe(r,l+16))),[s,o]=[o,s],l+=64;while(l!==c);let p=Li.add(s.and(255).shl(1));return l=u,a[0]=a[0].add(t-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),o=Ge(o.add(n).add(i[0]).add(pe(r,l+8)),37).mul(p),n=Ge(n.add(i[1]).add(pe(r,l+48)),42).mul(p),o=o.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(pe(r,l+40))),s=Ge(s.add(a[0]),33).mul(p),i=dm(r,l,i[1].mul(p),o.add(a[0])),a=dm(r,l+32,s.add(a[1]),n.add(pe(r,l+16))),[s,o]=[o,s],Fs(Fs(i[0],a[0],p).add(Ox(n).mul(kC)).add(s),Fs(i[1],a[1],p).add(o),p)}function FF(r,t){return t==="string"?dl(r):ml([r],t)}function _F(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function ml(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=_s(r)),M().getBool("DEBUG")&&Sx(r,t),_F(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function zi(){return M().platform.now()}function OF(r,t){return M().platform.fetch(r,t)}function dl(r,t="utf-8"){return t=t||"utf-8",M().platform.encode(r,t)}function hl(r,t="utf-8"){return t=t||"utf-8",M().platform.decode(r,t)}function Qe(r){return M().platform.isTypedArray!=null?M().platform.isTypedArray(r):fm(r)}function _s(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||ci(r)||r==null||Qe(r)&&e)t.push(r);else if(Array.isArray(r)||Qe(r))for(let o=0;o<r.length;++o)_s(r[o],t,e);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)_s(r[n],t,e)}return t}var hm=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Lx)}profileKernel(t,e,o){let n,s=()=>{n=o()},i,a=zi();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();i=Promise.resolve({kernelMs:zi()-a})}if(M().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(p=>{MF(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:i.then(c=>c.kernelMs),extraInfo:i.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:i}=t;o.forEach(a=>{Promise.all([a.data(),n,i]).then(l=>{this.logger.logKernelProfile(e,a,l[0],l[1],s,l[2])})})}};function MF(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Lx=class{logKernelProfile(t,e,o,n,s,i){let a=typeof n=="number"?li(`${n}ms`,9):n.error,l=li(t,25),c=e.rank,u=e.size,p=li(e.shape.toString(),14),f="";for(let m in s){let d=s[m];if(d!=null){let h=d.shape||e.shape,g=h.length;f+=`${m}: ${g}D ${g>0?h:""} `}}console.log(`%c${l}	%c${a}	%c${c}D ${p}	%c${u}	%c${f}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function NC(r,t,e){let o={},n={};for(let l=0;l<t.length;l++)o[t[l].id]=!0;for(let l=0;l<r.length;l++){let c=r[l],u=c.inputs;for(let p in u){let f=u[p],m=!1;for(let d=0;d<t.length;d++)if(o[f.id]){c.outputs.forEach(h=>o[h.id]=!0),m=!0,n[c.id]=!0;break}if(m)break}}let s={};s[e.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let c=r[l],u=c.inputs;for(let p=0;p<c.outputs.length;p++)if(s[c.outputs[p].id]){for(let f in u)s[u[f].id]=!0,i[c.id]=!0;break}}let a=[];for(let l=0;l<r.length;l++){let c=r[l];if(n[c.id]&&i[c.id]){let u={};for(let f in c.inputs){let m=c.inputs[f];o[m.id]&&(u[f]=m)}let p=Object.assign({},c);p.inputs=u,p.outputs=c.outputs,a.push(p)}}return a}function EC(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],i=[];if(s.outputs.forEach(l=>{let c=r[l.id];c!=null?i.push(c):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let l in s.inputs){if(!(l in a))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(a)}.`);let c=e(()=>a[l]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[l];if(!Xn(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=c;else{let p=r[u.id];r[u.id]=o(p,c),p.dispose()}}}}var $C=20,ru=3,Px=7;function AC(r,t,e,o){let n=Mo(t),s=LF(r,t,e,n),i=t.length,a=gm(r,t,e,n,s),l=["Tensor"];return o&&(l.push(`  dtype: ${e}`),l.push(`  rank: ${i}`),l.push(`  shape: [${t}]`),l.push("  values:")),l.push(a.map(c=>"    "+c).join(`
`)),l.join(`
`)}function LF(r,t,e,o){let n=zt(t),s=o[o.length-1],i=new Array(s).fill(0),a=t.length,l=e==="complex64"?nu(r):r;if(a>1)for(let c=0;c<n/s;c++){let u=c*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],ou(l[u+p],0,e).length)}return i}function ou(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Px))} + ${parseFloat(r[1].toFixed(Px))}j`:ka(r)?o=`'${r}'`:e==="bool"?o=RC(r):o=parseFloat(r.toFixed(Px)).toString(),li(o,t)}function RC(r){return r===0?"false":"true"}function gm(r,t,e,o,n,s=!0){let i=e==="complex64"?2:1,a=t[0],l=t.length;if(l===0){if(e==="complex64"){let h=nu(r);return[ou(h[0],0,e)]}return e==="bool"?[RC(r[0])]:[r[0].toString()]}if(l===1){if(a>$C){let g=ru*i,x=Array.from(r.slice(0,g)),y=Array.from(r.slice((a-ru)*i,a*i));return e==="complex64"&&(x=nu(x),y=nu(y)),["["+x.map((C,w)=>ou(C,n[w],e)).join(", ")+", ..., "+y.map((C,w)=>ou(C,n[a-ru+w],e)).join(", ")+"]"]}return["["+(e==="complex64"?nu(r):Array.from(r)).map((g,x)=>ou(g,n[x],e)).join(", ")+"]"]}let c=t.slice(1),u=o.slice(1),p=o[0]*i,f=[];if(a>$C){for(let h=0;h<ru;h++){let g=h*p,x=g+p;f.push(...gm(r.slice(g,x),c,e,u,n,!1))}f.push("...");for(let h=a-ru;h<a;h++){let g=h*p,x=g+p;f.push(...gm(r.slice(g,x),c,e,u,n,h===a-1))}}else for(let h=0;h<a;h++){let g=h*p,x=g+p;f.push(...gm(r.slice(g,x),c,e,u,n,h===a-1))}let m=l===2?",":"";f[0]="["+(a>0?f[0]+m:"");for(let h=1;h<f.length-1;h++)f[h]=" "+f[h]+m;let d=`,
`;for(let h=2;h<l;h++)d+=`
`;return f[f.length-1]=" "+f[f.length-1]+"]"+(s?"":d),f}function nu(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var jt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=zt(t),o!=null){let n=o.length;T(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Pf(e,this.size),this.strides=Mo(t)}set(t,...e){e.length===0&&(e=[0]),T(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return yo().makeTensor(this.values,this.shape,this.dtype)}},yo=null,gl=null,PF=null;function DC(r){yo=r}function FC(r){gl=r}function _C(r){PF=r}var re=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=zt(t),this.strides=Mo(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return gl.buffer(this.shape,this.dtype,t)}bufferSync(){return gl.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return si(this.shape,t,this.dtype==="complex64")}arraySync(){return si(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=yo().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>hl(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),yo().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=yo().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>hl(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await yo().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),yo().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return gl.print(this,t)}clone(){return this.throwIfDisposed(),gl.clone(this)}toString(t=!1){let e=this.dataSync();return AC(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),gl.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),yo().makeVariable(this,t,e,o)}};Object.defineProperty(re,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function zx(){return qc("Tensor",()=>re)}zx();var En=class extends re{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Xn(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);yo().disposeTensor(this),this.dataId=t.dataId,yo().incRef(this,null)}dispose(){yo().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(En,Symbol.hasInstance,{value:r=>r instanceof re&&r.assign!=null&&r.assign instanceof Function});var Bx;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Bx||(Bx={}));var Vx;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Vx||(Vx={}));var Gx;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Gx||(Gx={}));var Ux;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Ux||(Ux={}));var Wx;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Wx||(Wx={}));var zF={float32:Ux,int32:Vx,bool:Gx,complex64:Wx};function Te(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return zF[r][t]}function Bi(r){return Te(r,"int32")}function xm(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function bm(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function Bt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Te(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function ym(r){let t=[];return OC(r,t,new Set),t}function OC(r,t,e){if(r==null)return;if(r instanceof re){t.push(r);return}if(!BF(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),OC(s,t,e))}}function BF(r){return Array.isArray(r)||typeof r=="object"}function Hx(r){return r.kernelName!=null}var wm=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},su=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new wm}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Vo(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new hm(this.backendInstance),!0}setupRegisteredKernels(){Dx(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Dx(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof sn)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(i=>n<this.pendingBackendInitId?!1:(this.registry[t]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Vo(`Initialization of backend ${t} failed`),Vo(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Vo(`Initialization of backend ${t} failed`),Vo(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),i=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=N.runKernel(Po,{x:t}),o={x:t},n=i=>({x:()=>{let a="float32",l={x:i},c={dtype:a};return N.runKernel(Lo,l,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(ul(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-e-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let l,c=Hx(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Hx(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=ul(d,this.backendName);T(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),a=()=>{let y=this.backend.numDataIds();l=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let C=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,y,C);let w=C.map(v=>v.rank!=null?v:this.makeTensorFromTensorInfo(v));if(n){let v=this.getTensorsForGradient(d,h,w);o=this.saveTensorsForBackwardMode(v)}return w}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};a=()=>{let g=this.backend.numDataIds();l=this.tidy(()=>d(this.backend,h));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,g,x),x}}let{inputs:u,attrs:p}=t,f=Hx(t)?null:t.backwardsFunc,m;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=a():(m=this.profiler.profileKernel(c,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(m),e=m.outputs)}),n&&this.addTapeNode(c,u,e,f,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:m.timeMs,extraInfo:m.extraInfo}),Array.isArray(l)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=Rx(t);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?(T(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(e).map(c=>e[c])):a=s.map(c=>e[c]);let l=o.filter((c,u)=>i[u]);return a.concat(l)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&ka(t[0])&&(s=t.map(l=>dl(l)));let i=n.write(s,e,o),a=new re(e,o,i,this.nextTensorId());if(this.trackTensor(a,n),o==="string"){let l=this.state.tensorInfo.get(i),c=Tx(s);this.state.numBytes+=c-l.bytes,l.bytes=c}return a}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,i=new re(n,s,o,this.nextTensorId());return this.trackTensor(i,e),i}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new En(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Sa(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof En||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Sa(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},l=Rx(t);l!=null&&(n=l.gradFunc),n!=null&&(a.gradient=c=>(c=c.map((u,p)=>{if(u==null){let f=o[p],m=Ea(f.size,f.dtype);return this.makeTensor(m,f.shape,f.dtype)}return u}),n(c.length>1?c:c[0],s,i))),this.state.activeTape.push(a)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=ym(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!o.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(T(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));T(s instanceof re,()=>"The result y returned by f() must be a tensor.");let i=NC(this.state.activeTape,e,s);if(!n&&i.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=o??VF(s.shape),EC(a,i,c=>this.tidy(c),GF);let l=e.map(c=>a[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(t){return T(Ta(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{T(e.every(a=>a instanceof re),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((a,l)=>{n[l]=a});let s=(a,l)=>(o=t(...e,l),T(o.value instanceof re,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),T(Ta(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),i=(a,l)=>{let c=o.gradFunc(a,l),u=Array.isArray(c)?c:[c];T(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),T(u.every(f=>f instanceof re),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((f,m)=>{p[m]=()=>f}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=zi(),o=await this.backend.time(t);return o.wallMs=zi()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new wm;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};su.nextTensorId=0;su.nextVariableId=0;function VF(r){let t=Hc(zt(r),"float32");return N.makeTensor(t,r,"float32")}function Kx(){let r=$x();if(r._tfengine==null){let t=new Kc(r);r._tfengine=new su(t)}return aC(r._tfengine.ENV),DC(()=>r._tfengine),r._tfengine}var N=Kx();function GF(r,t){let e={a:r,b:t};return N.runKernel("Add",e)}var Ms={};Wr(Ms,{isBrowser:()=>jx,isMobile:()=>HF,mockIsMobile:()=>WF});function UF(){return typeof navigator<"u"&&navigator!=null}var qx;function WF(r){qx=r}function HF(r){if(qx!==void 0)return qx;if(r||UF()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function jx(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var br=M();br.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});br.registerFlag("IS_BROWSER",()=>jx());br.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");br.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));br.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));br.registerFlag("PROD",()=>!1);br.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>br.getBool("DEBUG"));br.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);br.registerFlag("IS_TEST",()=>!1);br.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>br.getBool("DEBUG"));br.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);br.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);br.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function $n(r,t){let e=r;if(Qe(r))return t==="string"?[]:[r.length];if(xm(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(bm(r))return[r.buffer.size/(t==null?4:Sa(t))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||Qe(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&M().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&LC(r,o,[]),o}function LC(r,t,e){if(e=e||[],!Array.isArray(r)&&!Qe(r)){T(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}T(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),T(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)LC(r[n],o,e.concat(n))}function MC(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function k(r,t,e,o="numeric"){if(r instanceof zx())return MC(o,r.dtype,t,e),r;let n=Yn(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),MC(o,n,t,e),r==null||!Qe(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${l}'`)}let s=$n(r,n);!Qe(r)&&!Array.isArray(r)&&(r=[r]);let a=n!=="string"?ml(r,n):_s(r,[],!0);return N.makeTensor(a,s,n)}function Cm(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>k(s,`${t}[${i}]`,e,o))}var KF="__op";function $(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+KF;let n=(...s)=>{N.startScope(e);try{let i=o(...s);return ci(i)&&console.error("Cannot return a Promise inside of tidy."),N.endScope(i),i}catch(i){throw N.endScope(null),i}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function qF(r,t){let e=k(r,"real","complex"),o=k(t,"imag","complex");Lf(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return N.runKernel(_a,n)}var Ls=$({complex_:qF});function Go(r,t,e,o){if(o==null)o=Yn(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(bm(r)||xm(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return N.backend.createTensorFromGPUData(r,t||e,o)}if(!Qe(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Ve(t);let n=zt(t),s=zt(e);T(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<e.length;++i){let a=e[i],l=i===e.length-1?a!==zt(t.slice(i)):!0;T(e[i]===t[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!Qe(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?ml(r,o):_s(r,[],!0),N.makeTensor(r,t,o)}function An(r,t,e){let o=$n(r,e);return Go(r,t,o,e)}var Rn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Ke=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>Qe(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let l=o;l<this.shards.length;l++){let c=this.shards[l],p=t+a-c.start,f=a,d=Math.min(e,c.end)-c.start,h=new Uint8Array(c.buffer,p,d-p);if(i.set(h,f),a+=h.length,e<c.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=jF(this.shards,e);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function jF(r,t){let e=0,o=r.length;for(;e<=o;){let n=Math.floor((o-e)/2)+e,s=t(r[n]);if(s===0)return n;s<0?o=n:e=n+1}return-1}function XF(r){M().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}_C(XF);function jr(){return N}function iu(){return N.memory()}function P(r,t){return N.tidy(r,t)}function Tt(r){ym(r).forEach(e=>e.dispose())}function ar(r){return N.keep(r)}function au(r){return N.setBackend(r)}function PC(){return N.ready()}function zC(){return N.backendName}function vm(r,t,e=1){return N.registerBackend(r,t,e)}function Im(){return N.backend}var Ps=4;async function GC(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(i=>i.name):Object.keys(r);for(let i=0;i<n.length;++i){let a=n[i],l=Array.isArray(r)?r[i].tensor:r[a];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${a}': ${l.dtype}`);let c={name:a,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let u=new Promise(async p=>{let f=await l.bytes(),m=f.reduce((g,x)=>g+x.length,0)+Ps*f.length,d=new Uint8Array(m),h=0;for(let g=0;g<f.length;g++){let x=f[g],y=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(y,h),h+=Ps,d.set(x,h),h+=x.length}p(d)});o.push(u)}else o.push(l.data());t!=null&&(c.group=t),e.push(c)}let s=await Promise.all(o);return{data:JF(s),specs:e}}function Sm(r,t){let e=new Ke(r),o={},n=0;for(let s of t){let i=YF(s,(a,l)=>e.slice(n+a,n+l));o[s.name]=UC(s,e.slice(n,n+i)),n+=i}return o}function YF(r,t){let e=zt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Rn[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=Ps+new Uint32Array(t(n,n+Ps))[0];return n}else o=Rn[r.dtype];return e*o}async function ZF(r,t){let e=zt(r.shape),o;if("quantization"in r){let n=r.quantization;o=Rn[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=Ps+new Uint32Array(await t(n,n+Ps))[0];return n}else o=Rn[r.dtype];return e*o}function UC(r,t){let e=r.name,o=r.dtype,n=r.shape,s=zt(n),i,a=0;if("quantization"in r){let l=r.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${r.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(o!=="float32")throw new Error(`Weight ${r.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${o}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let c=Rn[l.dtype],u=l.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(o==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){i=new Float32Array(u.length);for(let p=0;p<u.length;p++){let f=u[p];i[p]=f*l.scale+l.min}}else if(l.dtype==="float16")i=r_()(u);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(o==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);i=new Int32Array(u.length);for(let p=0;p<u.length;p++){let f=u[p];i[p]=Math.round(f*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*c}else if(o==="string"){let l=zt(r.shape);i=[];for(let c=0;c<l;c++){let u=new Uint32Array(t.slice(a,a+Ps))[0];a+=Ps;let p=new Uint8Array(t.slice(a,a+u));i.push(p),a+=u}}else{let l=Rn[o];if(o==="float32")i=new Float32Array(t);else if(o==="int32")i=new Int32Array(t);else if(o==="bool")i=new Uint8Array(t);else if(o==="complex64"){i=new Float32Array(t);let c=new Float32Array(i.length/2),u=new Float32Array(i.length/2);for(let d=0;d<c.length;d++)c[d]=i[d*2],u[d]=i[d*2+1];let p=An(c,n,"float32"),f=An(u,n,"float32"),m=Ls(p,f);return p.dispose(),f.dispose(),m}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*l}return An(i,n,o)}async function BC(r,t,e){let o=new Uint8Array(t);for(;o.byteLength<e;){let{done:n,value:s}=await r.read();if(n&&s==null){let a=e-o.byteLength;throw new Error(`Reader is done but ${a} bytes are still expected`)}let i=new Uint8Array(o.length+s.byteLength);i.set(o,0),i.set(new Uint8Array(s),o.length),o=i}return o.buffer}async function WC(r,t){let e={},o=r.getReader(),n=new ArrayBuffer(0);for(let s of t){let i=await ZF(s,async(c,u)=>(n=await BC(o,n,u),n.slice(c,u)));n=await BC(o,n,i);let a=n.slice(0,i);n=n.slice(i);let l=UC(s,a);if(e[s.name]=l,zC()==="webgpu"){let c=Im();"uploadToGPU"in c&&zt(l.shape)>=M().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&c.uploadToGPU(l.dataId)}}return e}function JF(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Xx=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function VC(r){return Xx?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function HC(r){if(Xx)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function KC(r){if(Xx){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function qC(r){return Ke.join(r)}function Yx(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function km(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Zx(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function xl(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Zx(r,e,o)}function Uo(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:VC(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:VC(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Ke(r.weightData).byteLength}}function lu(r){let t=[];for(let e of r)t.push(...e.weights);return t}function QF(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function t_(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function e_(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function r_(){let r=QF(),t=t_(),e=e_();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let i=0;i<o.length;i++){let a=o[i],l=r[e[a>>10]+(a&1023)]+t[a>>10];s[i]=l}return new Float32Array(n)}}var Me=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let a=i(t,o);a!==null&&n.push(a)}),n}},jC=r=>Me.registerSaveRouter(r),XC=r=>Me.registerLoadRouter(r),YC=r=>Me.getSaveHandlers(r),ZC=(r,t)=>Me.getLoadHandlers(r,t);var Jx="tensorflowjs",Qx=1,Vi="models_store",zs="model_info_store";function JC(){if(!M().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function tb(r){let t=r.result;t.createObjectStore(Vi,{keyPath:"modelPath"}),t.createObjectStore(zs,{keyPath:"modelPath"})}var Wo=class{constructor(t){if(this.indexedDB=JC(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Jx,Qx);s.onupgradeneeded=()=>tb(s),s.onsuccess=()=>{let i=s.result;if(e==null){let a=i.transaction(Vi,"readonly"),c=a.objectStore(Vi).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(i.close(),n(c.error)),a.oncomplete=()=>i.close()}else{e.weightData=Ke.join(e.weightData);let a=Uo(e),l=i.transaction(zs,"readwrite"),c=l.objectStore(zs),u;try{u=c.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(f){return n(f)}let p;u.onsuccess=()=>{p=i.transaction(Vi,"readwrite");let f=p.objectStore(Vi),m;try{m=f.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:a})}catch(d){return n(d)}m.onsuccess=()=>o({modelArtifactsInfo:a}),m.onerror=d=>{c=l.objectStore(zs);let h=c.delete(this.modelPath);h.onsuccess=()=>(i.close(),n(m.error)),h.onerror=g=>(i.close(),n(m.error))}},u.onerror=f=>(i.close(),n(u.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};Wo.URL_SCHEME="indexeddb://";var QC=r=>M().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Wo.URL_SCHEME)?o_(r.slice(Wo.URL_SCHEME.length)):null;Me.registerSaveRouter(QC);Me.registerLoadRouter(QC);function o_(r){return new Wo(r)}function n_(r){return r.startsWith(Wo.URL_SCHEME)?r.slice(Wo.URL_SCHEME.length):r}var Tm=class{constructor(){this.indexedDB=JC()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Jx,Qx);o.onupgradeneeded=()=>tb(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(zs,"readonly"),a=s.objectStore(zs).getAll();a.onsuccess=()=>{let l={};for(let c of a.result)l[c.modelPath]=c.modelArtifactsInfo;t(l)},a.onerror=l=>(n.close(),e(a.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=n_(t),new Promise((e,o)=>{let n=this.indexedDB.open(Jx,Qx);n.onupgradeneeded=()=>tb(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(zs,"readwrite"),a=i.objectStore(zs),l=a.get(t),c;l.onsuccess=()=>{if(l.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=a.delete(t),p=()=>{c=s.transaction(Vi,"readwrite");let m=c.objectStore(Vi).delete(t);m.onsuccess=()=>e(l.result.modelArtifactsInfo),m.onerror=d=>o(l.error)};u.onsuccess=p,u.onerror=f=>(p(),s.close(),o(l.error))}},l.onerror=u=>(s.close(),o(l.error)),i.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var Dn="/",bl="tensorflowjs_models",t0="info",s_="model_topology",i_="weight_specs",a_="weight_data",l_="model_metadata";function e0(r){return{info:[bl,r,t0].join(Dn),topology:[bl,r,s_].join(Dn),weightSpecs:[bl,r,i_].join(Dn),weightData:[bl,r,a_].join(Dn),modelMetadata:[bl,r,l_].join(Dn)}}function r0(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function c_(r){let t=r.split(Dn);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(Dn)}function u_(r){return r.startsWith(Ho.URL_SCHEME)?r.slice(Ho.URL_SCHEME.length):r}var Ho=class{constructor(t){if(!M().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=e0(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Uo(t),s=Ke.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,HC(s));let i={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw r0(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);e.format=a.format,e.generatedBy=a.generatedBy,e.convertedBy=a.convertedBy,a.signature!=null&&(e.signature=a.signature),a.userDefinedMetadata!=null&&(e.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(e.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(e.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(e.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=KC(i),e}};Ho.URL_SCHEME="localstorage://";var o0=r=>M().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Ho.URL_SCHEME)?p_(r.slice(Ho.URL_SCHEME.length)):null;Me.registerSaveRouter(o0);Me.registerLoadRouter(o0);function p_(r){return new Ho(r)}var Nm=class{constructor(){T(M().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),T(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=bl+Dn,o=Dn+t0;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let i=c_(s);t[i]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=u_(t);let e=e0(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return r0(e),o}};var yl="://",wo=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){T(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(yl)&&(t=t.slice(0,t.indexOf(yl))),T(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();T(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function Em(r){if(r.indexOf(yl)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${wo.getSchemes().join(",")}`);return{scheme:r.split(yl)[0],path:r.split(yl)[1]}}async function n0(r,t,e=!1){T(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=Me.getLoadHandlers(r);T(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),T(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=Me.getSaveHandlers(t);T(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),T(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let i=s[0],a=Em(r).scheme,l=Em(r).path,c=a===Em(r).scheme,u=await n.load();e&&c&&await wo.getManager(a).removeModel(l);let p=await i.save(u);return e&&!c&&await wo.getManager(a).removeModel(l),p.modelArtifactsInfo}async function s0(){let r=wo.getSchemes(),t={};for(let e of r){let o=await wo.getManager(e).listModels();for(let n in o){let s=e+yl+n;t[s]=o[n]}}return t}async function i0(r){let t=Em(r);return wo.getManager(t.scheme).removeModel(t.path)}async function a0(r,t){return n0(r,t,!1)}async function l0(r,t){return n0(r,t,!0)}var eb=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!M().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return fm(t)}};if(M().get("IS_BROWSER")){M().setPlatform("browser",new eb);try{wo.registerManager(Ho.URL_SCHEME,new Nm)}catch{}try{wo.registerManager(Wo.URL_SCHEME,new Tm)}catch{}}var f_={importFetch:()=>c0()},rb;var ob=class{constructor(){this.util=u0(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return M().global.fetch!=null?M().global.fetch(t,e):(rb==null&&(rb=f_.importFetch()),rb(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};M().get("IS_NODE")&&!M().get("IS_BROWSER")&&M().setPlatform("node",new ob);function gt(r,t="float32",e){return t=t||"float32",Ve(r),new jt(r,t,e)}function m_(r,t){let e=k(r,"x","cast");if(!kx(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return N.runKernel(Lo,o,n)}var Q=$({cast_:m_});function d_(r){let e={x:k(r,"x","clone","string_or_numeric")};return N.runKernel(Po,e)}var Or=$({clone_:d_});function p0(r,t=!1){console.log(r.toString(t))}Kx();var h_={buffer:gt,cast:Q,clone:Or,print:p0};FC(h_);function g_(r,t){let e=k(r,"a","add"),o=k(t,"b","add");[e,o]=Bt(e,o);let n={a:e,b:o};return N.runKernel("Add",n)}var X=$({add_:g_});function x_(r,t){let e=k(r,"a","floorDiv"),o=k(t,"b","floorDiv");[e,o]=Bt(e,o);let n={a:e,b:o};return N.runKernel(pn,n)}var f0=$({floorDiv_:x_});function b_(r,t){let e=k(r,"a","div"),o=k(t,"b","div");if([e,o]=Bt(e,o),e.dtype==="int32"&&o.dtype==="int32")return f0(e,o);let n={a:e,b:o},s={};return N.runKernel(cn,n,s)}var at=$({div_:b_});function y_(r,t){let e=k(r,"a","mul"),o=k(t,"b","mul");[e,o]=Bt(e,o);let n={a:e,b:o};return N.runKernel(gn,n)}var D=$({mul_:y_});function w_(r){let t=k(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return N.runKernel(rs,e)}else{let e={x:t};return N.runKernel("Abs",e)}}var Re=$({abs_:w_});function C_(r,t=null,e=!1){let n={x:k(r,"x","all","bool")},s={axis:t,keepDims:e};return N.runKernel("All",n,s)}var nb=$({all_:C_});function v_(r,t=null,e=!1){let n={x:k(r,"x","any","bool")},s={axis:t,keepDims:e};return N.runKernel("Any",n,s)}var Rm=$({any_:v_});function I_(r,t=0){let o={x:k(r,"x","argMax")},n={axis:t};return N.runKernel(Zn,o,n)}var Gi=$({argMax_:I_});function S_(r,t,e,o,n="NHWC",s){let i=r[3],a=[...t,i],l=d0(n);return Ui(r,a,e,s,o,null,null,l)}function k_(r,t,e,o,n,s,i="channelsLast"){let[a,l]=cu(t),c;if(i==="channelsLast")c=[a,l,r[3],r[3]];else if(i==="channelsFirst")c=[a,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return Ui(r,c,e,o,n,s,!1,i)}function T_(r,t,e,o,n,s,i="NDHWC"){let[a,l,c]=sb(t),u,p;if(i==="NDHWC")p="channelsLast",u=[a,l,c,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,l,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return m0(r,u,e,o,n,!1,p,s)}function Ui(r,t,e,o,n,s,i=!1,a="channelsLast"){let[l,c,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[l,c,u,p]=r;else if(a==="channelsFirst")[l,p,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,m,,d]=t,[h,g]=cu(e),[x,y]=cu(o),C=Cl(f,x),w=Cl(m,y),{padInfo:v,outHeight:S,outWidth:E}=$_(n,c,u,h,g,C,w,s,a),A=i?d*p:d,F;return a==="channelsFirst"?F=[l,A,S,E]:a==="channelsLast"&&(F=[l,S,E,A]),{batchSize:l,dataFormat:a,inHeight:c,inWidth:u,inChannels:p,outHeight:S,outWidth:E,outChannels:A,padInfo:v,strideHeight:h,strideWidth:g,filterHeight:f,filterWidth:m,effectiveFilterHeight:C,effectiveFilterWidth:w,dilationHeight:x,dilationWidth:y,inShape:r,outShape:F,filterShape:t}}function m0(r,t,e,o,n,s=!1,i="channelsLast",a){let[l,c,u,p,f]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,c,u,p,f]=r;else if(i==="channelsFirst")[l,f,c,u,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,d,h,,g]=t,[x,y,C]=sb(e),[w,v,S]=sb(o),E=Cl(m,w),A=Cl(d,v),F=Cl(h,S),{padInfo:_,outDepth:z,outHeight:B,outWidth:V}=A_(n,c,u,p,x,y,C,E,A,F,a),W=s?g*f:g,G;return i==="channelsFirst"?G=[l,W,z,B,V]:i==="channelsLast"&&(G=[l,z,B,V,W]),{batchSize:l,dataFormat:i,inDepth:c,inHeight:u,inWidth:p,inChannels:f,outDepth:z,outHeight:B,outWidth:V,outChannels:W,padInfo:_,strideDepth:x,strideHeight:y,strideWidth:C,filterDepth:m,filterHeight:d,filterWidth:h,effectiveFilterDepth:E,effectiveFilterHeight:A,effectiveFilterWidth:F,dilationDepth:w,dilationHeight:v,dilationWidth:S,inShape:r,outShape:G,filterShape:t}}function N_(r,t,e,o,n){o==null&&(o=ib(r,t,e));let s=r[0],i=r[1],a=uu((s-t+2*o)/e+1,n),l=uu((i-t+2*o)/e+1,n);return[a,l]}function E_(r,t,e,o,n,s){n==null&&(n=ib(r,t[0],o[0]));let i=[0,0,0,e];for(let a=0;a<3;a++)r[a]+2*n>=t[a]&&(i[a]=uu((r[a]-t[a]+2*n)/o[a]+1,s));return i}function ib(r,t,e,o=1){let n=Cl(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function cu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function sb(r){return typeof r=="number"?[r,r,r]:r}function Cl(r,t){return t<=1?r:r+(r-1)*(t-1)}function $_(r,t,e,o,n,s,i,a,l){let c,u,p;if(typeof r=="number"){c={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let m=N_([t,e],s,o,r,a);u=m[0],p=m[1]}else if(r==="same"){u=Math.ceil(t/o),p=Math.ceil(e/n);let f=Math.max(0,(u-1)*o+s-t),m=Math.max(0,(p-1)*n+i-e),d=Math.floor(f/2),h=f-d,g=Math.floor(m/2),x=m-g;c={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((e-i+1)/n);else if(typeof r=="object"){let f=l==="channelsLast"?r[1][0]:r[2][0],m=l==="channelsLast"?r[1][1]:r[2][1],d=l==="channelsLast"?r[2][0]:r[3][0],h=l==="channelsLast"?r[2][1]:r[3][1];c={top:f,bottom:m,left:d,right:h,type:f===0&&m===0&&d===0&&h===0?"VALID":"EXPLICIT"},u=uu((t-s+f+m)/o+1,a),p=uu((e-i+d+h)/n+1,a)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outHeight:u,outWidth:p}}function A_(r,t,e,o,n,s,i,a,l,c,u){let p,f,m,d;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=E_([t,e,o,1],[a,l,c],1,[n,s,i],r,u);f=g[0],m=g[1],d=g[2]}else if(r==="same"){f=Math.ceil(t/n),m=Math.ceil(e/s),d=Math.ceil(o/i);let h=(f-1)*n+a-t,g=(m-1)*s+l-e,x=(d-1)*i+c-o,y=Math.floor(h/2),C=h-y,w=Math.floor(g/2),v=g-w,S=Math.floor(x/2),E=x-S;p={top:w,bottom:v,left:S,right:E,front:y,back:C,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:f,outHeight:m,outWidth:d}}function uu(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function Mr(r){let[t,e,o]=cu(r);return t===1&&e===1&&o===1}function tr(r,t){return Mr(r)||Mr(t)}function Ko(r){return cu(r).every(t=>t>0)}function d0(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function oe(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")T(ai(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{T(ai(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function R_(r,t){let o={x:k(r,"x","reshape","string_or_numeric")},n={shape:t};return N.runKernel(Cs,o,n)}var L=$({reshape_:R_});function D_(r,t,e,o,n){let s=k(r,"x","avgPool","float32"),i=1;T(tr(e,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`);let a=s,l=!1;s.rank===3&&(l=!0,a=L(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(a.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${a.rank}.`),oe("avgPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel(Jn,c,u);return p=Q(p,s.dtype),l?L(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ab=$({avgPool_:D_});function F_(r,t,e,o,n,s="NDHWC"){let i=k(r,"x","avgPool3d","float32"),a=i,l=!1;i.rank===4&&(l=!0,a=L(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(a.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${a.rank}.`),T(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),T(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),oe("avgPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(Qn,c,u);return p=Q(p,a.dtype),l?L(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var lb=$({avgPool3d_:F_});function __(r,t=0){T(r.length>=1,()=>"Pass at least one tensor to concat");let e=Cm(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Or(e[0]);let o=e,n={axis:t};return N.runKernel(os,o,n)}var De=$({concat_:__});function O_(r,t,e=!1,o=!1){let n=k(r,"a","matMul"),s=k(t,"b","matMul");[n,s]=Bt(n,s);let i={a:n,b:s},a={transposeA:e,transposeB:o};return N.runKernel(ts,i,a)}var Jt=$({matMul_:O_});function M_(r){let e={x:k(r,"x","sigmoid","float32")};return N.runKernel(In,e)}var Bs=$({sigmoid_:M_});function L_(r,t,e){let o=k(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return N.runKernel(Ts,n,s)}var Xt=$({slice_:L_});function P_(r){let e={x:k(r,"x","tanh","float32")};return N.runKernel(Tn,e)}var pu=$({tanh_:P_});function z_(r,t,e){let o=k(r,"x","batchToSpaceND"),n=t.reduce((a,l)=>a*l);T(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),T(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),T(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},i={blockShape:t,crops:e};return N.runKernel(es,s,i)}var h0=$({batchToSpaceND_:z_});function g0(r){let t;return r.rank===0||r.rank===1?t=L(r,[1,1,1,r.size]):r.rank===2?t=L(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=L(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function B_(r,t,e,o,n,s){s==null&&(s=.001);let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;o!=null&&(u=k(o,"offset","batchNorm")),T(a.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),T(u==null||a.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),T(c==null||a.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let f={x:g0(i),scale:c,offset:u,mean:a,variance:l},m={varianceEpsilon:s},d=N.runKernel(us,f,m);return L(d,i.shape)}var vl=$({batchNorm_:B_});function V_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${i.rank}.`),T(a.rank===2||a.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${a.rank}.`),T(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),vl(i,a,l,u,c,s)}var cb=$({batchNorm2d_:V_});function G_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${i.rank}.`),T(a.rank===3||a.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${a.rank}.`),T(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),vl(i,a,l,u,c,s)}var ub=$({batchNorm3d_:G_});function U_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${i.rank}.`),T(a.rank===4||a.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${a.rank}.`),T(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),vl(i,a,l,u,c,s)}var pb=$({batchNorm4d_:U_});function W_(r,t,e){let o=k(r,"x","bincount"),n=k(t,"weights","bincount");T(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),T(e>=0,()=>`size must be non-negative, but got ${e}.`),T(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},i={size:e};return N.runKernel(Fa,s,i)}var x0=$({bincount_:W_});function H_(r,t){let e=k(r,"broadcastTo","x"),o=e.shape;if(Ve(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let c=e.shape.slice();for(;c.length<t.length;)c.unshift(1);e=L(e,c)}let n=e.shape,s=Array.from(t);for(let c=t.length-1;c>=0;c--)if(n[c]===t[c])s[c]=1;else if(e.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return Or(e);let a={x:e},l={reps:s};return N.runKernel(zo,a,l)}var Wi=$({broadcastTo_:H_});function Fn(r,t,e){Ve(r),e=e||Yn(t);let o={shape:r,value:t,dtype:e};return N.runKernel(Ka,{},o)}function K_(r,t,e){let o=k(r,"x","clipByValue");if(T(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return Fn(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return N.runKernel(an,n,s)}var er=$({clipByValue_:K_});function q_(r){return De(r,0)}var fb=$({concat1d_:q_});function j_(r,t){return De(r,t)}var mb=$({concat2d_:j_});function X_(r,t){return De(r,t)}var db=$({concat3d_:X_});function Y_(r,t){return De(r,t)}var hb=$({concat4d_:Y_});function Z_(r,t,e,o,n="NHWC",s=[1,1],i){let a=k(r,"x","conv2d","float32"),l=k(t,"filter","conv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=L(a,[1,a.shape[0],a.shape[1],a.shape[2]])),T(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),T(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),oe("conv2d",o,i);let p=n==="NHWC"?c.shape[3]:c.shape[1];T(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),T(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),T(Ko(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),T(Ko(e),()=>"Error in conv2D: Strides should be larger than 0.");let f={x:c,filter:l},m={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=N.runKernel(ns,f,m);return u?L(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Yr=$({conv2d_:Z_});function J_(r,t,e,o,n="NWC",s=1,i){let a=k(r,"x","conv1d"),l=k(t,"filter","conv1d"),c=a,u=!1;a.rank===2&&(u=!0,c=L(a,[1,a.shape[0],a.shape[1]])),T(c.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),T(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),oe("conv1d",o,i),T(c.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${l.shape[1]}.`),T(tr(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),T(Ko(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),T(Ko(e),()=>"Error in conv1D: Stride should be larger than 0."),T(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=L(l,[1,l.shape[0],l.shape[1],l.shape[2]]),f=L(c,[c.shape[0],1,c.shape[1],c.shape[2]]),g=Yr(f,p,[1,e],o,"NHWC",[1,s],i);return u?L(g,[g.shape[2],g.shape[3]]):L(g,[g.shape[0],g.shape[2],g.shape[3]])}var gb=$({conv1d_:J_});function Q_(r,t,e,o,n,s="NHWC",i){T(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let a=r,l=t,c=!1;t.rank===3&&(c=!0,l=L(t,[1,t.shape[0],t.shape[1],t.shape[2]]),a=[1,r[0],r[1],r[2]]),T(a.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${a.length}.`),T(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),T(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?a[3]:a[1],p=s==="NHWC"?l.shape[3]:l.shape[1];T(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),T(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),oe("conv2dDerInput",n,i);let f={dy:l,filter:e},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,inputShape:a},d=N.runKernel(ss,f,m);return c?L(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Il=$({conv2DBackpropInput_:Q_});function tO(r,t,e,o,n,s){let i=k(r,"x","conv2dTranspose"),a=k(t,"filter","conv2dTranspose");return Il(e,i,a,o,n,"NHWC",s)}var xb=$({conv2dTranspose_:tO});function eO(r,t,e,o,n="NDHWC",s=[1,1,1]){let i=k(r,"x","conv3d"),a=k(t,"filter","conv3d"),l=i,c=!1;i.rank===4&&(c=!0,l=L(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),T(a.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${a.rank}.`),T(l.shape[4]===a.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${a.shape[3]}.`),T(tr(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),T(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),T(Ko(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),T(Ko(e),()=>"Error in conv3D: Strides should be larger than 0.");let u={x:l,filter:a},p={strides:e,pad:o,dataFormat:n,dilations:s},f=N.runKernel(is,u,p);return c?L(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var bb=$({conv3d_:eO});function rO(r,t,e,o,n){T(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,i=t,a=!1;t.rank===4&&(a=!0,i=L(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],c=i.shape[4];T(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),T(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),T(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),T(l===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${e.shape[3]}.`),T(c===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${c}) must match output depth for filter ${e.shape[4]}.`);let u={dy:i,filter:e},p={pad:n,strides:o,inputShape:s},f=N.runKernel(La,u,p);return a?L(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var Dm=$({conv3DBackpropInput_:rO});function oO(r,t,e,o,n){let s=k(r,"x","conv3dTranspose"),i=k(t,"filter","conv3dTranspose");return Dm(e,s,i,o,n)}var yb=$({conv3dTranspose_:oO});function nO(r){let e={x:k(r,"x","cos","float32")};return N.runKernel("Cos",e)}var Fm=$({cos_:nO});function sO(r){let e={x:k(r,"x","cosh","float32")};return N.runKernel(ln,e)}var b0=$({cosh_:sO});function iO(r,t=0,e=!1,o=!1){let s={x:k(r,"x","cumprod")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(Pa,s,i)}var wb=$({cumprod_:iO});function aO(r,t=0,e=!1,o=!1){let s={x:k(r,"x","cumsum")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(as,s,i)}var y0=$({cumsum_:aO});function lO(r,t,e,o=!1){let n=k(r,"x","denseBincount"),s=k(t,"weights","denseBincount");T(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),T(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),T(e>=0,()=>`size must be non-negative, but got ${e}.`),T(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let i={x:n,weights:s},a={size:e,binaryOutput:o};return N.runKernel(Ba,i,a)}var _m=$({denseBincount_:lO});function cO(r,t,e,o,n="NHWC",s=[1,1],i){let a=k(r,"x","depthwiseConv2d","float32"),l=k(t,"filter","depthwiseConv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=L(a,[1,a.shape[0],a.shape[1],a.shape[2]])),T(c.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),T(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=n==="NHWC"?c.shape[3]:c.shape[1];T(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),oe("depthwiseConv2d",o,i);let f={x:c,filter:l},m={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=N.runKernel(ls,f,m);return u?L(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Hi=$({depthwiseConv2d_:cO});var $r={};Wr($r,{assertAndGetBroadcastShape:()=>Dt,getBroadcastDims:()=>w0,getReductionAxes:()=>Qt});function w0(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,i=r[s]||1;(t[t.length-1-n]||1)>1&&i===1&&o.unshift(s)}return o}function Qt(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,i=t[s];(n==null||n===1&&i>1)&&e.unshift(s)}return e}function Dt(r,t){let e=Math.max(r.length,t.length),o=new Array(e);for(let n=0;n<e;n++){let s=r[r.length-n-1];s==null&&(s=1);let i=t[t.length-n-1];if(i==null&&(i=1),s===1)o[e-n-1]=i;else if(i===1)o[e-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(a)}else o[e-n-1]=s}return o}function uO(r,t){let e=k(r,"a","equal","string_or_numeric"),o=k(t,"b","equal","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(bi,n)}var Zr=$({equal_:uO});function pO(r,t,e){let o=k(t,"a","where"),n=k(e,"b","where"),s=k(r,"condition","where","bool"),i=Dt(Dt(s.shape,o.shape),n.shape),a=Wi(s,i),l=Wi(o,i),c=Wi(n,i),u={condition:a,t:l,e:c};return N.runKernel(ks,u)}var ye=$({where_:pO});function fO(r){let e={x:k(r,"x","zerosLike")};return N.runKernel(Ds,e)}var It=$({zerosLike_:fO});function mO(r,...t){let e=t.map((n,s)=>k(n,`tensors${s}`,"einsum")),o={equation:r};return N.runKernel(Wa,e,o)}var kl=$({einsum_:mO});function dO(r){let e={x:k(r,"x","elu","float32")};return N.runKernel("Elu",e)}var qi=$({elu_:dO});function hO(r){let t=k(r,"x","erf");T(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=Q(t,"float32"));let e={x:t};return N.runKernel("Erf",e)}var Cb=$({erf_:hO});function vb(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function C0(r,t,e){let o=r.length+t.length,n=[],s=0,i=0;for(let a=0;a<o;a++)e.indexOf(a)===-1?n.push(r[s++]):n.push(t[i++]);return n}function Ib(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function qo(r,t){let e=t.map(o=>1);return C0(r,e,t)}function gO(r,t,e){T(vb(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function Sb(r,t){if(vb(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function fu(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function xO(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function bO(r,t=null,e=!1){let n={x:k(r,"x","max")},s={reductionIndices:t,keepDims:e};return N.runKernel("Max",n,s)}var rr=$({max_:bO});function yO(r,t=null,e=!1){let n={x:k(r,"x","min")},s={axis:t,keepDims:e};return N.runKernel("Min",n,s)}var Nl=$({min_:yO});function wO(r,t){let e=k(r,"base","pow"),o=k(t,"exp","pow");[e,o]=Bt(e,o);let n={a:e,b:o};return N.runKernel("Pow",n)}var Lr=$({pow_:wO});function Nt(r,t){if((Qe(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&Qe(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Go(r,[],[],t)}function CO(r){let e={x:k(r,"x","sqrt","float32")};return N.runKernel(kn,e)}var ie=$({sqrt_:CO});function vO(r){let t=k(r,"x","square"),e={};return N.runKernel("Square",{x:t},e)}var _t=$({square_:vO});function IO(r,t=null,e=!1){let o=k(r,"x","sum");o.dtype==="bool"&&(o=Q(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return N.runKernel("Sum",n,s)}var ut=$({sum_:IO});function SO(r,t="euclidean",e=null,o=!1){r=k(r,"x","norm");let n=v0(r,t,e),s=n.shape;if(o){let i=$e(e,r.shape);s=qo(n.shape,i)}return L(n,s)}function v0(r,t,e=null){if(r.rank===0)return Re(r);if(r.rank!==1&&e===null)return v0(L(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return ut(Re(r),e);if(t===1/0)return rr(Re(r),e);if(t===-1/0)return Nl(Re(r),e);if(t==="euclidean"||t===2)return ie(ut(Lr(Re(r),Nt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return rr(ut(Re(r),e[0]),e[1]-1);if(t===1/0)return rr(ut(Re(r),e[1]),e[0]);if(t===-1/0)return Nl(ut(Re(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return ie(ut(_t(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Om=$({norm_:SO});function kO(r){let e={x:k(r,"x","exp")};return N.runKernel("Exp",e)}var qe=$({exp_:kO});function TO(r,t=0){let e=k(r,"x","expandDims","string_or_numeric");T(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return N.runKernel(cs,o,n)}var Fe=$({expandDims_:TO});function NO(r,t){let e=k(r,"x","tile","string_or_numeric");T(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return N.runKernel(zo,o,n)}var lr=$({tile_:NO});function EO(r,t,e,o="float32"){t==null&&(t=r);let n=gt([r,t],o),s=r<=t?r:t;for(let a=0;a<s;++a)n.set(1,a,a);let i=L(n.toTensor(),[r,t]);if(e==null)return i;if(e.length===1)return lr(Fe(i,0),[e[0],1,1]);if(e.length===2)return lr(Fe(Fe(i,0),0),[e[0],e[1],1,1]);if(e.length===3)return lr(Fe(Fe(Fe(i,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Al=$({eye_:EO});function $O(r){let e={x:k(r,"x","floor","float32")};return N.runKernel(un,e)}var ji=$({floor_:$O});function AO(r,t,e=0,o=0){let n=k(r,"x","gather"),s=k(t,"indices","gather","int32"),i={x:n,indices:s},a={axis:e,batchDims:o};return N.runKernel(ps,i,a)}var gu=$({gather_:AO});function RO(r,t){let e=k(r,"a","greater","string_or_numeric"),o=k(t,"b","greater","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(wi,n)}var ke=$({greater_:RO});function DO(r,t){let e=k(r,"a","greaterEqual","string_or_numeric"),o=k(t,"b","greaterEqual","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(fn,n)}var Pr=$({greaterEqual_:DO});function FO(r){let e={input:k(r,"input","imag")};return N.runKernel(ja,e)}var I0=$({imag_:FO});function _O(r,t=.2){let o={x:k(r,"x","leakyRelu")},n={alpha:t};return N.runKernel(fs,o,n)}var xu=$({leakyRelu_:_O});function OO(r,t){let e=k(r,"a","less","string_or_numeric"),o=k(t,"b","less","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Si,n)}var bu=$({less_:OO});function MO(r,t){let e=k(r,"a","lessEqual","string_or_numeric"),o=k(t,"b","lessEqual","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(ki,n)}var jo=$({lessEqual_:MO});function LO(r){let e={x:k(r,"x","log","float32")};return N.runKernel("Log",e)}var Ar=$({log_:LO});function PO(r){let e={x:k(r,"x","log1p")};return N.runKernel(mn,e)}var Tb=$({log1p_:PO});function Nb(r,t){T(Ta(r),()=>"The f passed in variableGrads(f) must be a function"),T(t==null||Array.isArray(t)&&t.every(c=>c instanceof En),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let c in N.registeredVariables)t.push(N.registeredVariables[c])}let o=e?t.filter(c=>!c.trainable):null,n=t.length;t=t.filter(c=>c.trainable),T(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=N.gradients(r,t,null,s);T(a.some(c=>c!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),T(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return t.forEach((c,u)=>{a[u]!=null&&(l[c.name]=a[u])}),o?.forEach(c=>l[c.name]=null),{value:i,grads:l}}function Co(r){return N.customGrad(r)}function zO(r){let e={x:k(r,"x","neg")};return N.runKernel("Neg",e)}var Ht=$({neg_:zO});function BO(r){let e={x:k(r,"x","softplus")};return N.runKernel(Sn,e)}var Dl=$({softplus_:BO});function VO(r,t){let e=k(r,"a","sub"),o=k(t,"b","sub");[e,o]=Bt(e,o);let n={a:e,b:o};return N.runKernel("Sub",n)}var ft=$({sub_:VO});function GO(r,t=-1){let e=k(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Co((n,s)=>{let a=rr(n,t,!0),l=ft(n,a),c=ft(Q(l,"float32"),Ar(ut(qe(l),t,!0)));return s([c]),{value:c,gradFunc:(p,f)=>{let[m]=f,d=!0,h=qe(m);return ft(p,D(ut(p,t,d),h))}}})(e)}var Eb=$({logSoftmax_:GO});function UO(r,t=null,e=!1){let o=k(r,"x","logSumExp"),n=$e(t,o.shape),s=rr(o,n,!0),i=ft(o,s),a=qe(i),l=ut(a,n),c=Ar(l),u=X(L(s,c.shape),c);if(e){let p=qo(u.shape,n);return L(u,p)}return u}var $b=$({logSumExp_:UO});function WO(r,t){let e=k(r,"a","logicalAnd","bool"),o=k(t,"b","logicalAnd","bool");Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ti,n)}var Jr=$({logicalAnd_:WO});function HO(r){let e={x:k(r,"x","logicalNot","bool")};return N.runKernel(Ni,e)}var S0=$({logicalNot_:HO});function KO(r,t,e,o,n){let s=k(r,"x","maxPool"),i=1,a=s,l=!1;s.rank===3&&(l=!0,a=L(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(a.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.rank}.`),T(tr(e,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`),oe("maxPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel(ms,c,u);return l?L(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Ab=$({maxPool_:KO});function qO(r,t=[1,1,1],e,o,n,s="NDHWC"){let i=k(r,"x","maxPool3d"),a=i,l=!1;i.rank===4&&(l=!0,a=L(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(a.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${a.rank}.`),T(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),oe("maxPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(ds,c,u);return l?L(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Rb=$({maxPool3d_:qO});function jO(r,t){let e=k(r,"a","maximum"),o=k(t,"b","maximum");[e,o]=Bt(e,o),e.dtype==="bool"&&(e=Q(e,"int32"),o=Q(o,"int32")),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(dn,n)}var Qr=$({maximum_:jO});function XO(r,t=null,e=!1){let n={x:k(r,"x","mean")},s={axis:t,keepDims:e};return N.runKernel(hs,n,s)}var we=$({mean_:XO});function ae(r,t="float32"){if(Ve(r),t==="complex64"){let o=ae(r,"float32"),n=ae(r,"float32");return Ls(o,n)}let e=Ea(zt(r),t);return N.makeTensor(e,r,t)}function cr(r,t="float32"){if(Ve(r),t==="complex64"){let o=cr(r,"float32"),n=ae(r,"float32");return Ls(o,n)}let e=Hc(zt(r),t);return N.makeTensor(e,r,t)}function YO(r,t){let e=k(r,"a","minimum"),o=k(t,"b","minimum");[e,o]=Bt(e,o),e.dtype==="bool"&&(e=Q(e,"int32"),o=Q(o,"int32")),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(hn,n)}var Vs=$({minimum_:YO});function ZO(r,t=null,e=!1){r=k(r,"x","moments");let o=$e(t,r.shape),n=we(r,o,e),s=n.shape;e||(s=qo(n.shape,o));let i=_t(ft(Q(r,"float32"),L(n,s))),a=we(i,o,e);return{mean:n,variance:a}}var _l=$({moments_:ZO});function JO(r,t){let e=k(r,"a","notEqual","string_or_numeric"),o=k(t,"b","notEqual","string_or_numeric");[e,o]=Bt(e,o),Dt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ei,n)}var Ol=$({notEqual_:JO});function QO(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let i={indices:k(r,"indices","oneHot","int32")},a={dtype:n,depth:t,onValue:e,offValue:o};return N.runKernel(xs,i,a)}var Mm=$({oneHot_:QO});function tM(r){let e={x:k(r,"x","onesLike")};return N.runKernel(gs,e)}var je=$({onesLike_:tM});function eM(r,t,e=0){let o=k(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return N.runKernel(ys,s,n)}var wu=$({pad_:eM});function rM(r,t,e){let o=k(r,"x","spaceToBatchND");T(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),T(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),T(o.shape.reduce((i,a,l)=>l>0&&l<=t.length?i&&(a+e[l-1][0]+e[l-1][1])%t[l-1]===0:i,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return N.runKernel(Ns,n,s)}var k0=$({spaceToBatchND_:rM});function oM(r,t){let e=k(r,"x","prelu"),o=k(t,"alpha","prelu"),n={x:e,alpha:o};return N.runKernel(ws,n)}var Cu=$({prelu_:oM});var zb=vx(Pb());var Ml=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let i=s||Math.random();this.random=zb.alea(i.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,i;do n=2*this.random()-1,s=2*this.random()-1,i=n*n+s*s;while(i>=1||i===0);let a=Math.sqrt(-2*Math.log(i)/i);t=this.mean+this.stdDev*n*a,e=this.mean+this.stdDev*s*a,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}};var Pm=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=zb.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function uM(r,t=0,e=1,o,n){if(Ve(r),o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Ml(t,e,o,!1,n),i=gt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var zm=$({randomNormal_:uM});function pM(r,t=0,e=1,o="float32",n){Ve(r);let s=gt(r,o),i=new Pm(t,e,null,n);for(let a=0;a<s.values.length;a++)s.values[a]=i.nextValue();return s.toTensor()}var vo=$({randomUniform_:pM});function _n(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return N.runKernel(ol,{},n)}function fM(r){let e={input:k(r,"input","real")};return N.runKernel(nl,e)}var G0=$({real_:fM});function mM(r){let e={x:k(r,"x","relu")};return N.runKernel(xn,e)}var to=$({relu_:mM});function dM(r){let e={x:k(r,"x","relu6")};return N.runKernel(bn,e)}var U0=$({relu6_:dM});function hM(r,t){let o={x:k(r,"x","reverse")},n={dims:t};return N.runKernel(Ss,o,n)}var Gs=$({reverse_:hM});function gM(r){let e={x:k(r,"x","round")};return N.runKernel(yn,e)}var W0=$({round_:gM});function xM(r){let e={x:k(r,"x","rsqrt","float32")};return N.runKernel(wn,e)}var H0=$({rsqrt_:xM});function bM(r){let e={x:k(r,"x","selu")};return N.runKernel(Cn,e)}var Bb=$({selu_:bM});function yM(r,t,e,o,n,s=[1,1],i="NHWC"){let a=k(r,"x","separableConv2d"),l=k(t,"depthwiseFilter","separableConv2d"),c=k(e,"pointwiseFilter","separableConv2d"),u=a,p=!1;if(a.rank===3&&(p=!0,u=L(a,[1,a.shape[0],a.shape[1],a.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");T(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),T(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),T(c.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),T(c.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),T(c.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);let f=l.shape[2],m=l.shape[3];T(c.shape[2]===f*m,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${f*m}, but got ${c.shape[2]}.`);let d=Hi(u,l,o,n,i,s),g=Yr(d,c,1,"valid",i);return p?L(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var Vb=$({separableConv2d_:yM});function wM(r){let e={x:k(r,"x","sin","float32")};return N.runKernel("Sin",e)}var K0=$({sin_:wM});function CM(r){let e={x:k(r,"x","sinh")};return N.runKernel(vn,e)}var q0=$({sinh_:CM});function vM(r,t,e){let o=k(r,"x","slice1d");return T(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),Xt(o,[t],[e])}var vu=$({slice1d_:vM});function IM(r,t,e){let o=k(r,"x","slice2d");return T(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),Xt(o,t,e)}var Bm=$({slice2d_:IM});function SM(r,t,e){let o=k(r,"x","slice3d");return T(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),Xt(o,t,e)}var Iu=$({slice3d_:SM});function kM(r,t,e){let o=k(r,"x","slice4d");return T(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),Xt(o,t,e)}var Pl=$({slice4d_:kM});function TM(r,t=-1){let e=k(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return N.runKernel($s,o,n)}var Su=$({softmax_:TM});function NM(r,t,e=0){let n={x:k(r,"x","split")},s={numOrSizeSplits:t,axis:e};return N.runKernel(Es,n,s)}var ur=$({split_:NM});function EM(r,t){let e=k(r,"x","squeeze","string_or_numeric");return L(e,Ix(e.shape,t).newShape)}var On=$({squeeze_:EM});function $M(r,t=0){let e=Cm(r,"tensors","stack","string_or_numeric");T(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&T(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return N.runKernel(bs,o,n)}var pr=$({stack_:$M});function AM(r,t=0){let o={x:k(r,"x","step")},n={alpha:t};return N.runKernel(Nn,o,n)}var Us=$({step_:AM});function Ne(r,t){ii(r);let e=$n(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Go(r,null,e,t)}function Vm(r,t,e){if(ii(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=$n(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Go(r,t,o,e)}function j0(r,t,e){if(ii(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=$n(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Go(r,t,o,e)}function X0(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let i=0;i<n;++i)if(e.shape[i]!==t.shape[i])throw new Error(s+` updates.shape[${i}] (${e.shape[i]}) != indices.shape[${i}] (${t.shape[i]}).`);for(let i=0;i<e.rank-n;++i)if(e.shape[i+n]!==r[i+o])throw new Error(s+` updates.shape[${i+n}] (${e.shape[i+n]}) != shape[${i+n}] (${r[i+n]})`)}function RM(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}X0(e,t,r)}function DM(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,i=1;for(let p=n;p<s;++p)i*=e[p];let a=n<1?1:n,l=zt(t.shape)/a,c=[...Mo(e.slice(0,n)),1],u=zt(e);return{sliceRank:n,numUpdates:l,sliceSize:i,strides:c,outputSize:u}}function FM(r,t=0,e=1,o,n){if(Ve(r),o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Ml(t,e,o,!0,n),i=gt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var ku=$({truncatedNormal_:FM});function _M(r,t,e){let o=k(r,"x","unsortedSegmentSum"),n=k(t,"segmentIds","unsortedSegmentSum","int32");T(ai(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},i={numSegments:e};return N.runKernel(Rs,s,i)}var Y0=$({unsortedSegmentSum_:_M});function OM(r,t=0){let e=k(r,"x","unstack","string_or_numeric");T(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return N.runKernel(As,o,n)}var eo=$({unstack_:OM});function Gb(r,t=!0,e,o){return N.makeVariable(r,t,e,o)}function Z0(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=gt(r,"int32"),n=gt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let i=o.indexToLoc(e[s]),a=s*r.length;n.values.set(i,a)}return n.toTensor()}function MM(r,t,e){let o=k(r,"x","transpose");if(t==null&&(t=o.shape.map((i,a)=>a).reverse()),T(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(i=>{T(i>=0&&i<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?P(()=>{let i=G0(o),a=I0(o);return i=N.runKernel(Bo,{x:i},s),a=N.runKernel(Bo,{x:a},s),e&&(a=Ht(a)),Ls(i,a)}):N.runKernel(Bo,n,s)}var Ft=$({transpose_:MM});function J0(r,t){if(t==null)return r.shape.slice();if(Xn(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function LM(r,t,e,o){let n=k(r,"x","dropout");if(T(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),T(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof re?n.clone():n;let s=J0(n,e),i=1-t,a=at(ji(X(vo(s,0,1,"float32",o),i)),i);return D(n,a)}var Q0=$({dropout_:LM});var ta={};Wr(ta,{conv2d:()=>tv,depthwiseConv2d:()=>ev,matMul:()=>rv});function PM(r,t,e,o,n,s="NHWC",i){let a=r;r.rank===3&&(a=L(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=L(t,[1,t.shape[0],t.shape[1],t.shape[2]])),T(a.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${a.shape}.`),T(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),T(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let c=s==="NHWC"?a.shape[3]:a.shape[1],u=s==="NHWC"?l.shape[3]:l.shape[1];T(c===e[2],()=>`Error in conv2dDerFilter: depth of input ${c}) must match input depth in filter (${e[2]}.`),T(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),oe("conv2dDerFilter",n,i);let p={x:a,dy:l},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,filterShape:e};return N.runKernel(Oa,p,f)}var zl=$({conv2DBackpropFilter_:PM});function Yi(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return D(r,Us(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Zi(r,t){let e=t,o=Qt(r.shape,t.shape);return o.length>0&&(e=ut(e,o)),L(e,r.shape)}function Ji(r,t,e,o){if(t==="linear")return r;if(t==="relu")return to(r);if(t==="elu")return qi(r);if(t==="relu6")return U0(r);if(t==="prelu")return Cu(r,e);if(t==="leakyrelu")return xu(r,o);if(t==="sigmoid")return Bs(r);throw new Error(`Unknown fused activation ${t}.`)}var Qi=(r,t)=>!(r>0)||t==="linear";function zM({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(l=l||"linear",Qi(N.state.gradientDepth,l)===!1){T(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let S=Yr(r,t,e,o,n,s,i);return a!=null&&(S=X(S,a)),Ji(S,l,c,u)}let p=k(r,"x","conv2d","float32"),f=k(t,"filter","conv2d","float32"),m=p,d=!1;p.rank===3&&(d=!0,m=L(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(m.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${m.rank}.`),T(f.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${f.rank}.`),oe("fused conv2d",o,i);let h=n==="NHWC"?m.shape[3]:m.shape[1];T(f.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${f.shape[2]}.`),T(tr(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=Ui(m.shape,f.shape,e,s,o,i),x;a!=null&&(x=k(a,"bias","fused conv2d"),[x]=Bt(x,p),n==="NHWC"?Dt(g.outShape,x.shape):(T(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),T(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let y;if(c!=null){let S=c.shape;if(T(S.length<=1||S.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${S.length}.`),S.length===1)T(S[0]===1||S[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${S}) is not compatible with the number of output channels (${g.outChannels}).`);else if(S.length===3)try{Dt(S,g.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${S}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(A)}y=k(c,"prelu weights","fused conv2d")}let C=(S,E)=>{T(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[A,F,_,z]=E,B=Yi(S,_,l);T(Mr(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let V=Il(F.shape,B,A,e,o),W=zl(F,B,A.shape,e,o),G=[V,W];if(z!=null){let q=Zi(z,B);G.push(q)}return G},w={x:m,filter:f,bias:x,preluActivationWeights:y},v={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?Co((E,A,F)=>{let _=N.runKernel(Fi,w,v);return F([A,E,_]),d&&(_=L(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:C}})(m,f):Co((E,A,F,_)=>{let z=N.runKernel(Fi,w,v);return _([A,E,z,F]),d&&(z=L(z,[z.shape[1],z.shape[2],z.shape[3]])),{value:z,gradFunc:C}})(m,f,x)}var tv=$({fusedConv2d_:zM});function BM(r,t,e,o,n,s=[1,1],i){let a=r;r.rank===3&&(a=L(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=L(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={x:a,dy:l},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,filterShape:e};return N.runKernel(Va,c,u)}var Gm=$({depthwiseConv2dNativeBackpropFilter_:BM});function VM(r,t,e,o,n,s=[1,1],i){let a=t,l=!1;t.rank===3&&(l=!0,a=L(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={dy:a,filter:e},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,inputShape:r},p=N.runKernel(Ga,c,u);return l?L(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Um=$({depthwiseConv2dNativeBackpropInput_:VM});function GM({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(Qi(N.state.gradientDepth,l)===!1){let v=Hi(r,t,e,o,n,s,i);return a!=null&&(v=X(v,a)),Ji(v,l,c,u)}let p=k(r,"x","depthwiseConv2d","float32"),f=k(t,"filter","depthwiseConv2d","float32"),m=p,d=!1;p.rank===3&&(d=!0,m=L(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(m.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${m.rank}.`),T(f.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${f.rank}.`),T(m.shape[3]===f.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${m.shape[3]}) must match the inChannels dimension in filter ${f.shape[2]}.`),s==null&&(s=[1,1]),T(tr(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),oe("fused depthwiseConv2d",o,i);let h=Ui(m.shape,f.shape,e,s,o,i,!0),g;a!=null&&(g=k(a,"bias","fused conv2d"),[g]=Bt(g,p),Dt(h.outShape,g.shape));let x;c!=null&&(x=k(c,"prelu weights","fused depthwiseConv2d"));let y=(v,S)=>{T(Mr(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[E,A,F,_]=S,z=Yi(v,F,l),B=Um(A.shape,z,E,e,o,s,i),V=Gm(A,z,E.shape,e,o,s,i);if(_!=null){let W=Zi(g,z);return[B,V,W]}return[B,V]},C={x:m,filter:f,bias:g,preluActivationWeights:x},w={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?Co((S,E,A)=>{let F=N.runKernel(_i,C,w);return A([E,S,F]),d&&(F=L(F,[F.shape[1],F.shape[2],F.shape[3]])),{value:F,gradFunc:y}})(m,f):Co((S,E,A,F)=>{let _=N.runKernel(_i,C,w);return F([E,S,_,A]),d&&(_=L(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:y}})(m,f,g)}var ev=$({fusedDepthwiseConv2d_:GM});function UM({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:a=.2}){if(Qi(N.state.gradientDepth,s)===!1){let z=Jt(r,t,e,o);return n!=null&&(z=X(z,n)),Ji(z,s,i,a)}let l=k(r,"a","fused matMul"),c=k(t,"b","fused matMul");[l,c]=Bt(l,c);let u=e?l.shape[l.rank-2]:l.shape[l.rank-1],p=o?c.shape[c.rank-1]:c.shape[c.rank-2],f=e?l.shape[l.rank-1]:l.shape[l.rank-2],m=o?c.shape[c.rank-2]:c.shape[c.rank-1],d=l.shape.slice(0,-2),h=c.shape.slice(0,-2),g=zt(d),x=zt(h);T(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${l.shape} and ${c.shape} and transposeA=${e} and transposeB=${o} must match.`);let C=Dt(l.shape.slice(0,-2),c.shape.slice(0,-2)).concat([f,m]),w=e?L(l,[g,u,f]):L(l,[g,f,u]),v=o?L(c,[x,m,p]):L(c,[x,p,m]),S;n!=null&&(S=k(n,"bias","fused matMul"),[S]=Bt(S,l),Dt(C,S.shape));let E;i!=null&&(E=k(i,"prelu weights","fused matMul"));let A=(z,B)=>{let[V,W,G,q]=B,Y=Yi(L(z,G.shape),G,s),H,J;if(!e&&!o?(H=Jt(Y,W,!1,!0),J=Jt(V,Y,!0,!1)):!e&&o?(H=Jt(Y,W,!1,!1),J=Jt(Y,V,!0,!1)):e&&!o?(H=Jt(W,Y,!1,!0),J=Jt(V,Y,!1,!1)):(H=Jt(W,Y,!0,!0),J=Jt(Y,V,!0,!0)),n!=null){let nt=Zi(q,Y);return[H,J,nt]}else return[H,J]},F={a:w,b:v,bias:S,preluActivationWeights:E},_={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:a};return n==null?Co((B,V,W)=>{let G=N.runKernel(Di,F,_);return W([B,V,G]),{value:L(G,C),gradFunc:A}})(w,v):Co((B,V,W,G)=>{let q=N.runKernel(Di,F,_);return G([B,V,q,W]),{value:L(q,C),gradFunc:A}})(w,v,S)}var rv=$({fusedMatMul_:UM});function WM(r,t,e,o,n="bilinear",s=0){let i=k(r,"image","cropAndResize"),a=k(t,"boxes","cropAndResize","float32"),l=k(e,"boxInd","cropAndResize","int32"),c=a.shape[0];T(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${a.shape}.`),T(l.rank===1&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${a.shape}.`),T(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),T(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),T(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:l},p={method:n,extrapolationValue:s,cropSize:o};return N.runKernel(za,u,p)}var ov=$({cropAndResize_:WM});function HM(r){let t=k(r,"image","flipLeftRight","float32");T(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return N.runKernel(qa,e,{})}var nv=$({flipLeftRight_:HM});function KM(r){let t=k(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];T(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),T(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,lr(t,n)}var sv=$({grayscaleToRGB_:KM});function qM(r){let t=k(r,"image","RGBToGrayscale"),e=t.rank-1,o=t.shape[e];T(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),T(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=Q(t,"float32"),i=Ne([.2989,.587,.114]),a;switch(t.rank){case 2:a=kl("ij,j->i",s,i);break;case 3:a=kl("ijk,k->ij",s,i);break;case 4:a=kl("ijkl,l->ijk",s,i);break;case 5:a=kl("ijklm,m->ijkl",s,i);break;case 6:a=kl("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=Fe(a,-1),Q(a,n)}var iv=$({rgbToGrayscale_:qM});function jM(r,t,e=0,o=.5){let n=k(r,"image","rotateWithOffset","float32");T(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:t,fillValue:e,center:o};return N.runKernel(cl,s,i)}var av=$({rotateWithOffset_:jM});function ro(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=r.shape[0];return e=Math.min(e,i),T(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),T(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),T(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),T(t.rank===1,()=>"scores must be a 1D tensor"),T(t.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${t.shape[0]}`),T(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function XM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=k(r,"boxes","nonMaxSuppression","float32"),i=k(t,"scores","nonMaxSuppression","float32"),a=ro(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return N.runKernel(Qa,{boxes:s,scores:i},l)}var lv=$({nonMaxSuppression_:XM});function cv(r,t,e){let o=YM(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function YM(r,t,e){return JM(r,t,e||ZM)}function ZM(r,t){return r>t?1:r<t?-1:0}function JM(r,t,e){let o=0,n=r.length,s=0,i=!1;for(;o<n;){s=o+(n-o>>>1);let a=e(t,r[s]);a>0?o=s+1:(n=s,i=!a)}return i?o:-o-1}function Wm(r,t,e,o,n){return Ub(r,t,e,o,n,0)}function Hm(r,t,e,o,n,s){return Ub(r,t,e,o,n,0,!1,s,!0)}function Km(r,t,e,o,n,s){return Ub(r,t,e,o,n,s,!0)}function Ub(r,t,e,o,n,s,i=!1,a=!1,l=!1){let c=[];for(let g=0;g<t.length;g++)t[g]>n&&c.push({score:t[g],boxIndex:g,suppressBeginIndex:0});c.sort(uv);let u=s>0?-.5/s:0,p=[],f=[];for(;p.length<e&&c.length>0;){let g=c.pop(),{score:x,boxIndex:y,suppressBeginIndex:C}=g;if(x<n)break;let w=!1;for(let v=p.length-1;v>=C;--v){let S=QM(r,y,p[v]);if(S>=o){w=!0;break}if(g.score=g.score*tL(o,u,S),g.score<=n)break}g.suppressBeginIndex=p.length,w||(g.score===x?(p.push(y),f.push(g.score)):g.score>n&&cv(c,g,uv))}let m=p.length,d=e-m;a&&d>0&&(p.push(...new Array(d).fill(0)),f.push(...new Array(d).fill(0)));let h={selectedIndices:p};return i&&(h.selectedScores=f),l&&(h.validOutputs=m),h}function QM(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),i=Math.min(o[1],o[3]),a=Math.max(o[0],o[2]),l=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),f=Math.max(n[1],n[3]),m=(a-s)*(l-i),d=(p-c)*(f-u);if(m<=0||d<=0)return 0;let h=Math.max(s,c),g=Math.max(i,u),x=Math.min(a,p),y=Math.min(l,f),C=Math.max(x-h,0)*Math.max(y-g,0);return C/(m+d-C)}function tL(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function uv(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function eL(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=k(r,"boxes","nonMaxSuppressionAsync"),i=k(t,"scores","nonMaxSuppressionAsync"),a=ro(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:p}=Wm(c,u,e,o,n);return s!==r&&s.dispose(),i!==t&&i.dispose(),Ne(p,"int32")}var pv=eL;function rL(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=k(r,"boxes","nonMaxSuppression"),a=k(t,"scores","nonMaxSuppression"),l=ro(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c={boxes:i,scores:a},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=N.runKernel(el,c,u);return{selectedIndices:p[0],selectedScores:p[1]}}var fv=$({nonMaxSuppressionWithScore_:rL});async function oL(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=k(r,"boxes","nonMaxSuppressionAsync"),a=k(t,"scores","nonMaxSuppressionAsync"),l=ro(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c=await Promise.all([i.data(),a.data()]),u=c[0],p=c[1],{selectedIndices:f,selectedScores:m}=Km(u,p,e,o,n,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ne(f,"int32"),selectedScores:Ne(m)}}var mv=oL;function nL(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=k(r,"boxes","nonMaxSuppression"),a=k(t,"scores","nonMaxSuppression"),l=ro(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,f={boxes:i,scores:a},m={maxOutputSize:c,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=N.runKernel(tl,f,m);return{selectedIndices:d[0],validOutputs:d[1]}}var dv=$({nonMaxSuppressionPadded_:nL});async function sL(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=k(r,"boxes","nonMaxSuppressionAsync"),a=k(t,"scores","nonMaxSuppressionAsync"),l=ro(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,[f,m]=await Promise.all([i.data(),a.data()]),{selectedIndices:d,validOutputs:h}=Hm(f,m,c,u,p,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ne(d,"int32"),validOutputs:Nt(h,"int32")}}var hv=sL;function iL(r,t,e=!1,o=!1){let n=k(r,"images","resizeBilinear");T(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),T(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),T(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=L(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(Is,a,l);return i?L(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var gv=$({resizeBilinear_:iL});function aL(r,t,e=!1,o=!1){let n=k(r,"images","resizeNearestNeighbor");T(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),T(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),T(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),T(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=L(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(vs,a,l);return i?L(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var xv=$({resizeNearestNeighbor_:aL});function lL(r,t="binary",e=!1,o=.5){let n=k(r,"image","threshold"),s=.2989,i=.587,a=.114,l=n.shape[0]*n.shape[1],c=D(Ne([o]),255),u,p,f,m;if(T(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),T(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),T(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),T(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,f]=ur(n,[1,1,1],-1);let g=D(u,s),x=D(p,i),y=D(f,a);m=X(X(g,x),y)}else m=r;if(t==="otsu"){let g=x0(Q(W0(m),"int32"),An([]),256);c=cL(g,l)}let d=e?jo(m,c):ke(m,c);return Q(D(d,255),"int32")}function cL(r,t){let e=Ne([-1]),o=Ne([0]),n=Ne([0]),s,i,a,l,c,u;for(let p=0;p<r.size-1;p++){s=Xt(r,0,p+1),i=Xt(r,p+1),c=at(ut(s),t),u=at(ut(i),t);let f=ut(D(s,_n(0,s.size)));a=at(f,ut(s));let m=Fn(i.shape,s.size),d=X(_n(0,i.size),m),h=D(i,d);l=at(ut(h),ut(i));let g=ft(a,l),x=ft(a,l),y=D(c,u);n=D(D(y,g),x);let C=ke(n,o);o=ye(C,n,o),e=ye(C,Ne([p]),e)}return e}var bv=$({threshold_:lL});function uL(r,t,e="nearest",o="constant",n=0,s){let i=k(r,"image","transform","float32"),a=k(t,"transforms","transform","float32");T(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),T(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:a},c={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return N.runKernel(ll,l,c)}var yv=$({transform_:uL});function pL(r,t,e){let o=k(r,"a","bandPart");T(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,i]=o.shape.slice(-2),a,l;typeof t=="number"?(T(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),T(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),a=k(t<0?s:t,"numLower","bandPart")):(T(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),a=ye(bu(t,0),s,Vs(t,s))),typeof e=="number"?(T(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),T(e<=i,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${i}).`),l=k(e<0?i:e,"numUpper","bandPart")):(T(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=ye(bu(e,0),i,Vs(e,i)));let c=L(_n(0,s,1,"int32"),[-1,1]),u=_n(0,i,1,"int32"),p=ft(c,u),f=Jr(jo(p,a),Pr(p,Ht(l))),m=ae([s,i],o.dtype);return L(pr(eo(L(o,[-1,s,i])).map(d=>ye(f,d,m))),n)}var wv=$({bandPart_:pL});function fL(r){let t;if(Array.isArray(r)){t=!1,T(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)T(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=ur(r,r.shape[0],0).map(n=>On(n,[0]));T(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(N.tidy(()=>{let s=o[n];if(n>0)for(let i=0;i<n;++i){let a=D(ut(D(e[i],s)),e[i]);s=ft(s,a)}return at(s,Om(s,"euclidean"))}));return t?pr(e,0):e}var Cv=$({gramSchmidt_:fL});function mL(r,t=!1){if(T(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return vv(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((l,c)=>l*c),o=eo(L(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(l=>{let[c,u]=vv(l,t);n.push(c),s.push(u)});let i=L(pr(n,0),r.shape),a=L(pr(s,0),r.shape);return[i,a]}}function vv(r,t=!1){return N.tidy(()=>{T(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Al(e),s=Or(r),i=Vm([[1]],[1,1]),a=Or(i),l=e>=o?o:e;for(let c=0;c<l;++c){let u=s,p=a,f=n;[a,s,n]=N.tidy(()=>{let m=Xt(s,[c,c],[e-c,1]),d=Om(m),h=Xt(s,[c,c],[1,1]),g=ye(ke(h,0),Vm([[-1]]),Vm([[1]])),x=ft(h,D(g,d)),y=at(m,x);y.shape[0]===1?a=Or(i):a=De([i,Xt(y,[1,0],[y.shape[0]-1,y.shape[1]])],0);let C=Ht(at(Jt(g,x),d)),w=Xt(s,[c,0],[e-c,o]),v=D(C,a),S=Ft(a);if(c===0)s=ft(w,Jt(v,Jt(S,w)));else{let F=ft(w,Jt(v,Jt(S,w)));s=De([Xt(s,[0,0],[c,o]),F],0)}let E=Ft(v),A=Xt(n,[0,c],[e,n.shape[1]-c]);if(c===0)n=ft(A,Jt(Jt(A,a),E));else{let F=ft(A,Jt(Jt(A,a),E));n=De([Xt(n,[0,0],[e,c]),F],1)}return[a,s,n]}),Tt([u,p,f])}return!t&&e>o&&(n=Xt(n,[0,0],[e,o]),s=Xt(s,[0,0],[o,o])),[n,s]})}var Iv=$({qr_:mL});var zr={flipLeftRight:nv,grayscaleToRGB:sv,resizeNearestNeighbor:xv,resizeBilinear:gv,rgbToGrayscale:iv,rotateWithOffset:av,cropAndResize:ov,nonMaxSuppression:lv,nonMaxSuppressionAsync:pv,nonMaxSuppressionWithScore:fv,nonMaxSuppressionWithScoreAsync:mv,nonMaxSuppressionPadded:dv,nonMaxSuppressionPaddedAsync:hv,threshold:bv,transform:yv},Sv={bandPart:wv,gramSchmidt:Cv,qr:Iv};var K={};Wr(K,{Serializable:()=>Tu,SerializationMap:()=>qm,getRegisteredName:()=>hL,registerClass:()=>Hb});var dL=new Map,Wb=new Map,Tu=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},qm=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function Hb(r,t,e){T(r.className!=null,()=>"Class being registered does not have the static className property defined."),T(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),T(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let o=e,n=t+">"+o;return qm.register(r),dL.set(n,r),Wb.set(r,n),r}function hL(r){return Wb.has(r)?Wb.get(r):r.className}var Xe=class extends Tu{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let i=o.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return Tt(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Nb(t,e)}dispose(){this.iterations_!=null&&Tt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:Nt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Xe,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Bl=class extends Xe{static get className(){return"Adadelta"}constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:P(()=>It(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:P(()=>It(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedGrads[n].variable,c=this.accumulatedUpdates[n].variable;P(()=>{let u=X(D(l,this.rho),D(_t(a),1-this.rho)),p=D(at(ie(X(c,this.epsilon)),ie(X(l,this.epsilon))),a),f=X(D(c,this.rho),D(_t(p),1-this.rho));l.assign(u),c.assign(f);let m=X(D(p,-this.learningRate),s);s.assign(m)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Tt(this.accumulatedGrads.map(t=>t.variable)),Tt(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var Vl=class extends Xe{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:P(()=>Fn(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let a=this.accumulatedGrads[n].variable;P(()=>{let l=X(a,_t(i));a.assign(l);let c=X(D(at(i,ie(X(l,N.backend.epsilon()))),-this.learningRate),s);s.assign(c)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Tt(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var Gl=class extends Xe{static get className(){return"Adam"}constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],P(()=>{this.accBeta1=Nt(e).variable(),this.accBeta2=Nt(o).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);P(()=>{let o=ft(1,this.accBeta1),n=ft(1,this.accBeta2);e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:P(()=>It(a).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:P(()=>It(a).variable(l))});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,f=X(D(u,this.beta1),D(c,1-this.beta1)),m=X(D(p,this.beta2),D(_t(c),1-this.beta2)),d=at(f,o),h=at(m,n);u.assign(f),p.assign(m);let g=X(D(at(d,X(ie(h),this.epsilon)),-this.learningRate),a);a.assign(g)}),this.accBeta1.assign(D(this.accBeta1,this.beta1)),this.accBeta2.assign(D(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Tt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Tt(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),P(()=>{this.accBeta1.assign(Lr(this.beta1,this.iterations_+1)),this.accBeta2.assign(Lr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var Ul=class extends Xe{static get className(){return"Adamax"}constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],P(()=>{this.iteration=Nt(0).variable(),this.accBeta1=Nt(e).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);P(()=>{let o=ft(1,this.accBeta1),n=at(-this.learningRate,X(D(this.iteration,this.decay),1));e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:It(a).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:It(a).variable(l)});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,f=X(D(u,this.beta1),D(c,1-this.beta1)),m=D(p,this.beta2),d=Re(c),h=Qr(m,d);u.assign(f),p.assign(h);let g=X(D(at(n,o),at(f,X(h,this.epsilon))),a);a.assign(g)}),this.iteration.assign(X(this.iteration,1)),this.accBeta1.assign(D(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Tt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Tt(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var Ws=class extends Xe{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let i=N.registeredVariables[o];P(()=>{let a=X(D(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=ar(Nt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var Wl=class extends Ws{static get className(){return"Momentum"}constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=Nt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:P(()=>It(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(t)?t[n].tensor:t[o];a!=null&&P(()=>{let l,c=X(D(this.m,i),a);this.useNesterov?l=X(D(this.c,X(a,D(c,this.m))),s):l=X(D(this.c,c),s),i.assign(c),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Tt(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var Hl=class extends Xe{static get className(){return"RMSProp"}constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=N.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:P(()=>It(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:P(()=>It(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:P(()=>It(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedMeanSquares[n].variable,c=this.accumulatedMoments[n].variable;P(()=>{let u=X(D(l,this.decay),D(_t(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,f=X(D(p,this.decay),D(a,1-this.decay)),m=at(D(a,this.learningRate),ie(ft(u,X(_t(f),this.epsilon)))),d=X(D(c,this.momentum),m);l.assign(u),p.assign(f),c.assign(d);let h=ft(s,d);s.assign(h)}else{let p=X(D(l,this.decay),D(_t(a),1-this.decay)),f=X(D(c,this.momentum),at(D(a,this.learningRate),ie(X(p,this.epsilon))));l.assign(p),c.assign(f);let m=ft(s,f);s.assign(m)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Tt(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Tt(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Tt(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var gL=[Bl,Vl,Gl,Ul,Wl,Hl,Ws];function kv(){for(let r of gL)Hb(r)}var Io={};Wr(Io,{CompositeArrayBuffer:()=>Ke,browserFiles:()=>Nv,browserHTTPRequest:()=>Rv,concatenateArrayBuffers:()=>qC,copyModel:()=>a0,decodeWeights:()=>Sm,decodeWeightsStream:()=>WC,encodeWeights:()=>GC,fromMemory:()=>Dv,fromMemorySync:()=>Zb,getLoadHandlers:()=>ZC,getModelArtifactsForJSON:()=>xl,getModelArtifactsForJSONSync:()=>Zx,getModelArtifactsInfoForJSON:()=>Uo,getSaveHandlers:()=>YC,getWeightSpecs:()=>lu,http:()=>Xm,isHTTPScheme:()=>jm,listModels:()=>s0,loadWeights:()=>$v,moveModel:()=>l0,registerLoadRouter:()=>XC,registerSaveRouter:()=>jC,removeModel:()=>i0,weightsLoaderFactory:()=>Xb,withSaveHandler:()=>Fv,withSaveHandlerSync:()=>_v});var xL="model",bL=".json",yL=".weights.bin";function Tv(r){return new Promise(t=>setTimeout(t)).then(r)}var Kl=class r{constructor(t){if(!M().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=xL),this.modelJsonFileName=t+bL,this.weightDataFileName=t+yL}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Ke.join(t.weightData),o=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=km(t,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await Tv(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=o,await Tv(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Uo(t)}}}};Kl.URL_SCHEME="downloads://";var Kb=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),i=s.modelTopology;if(i==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:i});return}let l=xl(s,c=>this.loadWeights(c));t(l)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let i of t)e.push(...i.weights),o.push(...i.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(i=>this.loadWeightsFile(i,n[i]));return Promise.all(s).then(i=>[e,i])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=i=>{let a=i.target.result;o(a)},s.onerror=i=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Yx(s.name)),n={};for(let s of t)s.paths.forEach(i=>{let a=Yx(i);if(e.indexOf(a)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${a}'`);if(e.push(a),o.indexOf(a)===-1)throw new Error(`Weight file with basename '${a}' is not provided.`);n[i]=this.weightsFiles[o.indexOf(a)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},wL=r=>M().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Kl.URL_SCHEME)?CL(r.slice(Kl.URL_SCHEME.length)):null;Me.registerSaveRouter(wL);function CL(r="model"){return new Kl(r)}function Nv(r){return new Kb(r)}function qb(r,t,e,o){i(r),e=e??0,o=o??1,a(e,o);let n=0,s=l=>(l.then(c=>{let u=e+ ++n/r.length*(o-e);return t(u),c}),l);function i(l){T(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function a(l,c){T(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),T(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),T(c>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${c}`)}return Promise.all(r.map(s))}async function jb(r,t){t==null&&(t={});let e=t.fetchFunc==null?M().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),a=(t.onProgress==null?await Promise.all(o):await qb(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(a):await qb(a,t.onProgress,.5,1)}function Ev(r,t){var e;let o=t.fetchFunc==null?M().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async i=>{for(var a;n<r.length;){s||(s=(await o(r[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:c}=await s.read();if(l){n++,s=void 0,(a=t.onProgress)===null||a===void 0||a.call(t,n/r.length);continue}i.enqueue(c);return}i.close()}})}async function $v(r,t="",e,o){return Xb(i=>jb(i,{requestInit:o}))(r,t,e)}function Xb(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},i=o!=null?o.map(()=>!1):[],a=[];if(t.forEach((m,d)=>{let h=0;m.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,y=Rn[x]*zt(g.shape),C=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:y})};o!=null?o.forEach((w,v)=>{w===g.name&&(C(),i[v]=!0)}):C(),a.push(g.name),h+=y})}),!i.every(m=>m)){let m=o.filter((d,h)=>!i[h]);throw new Error(`Could not find weights in manifest with names: ${m.join(", ")}. 
Manifest JSON has weights with names: ${a.join(", ")}.`)}let l=n.reduce((m,d,h)=>(d&&m.push(h),m),[]),c=[];l.forEach(m=>{t[m].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;c.push(h)})});let u=await r(c),p={},f=0;return l.forEach(m=>{let d=t[m].paths.length,h=new Ke(u.slice(f,f+d));s[m].forEach(x=>{let y=h.slice(x.groupOffset,x.groupOffset+x.sizeBytes),C=Sm(y,[x.manifestEntry]);for(let w in C)p[w]=C[w]}),f+=d}),p}}var vL="application/octet-stream",IL="application/json",Nu=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(T(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=M().platform.fetch,T(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&T(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=km(t,o);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:IL}),"model.json"),t.weightData!=null){let i=Ke.join(t.weightData);e.body.append("model.weights.bin",new Blob([i],{type:vL}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Uo(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return xl(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),o=lu(t.weightsManifest),n=()=>Ev(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=SL(e),s=this.weightPathPrefix||o,i=[],a=[];for(let l of t)for(let c of l.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(c)):i.push(s+c+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(t){let e=await this.getWeightUrls(t),o=lu(t),n=await jb(e,this.loadOptions);return[o,n]}};Nu.URL_SCHEME_REGEX=/^https?:\/\//;function SL(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function jm(r){return r.match(Nu.URL_SCHEME_REGEX)!=null}var Av=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>jm(o)):e=jm(r),e)return Xm(r,t)}return null};Me.registerSaveRouter(Av);Me.registerLoadRouter(Av);function Xm(r,t){return new Nu(r,t)}function Rv(r,t){return Xm(r,t)}var Eu=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Ym=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Yb=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function Dv(r,t,e,o){let n=arguments;return new Yb(Zb(...n))}function Zb(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Eu(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Eu({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Eu({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function Fv(r){return new Ym(r)}function _v(r){return new Ym(r)}var Zm={};Wr(Zm,{draw:()=>DL,fromPixels:()=>FL,fromPixelsAsync:()=>$L,toPixels:()=>RL});var ea,Ov=!1;function Mv(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,i=!1,a=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)i=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)a=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(ul(tu,N.backendName)!=null){let d={pixels:r},h={numChannels:t};return N.runKernel(tu,d,h)}let[c,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(i)p=r.getContext("2d").getImageData(0,0,c,u).data;else if(o||e)p=r.data;else if(s||n||a){if(ea==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")ea=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ea=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ea.canvas.width=c,ea.canvas.height=u,ea.drawImage(r,0,0,c,u),p=ea.getImageData(0,0,c,u).data}let f;if(t===4)f=new Int32Array(p);else{let d=c*u;f=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)f[h*t+g]=p[h*4+g]}return j0(f,[u,c,t],"int32")}function kL(r){return r!=null&&r.data instanceof Uint8Array}function TL(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function NL(r){return r!=null&&r.width!==0&&r.height!==0}function EL(r){return TL()&&!(r instanceof ImageBitmap)&&NL(r)&&!kL(r)}async function $L(r,t=3){let e=null;if(M().getBool("WRAP_TO_IMAGEBITMAP")&&EL(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return Mv(e,t)}function Lv(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function AL(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function RL(r,t){let e=k(r,"img","toPixels");if(!(r instanceof re)){let c=e;e=Q(c,"int32"),c.dispose()}Lv(e);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],i=await e.data(),a=e.dtype==="float32"?255:1,l=new Uint8ClampedArray(n*o*4);for(let c=0;c<o*n;++c){let u=[0,0,0,255];for(let f=0;f<s;f++){let m=i[c*s+f];if(e.dtype==="float32"){if(m<0||m>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${m}.`)}else if(e.dtype==="int32"&&(m<0||m>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${m}.`);s===1?(u[0]=m*a,u[1]=m*a,u[2]=m*a):u[f]=m*a}let p=c*4;l[p+0]=Math.round(u[0]),l[p+1]=Math.round(u[1]),l[p+2]=Math.round(u[2]),l[p+3]=Math.round(u[3])}if(t!=null){Ov||ul(Zc,N.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),Ov=!0),t.width=n,t.height=o;let c=t.getContext("2d"),u=new ImageData(l,n,o);c.putImageData(u,0,0)}return e!==r&&e.dispose(),l}function DL(r,t,e){let o=k(r,"img","draw");if(!(r instanceof re)){let i=o;o=Q(i,"int32"),i.dispose()}Lv(o),AL(e?.imageOptions);let n={image:o},s={canvas:t,options:e};N.runKernel(Zc,n,s)}var FL=$({fromPixels_:Mv});function _L(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(zt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=r.shape,l=n.slice();l.pop();let c=1;for(let p=s;p<e;++p)c*=a[p],l.push(a[p]);let u=[...Mo(r.shape).map(p=>p/c),1].slice(0,s);return[l,i,c,u]}var Le={};Wr(Le,{assertParamsValid:()=>ML,computeFlatOffset:()=>VL,computeOutShape:()=>PL,getNormalizedAxes:()=>zL,isSliceContinous:()=>BL,maskToAxes:()=>LL,parseSliceParams:()=>Qb,sliceInfo:()=>GL,startForAxis:()=>Hv,startIndicesWithElidedDims:()=>Gv,stopForAxis:()=>Kv,stopIndicesWithElidedDims:()=>Uv,stridesForAxis:()=>Wv,stridesWithElidedDims:()=>zv});var Jb=-2,OL=-1;function ML(r,t,e){let o=r.shape.length;T(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),T(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)T(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function LL(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function PL(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function zv(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function Bv(r,t,e){return e<=r?e:e-(t-1)}function Vv(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function zL(r,t,e,o,n,s,i,a,l){let c=r.length,u=new Array(c),p=new Array(c),f=new Array(c);if(t.length&&e>0){let m=t[0],d=e+1;u=Gv(i,m,d,o,r),p=Uv(a,m,d,n,r),f=zv(s,m,d,r)}else for(let m=0;m<c;m++)u[m]=Hv(i,o,s,r,m,l),p[m]=Kv(a,n,s,r,m,l),f[m]=Wv(s,m,l);return{begin:u,end:p,strides:f}}function Gv(r,t,e,o,n){let s=[...n],i=Vv(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let l=Bv(t,e,a),c=o[l];r&1<<l&&(c=0),s[a]=c}return s}function Uv(r,t,e,o,n){let s=[...n],i=Vv(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let l=Bv(t,e,a),c=o[l];r&1<<l&&(c=Number.MAX_SAFE_INTEGER),s[a]=c}for(let a=0;a<s.length;a++){let l=n[a];s[a]<0&&(s[a]+=l),s[a]=Ia(0,s[a],n[a])}return s}function Wv(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function Hv(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),i=Ia(0,i,l-1),i}function Kv(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),a>0?i=Ia(0,i,l):i=Ia(-1,i,l-1),i}function BL(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function VL(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function Qb(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(i=>{T(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((i,a)=>i>=0?i:(T(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),r.shape[a]-o[a])),[o,s]}function GL(r,t,e,o,n,s,i,a,l){let c;if(o==null?(c=new Array(t.length),c.fill(1)):c=o,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:c.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};for(let C=0;C<p.dims;C++)u&&(1<<C&a)!==0&&p.numAddAxisAfterEllipsis++,1<<C&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let f={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};UL(p,f);let m=!0,d=!0,h=!0,g=[],x=[];for(let C=0;C<r.length;++C){if(f.strides[C]===0)throw Error(`strides[${C}] must be non-zero`);let w=!!(f.shrinkAxisMask&1<<C),v=r[C];if(v===-1){g.push(w?1:-1);continue}let S=[f.beginMask&1<<C,f.endMask&1<<C],E=[f.strides[C]>0?0:-1,f.strides[C]>0?v:v-1];if(w&&f.strides[C]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&f.strides[C]===1;let A=!!(f.beginMask&1<<C&&f.endMask&1<<C);if(f.beginValid&&f.endValid){if(w){let B=f.begin[C]<0?v+f.begin[C]:f.begin[C];if(f.begin[C]=B,f.end[C]=f.begin[C]+1,B<0||B>=v)throw Error(`slice index ${f.begin[C]} of dimension ${C} out of bounds.`)}else f.begin[C]=Pv(f.begin[C],0,f.strides[C],v,S,E),f.end[C]=Pv(f.end[C],1,f.strides[C],v,S,E);let z=f.strides[C]===1&&f.begin[C]===0&&f.end[C]===v;m=m&&z,d=d&&(C===0&&f.strides[C]===1||z)}else m=m&&f.strides[C]===1&&A,d=d&&(C===0&&f.strides[C]===1||A);let F,_=!1;if(f.beginValid&&f.endValid?(F=f.end[C]-f.begin[C],_=!0):w?(F=1,_=!0):A&&v>=0&&(f.strides[C]<0?F=-v:F=v,_=!0),_){let z;F===0||F<0!=f.strides[C]<0?z=0:z=Math.trunc(F/f.strides[C])+(F%f.strides[C]!==0?1:0),g.push(z)}else g.push(-1)}for(let C=0;C<f.finalShapeGatherIndices.length;++C){let w=f.finalShapeGatherIndices[C];w>=0?x.push(g[w]):w===Jb&&x.push(1)}return{finalShapeSparse:x.filter((C,w)=>f.finalShapeGatherIndices[w]!==Jb),finalShape:x,isIdentity:m,sliceDim0:d,isSimpleSlice:h,begin:f.begin,end:f.end,strides:f.strides}}function UL(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Jb),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(OL),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function Pv(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let i=r<0?o+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var Jm=class{static sgd(t){return new Ws(t)}static momentum(t,e,o=!1){return new Wl(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new Hl(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new Gl(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new Bl(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new Ul(t,e,o,n,s)}static adagrad(t,e=.1){return new Vl(t,e)}};var ra=Jm;var WL=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function $u(){return new Promise(r=>WL(()=>r()))}var I={};Wr(I,{ERF_A1:()=>sP,ERF_A2:()=>iP,ERF_A3:()=>aP,ERF_A4:()=>lP,ERF_A5:()=>cP,ERF_P:()=>nP,PARALLELIZE_THRESHOLD:()=>Qm,RowPartitionType:()=>Xo,SELU_SCALE:()=>ey,SELU_SCALEALPHA:()=>ty,applyActivation:()=>Ji,assertAndGetBroadcastShape:()=>Dt,assertAxesAreInnerMostDims:()=>gO,assertParamsConsistent:()=>HL,assignToTypedArray:()=>hP,axesAreInnerMostDims:()=>vb,calculateShapes:()=>DM,checkEinsumDimSizes:()=>CP,checkPadOnDimRoundingMode:()=>oe,combineLocations:()=>C0,combineRaggedTensorToTensorShapes:()=>qL,complexWithEvenIndex:()=>fP,complexWithOddIndex:()=>mP,computeConv2DInfo:()=>Ui,computeConv3DInfo:()=>m0,computeDefaultPad:()=>ib,computeDilation2DInfo:()=>S_,computeOptimalWindowSize:()=>ZL,computeOutAndReduceShapes:()=>Ib,computeOutShape:()=>KL,computePool2DInfo:()=>k_,computePool3DInfo:()=>T_,convertConv2DDataFormat:()=>d0,decodeEinsumEquation:()=>yP,eitherStridesOrDilationsAreOne:()=>tr,expandShapeToKeepDim:()=>qo,exponent:()=>xP,exponents:()=>gP,fromStringArrayToUint8:()=>GP,fromUint8ToStringArray:()=>VP,getAxesPermutation:()=>Sb,getBroadcastDims:()=>w0,getComplexWithIndex:()=>dP,getEinsumComputePath:()=>vP,getEinsumPermutation:()=>wP,getFusedBiasGradient:()=>Zi,getFusedDyActivation:()=>Yi,getImageCenter:()=>JL,getInnerMostAxes:()=>xO,getPermuted:()=>tP,getRaggedRank:()=>XL,getReductionAxes:()=>Qt,getReshaped:()=>QL,getReshapedPermuted:()=>eP,getRowPartitionTypesHelper:()=>jL,getSliceBeginCoords:()=>rP,getSliceSize:()=>oP,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>TP,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>NP,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>EP,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>RP,getSparseReshapeInputOutputMismatchErrorMessage:()=>FP,getSparseReshapeInputOutputMultipleErrorMessage:()=>DP,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>$P,getSparseReshapeNegativeOutputDimErrorMessage:()=>AP,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>LP,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>_P,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>OP,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>MP,getUndoAxesPermutation:()=>fu,isIdentityPermutation:()=>IP,log:()=>TF,mergeRealAndImagArrays:()=>uP,prepareAndValidate:()=>_L,prepareSplitSize:()=>kP,segment_util:()=>oy,shouldFuse:()=>Qi,slice_util:()=>Le,splitRealAndImagArrays:()=>pP,stridesOrDilationsArePositive:()=>Ko,tupleValuesAreOne:()=>Mr,upcastType:()=>Te,validateDefaultValueShape:()=>YL,validateInput:()=>RM,validateUpdateShape:()=>X0,warn:()=>Vo});function HL(r,t){let e=r[0].length;r.forEach((n,s)=>{T(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),T(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let i=0;i<e;i++)T(i===t||n[i]===o[i],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function KL(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Xo;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Xo||(Xo={}));function qL(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],i=o[o.length-e.length+n],a=o[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${a}`)}else o[i]=s}return o}function jL(r){let t={FIRST_DIM_SIZE:Xo.FIRST_DIM_SIZE,VALUE_ROWIDS:Xo.VALUE_ROWIDS,ROW_LENGTHS:Xo.ROW_LENGTHS,ROW_SPLITS:Xo.ROW_SPLITS,ROW_LIMITS:Xo.ROW_LIMITS,ROW_STARTS:Xo.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function XL(r){return r.length===0?0:r[0]===Xo.FIRST_DIM_SIZE?r.length-1:r.length}function YL(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],i=t[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${i}`)}}var Qm=30;function ZL(r){return r<=Qm?r:Na(r,Math.floor(Math.sqrt(r)))}function JL(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function QL(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let i=0;i<s;++i)n=n.concat([r[i+1]/t[i],t[i]]);n=n.concat(r.slice(s+1))}return n}function tP(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let i=1;i<r;++i)i>=t*2+1||i%2===1?s.push(i):n.push(i);o.push(...n),o.push(0),o.push(...s)}return o}function eP(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function rP(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function oP(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var ty=1.7580993408473768,ey=1.0507009873554805;var nP=.3275911,sP=.254829592,iP=-.284496736,aP=1.421413741,lP=-1.453152027,cP=1.061405429;function uP(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function pP(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function fP(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function mP(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function dP(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function hP(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function gP(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function xP(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var ry="->",bP=/->/g,qv=",",jv="...";function yP(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(bP,"").length)/ry.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${ry}").`);let[o,n]=r.split(ry);T(o.indexOf(jv)===-1,()=>`The ellipsis notation ("${jv}") is not supported yet.`);let s=o.split(qv),i=s.length;if(t!==i)throw new Error(`Expected ${i} input tensors, received ${t}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let f=0;f<n.length;++f){let m=n[f];if(!s.some(d=>d.indexOf(m)!==-1))throw new Error(`Output subscripts contain the label ${m} not present in the input subscripts.`);a.indexOf(m)===-1&&a.push(m)}for(let f=0;f<o.length;++f){let m=o[f];a.indexOf(m)===-1&&m!==qv&&a.push(m)}let l=new Array(s.length);for(let f=0;f<i;++f){if(new Set(s[f].split("")).size!==s[f].length)throw new Error(`Found duplicate axes in input component ${s[f]}. Support for duplicate axes in input is not implemented yet.`);l[f]=[];for(let m=0;m<s[f].length;++m)l[f].push(a.indexOf(s[f][m]))}let c=a.length,u=n.length,p=[];for(let f=u;f<c;++f)p.push(f);return{allDims:a,summedDims:p,idDims:l}}function wP(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function CP(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let i=0;i<t[n].length;++i)o[t[n][i]]===void 0?o[t[n][i]]=s[i]:T(o[t[n][i]]===s[i],()=>`Expected dimension ${o[t[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function vP(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let i=0;i<n;++i)o.push([]);let s=[];for(let i=0;i<e.length;++i){let a=e[i],l=SP(t,a);for(let c of l)s.indexOf(c)===-1&&(o[i].push(c),s.push(c))}return{path:e,steps:o}}function IP(r){return r.every((t,e)=>t===e)}function SP(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function kP(r,t,e=0){let o=[];if(typeof t=="number")T(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((i,a)=>(a===-1&&(i+=1),i),0);T(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let i=t.reduce((a,l)=>l>0?a+l:a);t[s]=r.shape[e]-i}T(r.shape[e]===t.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function TP(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function NP(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function EP(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function $P(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function AP(r,t){return`size ${r} must be non-negative, not ${t}`}function RP(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function DP(r,t){let e=zt(r),o=zt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function FP(r,t){let e=zt(r),o=zt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function _P(){return"segment ids must be >= 0"}function OP(){return"segment ids are not increasing"}function MP(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function LP(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var oy={};Wr(oy,{collectGatherOpShapeInfo:()=>BP,computeOutShape:()=>zP,segOpComputeOptimalWindowSize:()=>PP});function PP(r,t){let e=!1,o;for(r<=Qm?(o=r,e=!0):o=Na(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=Na(r,o+1);return o}function zP(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function BP(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let i=r.shape[e],a=[],l=1,c=1,u=1;for(let p=0;p<o;++p)a.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<e;p++)a.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<n;p++)a.push(t.shape[p]);for(let p=e+1;p<s;p++)a.push(r.shape[p]),u*=r.shape[p];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:i,outputShape:a}}function VP(r){try{return r.map(t=>hl(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function GP(r){return r.map(t=>dl(t))}var Ye={};Wr(Ye,{nonMaxSuppressionV3Impl:()=>Wm,nonMaxSuppressionV4Impl:()=>Hm,nonMaxSuppressionV5Impl:()=>Km,whereImpl:()=>Z0});kv();var Br=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},fr=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},O=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},Ct=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},td=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}};var Au=class{constructor(t){this.maxEntries=t||100,this.cache=new Map}get(t){let e;return this.cache.has(t)&&(e=this.cache.get(t),this.cache.delete(t),this.cache.set(t,e)),e}put(t,e){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxEntries){let o=this.cache.keys().next().value;this.cache.delete(o)}this.cache.set(t,e)}getMaxEntries(){return this.maxEntries}setMaxEntries(t){if(t<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${t}.`);if(this.maxEntries>t)for(let e=0;e<this.maxEntries-t;e++){let o=this.cache.keys().next().value;this.cache.delete(o)}this.maxEntries=t}};function no(r,t){if(Array.isArray(r)){let e=[];for(let o=0;o<t;o++)e=e.concat(r);return e}else{let e=new Array(t);return e.fill(r),e}}function Vr(r,t){if(!r)throw new td(t)}function sy(r,t){let e=0;for(let o of r)o===t&&e++;return e}function Pe(r){return r.length===1?r[0]:r}function Vt(r){return Array.isArray(r)?r:[r]}function so(r){let e=r.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return e[0]!=="_"?e:"private"+e}function Mn(r){return r.length<=1||r.indexOf("_")===-1?r:r.replace(/[_]+(\w|$)/g,(t,e)=>e.toUpperCase())}var oo={};function ql(r){if(r==null)return null;let t={};return t.className=r.getClassName(),t.config=r.getConfig(),t}function ny(r){if(!(r==null||typeof r!="object"))if(Array.isArray(r))r.forEach(t=>ny(t));else{let t=Object.keys(r);for(let e of t){let o=r[e];o!=null&&typeof o=="object"&&(!Array.isArray(o)&&o.type==="ndarray"&&typeof o.value=="number"?r[e]=o.value:ny(o))}}}function Yo(r,t={},e={},o="object",n=!1){if(typeof r=="string"){let s=r,i;if(s in e)i=e[s];else if(s in oo)i=oo[s];else if(i=t[s],i==null)throw new O(`Unknown ${o}: ${r}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return i}else{let s=r;if(s.className==null||s.config==null)throw new O(`${o}: Improper config format: ${JSON.stringify(s)}.
'className' and 'config' must set.`);let i=s.className,a,l;if(i in e?[a,l]=e[i]:i in oo?[a,l]=oo.className:i in t&&([a,l]=t[i]),a==null)throw new O(`Unknown ${o}: ${i}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(l!=null){let c={};for(let m of Object.keys(oo))c[m]=oo[m];for(let m of Object.keys(e))c[m]=e[m];let u=s.config;u.customObjects=c;let p=Object.assign({},oo);for(let m of Object.keys(e))oo[m]=e[m];ny(s.config);let f=l(a,s.config,e,n);return oo=Object.assign({},p),f}else{let c=Object.assign({},oo);for(let p of Object.keys(e))oo[p]=e[p];let u=new a(s.config);return oo=Object.assign({},c),u}}}function UP(r,t){return r<t?-1:r>t?1:0}function Ru(r,t){return-1*UP(r,t)}function io(r){if(r==null)return r;let t=[];for(let e of r)t.indexOf(e)===-1&&t.push(e);return t}function Xv(r){if(r==null)throw new O(`Invalid value in obj: ${JSON.stringify(r)}`);for(let t in r)if(r.hasOwnProperty(t))return!1;return!0}function Zo(r,t,e){if(e!=null&&r.indexOf(e)<0)throw new O(`${e} is not a valid ${t}.  Valid values are ${r} or null/undefined.`)}function ed(r,t,e=0,o=1/0){return Vr(e>=0),Vr(o>=e),Array.isArray(r)&&r.length>=e&&r.length<=o&&r.every(n=>typeof n===t)}function Ce(r,t){Array.isArray(r)?(b.assert(r.length>0,()=>`${t} is unexpectedly an empty array.`),r.forEach((e,o)=>Ce(e,`element ${o+1} of ${t}`))):b.assert(Number.isInteger(r)&&r>0,()=>`Expected ${t} to be a positive integer, but got ${Yv(r)}.`)}function Yv(r){return r===null?"null":Array.isArray(r)?"["+r.map(t=>Yv(t)).join(",")+"]":typeof r=="string"?`"${r}"`:`${r}`}function Zv(r,t,e){let o=e!=null?e():b.now(),n;return(...i)=>{let a=e!=null?e():b.now();return a-o<t||(o=a,n=r(...i)),n}}function rd(r){return r==="relu"?"relu":r==="linear"?"linear":r==="elu"?"elu":null}var WP=0;function nd(){return WP++}var od={};function Hs(r=""){return r in od||(od[r]=0),od[r]+=1,r+od[r].toString()}var Jv=["channelsFirst","channelsLast"],Qv=["nearest","bilinear"],tI=["valid","same","causal"],eI=["max","avg"],rI=["sum","mul","concat","ave"];var jl=new Map;function le(r){Zo(Jv,"DataFormat",r)}function nI(r){Zo(Qv,"InterpolationFormat",r)}function mr(r){Zo(tI,"PaddingMode",r)}function iy(r){Zo(eI,"PoolMode",r)}var Du=[],oI="/";function ko(r,t){Du.push(r);try{let e=t();return Du.pop(),e}catch(e){throw Du.pop(),e}}function HP(){return Du.length===0?"":Du.join(oI)+oI}function sd(r){if(!sI(r))throw new Error("Not a valid tensor name: '"+r+"'");return HP()+r}function id(r){if(!sI(r))throw new Error("Not a valid tensor name: '"+r+"'");jl.has(r)||jl.set(r,0);let t=jl.get(r);if(jl.set(r,jl.get(r)+1),t>0){let e=`${r}_${t}`;return jl.set(e,1),e}else return r}var KP=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function sI(r){return!!r.match(KP)}function iI(r){return r===parseInt(r.toString(),10)}function ao(r,t,e){t==null&&(t=0),e==null&&(e=r.length);let o=1;for(let n=t;n<e;++n)o*=r[n];return o}function oa(r){if(r.length===0)return Number.NaN;let t=Number.POSITIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o<t&&(t=o)}return t}function To(r){if(r.length===0)return Number.NaN;let t=Number.NEGATIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o>t&&(t=o)}return t}function dr(r,t){if(t<r)throw new O(`end (${t}) < begin (${r}) is forbidden.`);let e=[];for(let o=r;o<t;++o)e.push(o);return e}var ay;function Ee(){return ay==null&&(ay=Im().epsilon()),ay}function hr(){return"channelsLast"}function or(r,t){return Q(r,t)}function Pn(r,t=-1){let e=r.shape.slice();return t<0&&(t=e.length+t+1),e.splice(t,0,1),L(r,e)}function aI(r,t){return P(()=>{if(r.shape.length!==2)throw new O(`repeat() expects a rank-2 tensor, but received a rank-${r.shape.length} tensor.`);let e=Pn(r,1);return ld(e,[1,t,1])})}function lI(r){let t=[ao(r.shape)];return L(r,t)}function cI(r){if(r.rank<=1)throw new O(`batchFlatten requires a minimum rank of 2. Got rank: ${r.rank}.`);let t=[r.shape[0],ao(r.shape,1)];return L(r,t)}function Ln(r,t,e){return P(()=>{switch(r.rank){case 1:return vu(r,t,e);case 2:return Bm(r,[t,0],[e,r.shape[1]]);case 3:return Iu(r,[t,0,0],[e,r.shape[1],r.shape[2]]);case 4:return Pl(r,[t,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3]]);case 5:return Xt(r,[t,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4]]);case 6:return Xt(r,[t,0,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4],r.shape[5]]);default:throw new O(`sliceAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}})}function ly(r,t,e){return P(()=>{switch(r.rank){case 1:return vu(r,t,e);case 2:return Bm(r,[0,t],[r.shape[0],e]);case 3:return Iu(r,[0,0,t],[r.shape[0],r.shape[1],e]);case 4:return Pl(r,[0,0,0,t],[r.shape[0],r.shape[1],r.shape[2],e]);default:throw new O(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function Fu(r,t,e,o){return P(()=>{switch(r.rank){case 1:return vu(r,t,e);case 2:switch(o){case 1:return Ln(r,t,e);case 2:return ly(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}case 3:switch(o){case 1:return Ln(r,t,e);case 2:return Iu(r,[0,t,0],[r.shape[0],e,r.shape[2]]);case 3:return ly(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}case 4:switch(o){case 1:return Ln(r,t,e);case 2:return Pl(r,[0,t,0,0],[r.shape[0],e,r.shape[2],r.shape[3]]);case 3:return Pl(r,[0,0,t,0],[r.shape[0],r.shape[1],e,r.shape[3]]);case 4:return ly(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}default:throw new O(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function Xl(r,t=-1){let e;return t<0&&(e=r[0].rank,e!==0?t=e:t=0),t===r[0].rank&&(t=-1),De(r,t)}function uy(r,t){switch(r.rank){case 1:return fb([r,t]);case 2:return mb([r,t],0);case 3:return db([r,t],0);case 4:return hb([r,t],0);default:throw new O(`concatAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}}function ld(r,t){if(Array.isArray(t)||(t=[t]),r.rank!==t.length)throw new O(`The length of input n (${t.length}) does not match the number of dimensions in input x (${r.rank})`);return lr(r,t)}function Yl(r,t=0,e=1,o,n){return zm(r,t,e,o,n)}function lo(r,t,e,o){if(r.rank<2||t.rank<2)throw new Ct(`dot requires both inputs to be rank >= 2 but got x shape = ${r.shape} and y shape = ${t.shape}`);if(t.rank>=3){let n=r.shape.slice(-1)[0],s=t.shape.slice(-2)[0];if(n!==s)throw new Ct(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${r.shape} and  y shape = ${t.shape}`)}if(r.rank===2&&t.rank===2)return ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?cy(r.rank,o,hr()):null,activation:e});{let n=r.shape.slice(),s=n.pop();r=L(r,[-1,s]);let i=t.shape.slice(),a=i.pop(),l=i.pop(),c=[...i,a],u=Array.from({length:t.rank},(d,h)=>h===0?t.rank-2:h<=t.rank-2?h-1:h);t=L(Ft(t,u),[l,-1]);let p=[...n,...c];return L(ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?cy(r.rank,o,hr()):null,activation:e}),p)}}function cd(r,t,e){return P(()=>(Array.isArray(t)?t=Ne(t,"int32"):t=Q(t,"int32"),gu(r,t,e)))}function na(r){return D(r,r)}function cy(r,t,e){let o=t.shape;if(t.rank!==1&&t.rank!==r)throw new O(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${r}`);if(r===5){if(e==="channelsFirst")return o.length===1?L(t,[1,o[0],1,1,1]):L(t,[1,o[3],o[0],o[1],o[2]]);if(e==="channelsLast")return o.length===1?L(t,[1,1,1,1,o[0]]):L(t,[1].concat(o))}else if(r===4){if(e==="channelsFirst")return o.length===1?L(t,[1,o[0],1,1]):L(t,[1,o[2],o[0],o[1]]);if(e==="channelsLast")return o.length===1?L(t,[1,1,1,o[0]]):L(t,[1].concat(o))}else if(r===3){if(e==="channelsFirst")return o.length===1?L(t,[1,o[0],1]):L(t,[1,o[1],o[0]]);if(e==="channelsLast")return o.length===1?L(t,[1,1,o[0]]):L(t,[1].concat(o))}else if(r<3)return t;throw new O(`Unsupported input rank by biasAdd: ${t.rank}`)}function gr(r,t,e){return P(()=>(e==null&&(e=hr()),le(e),X(r,cy(r.rank,t,e))))}function uI(r,t=1){if(t!==1)throw new Ct(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return qi(r)}function pI(r){return P(()=>at(r,X(Re(r),1)))}function ud(r,t,e,o){return P(()=>Q0(r,t,e,o))}function fI(r){return P(()=>{let t=X(.5,D(.2,r));return er(t,0,1)})}function Ks(r,t,e=!1){return e?r():t()}var mI=["fanIn","fanOut","fanAvg"],dI=["normal","uniform","truncatedNormal"];function qP(r){Zo(mI,"FanMode",r)}function jP(r){Zo(dI,"Distribution",r)}var xr=class extends K.Serializable{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}},_u=class extends xr{apply(t,e){return ae(t,e)}};_u.className="Zeros";K.registerClass(_u);var sa=class extends xr{apply(t,e){return cr(t,e)}};sa.className="Ones";K.registerClass(sa);var Ou=class extends xr{constructor(t){if(super(),typeof t!="object")throw new O(`Expected argument of type ConstantConfig but got ${t}`);if(t.value===void 0)throw new O(`config must have value set but got ${t}`);this.value=t.value}apply(t,e){return P(()=>D(Nt(this.value),cr(t,e)))}getConfig(){return{value:this.value}}};Ou.className="Constant";K.registerClass(Ou);var Mu=class extends xr{constructor(t){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=t.minval||this.DEFAULT_MINVAL,this.maxval=t.maxval||this.DEFAULT_MAXVAL,this.seed=t.seed}apply(t,e){return vo(t,this.minval,this.maxval,e,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}};Mu.className="RandomUniform";K.registerClass(Mu);var Lu=class extends xr{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`randomNormal does not support dType ${e}.`);return Yl(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Lu.className="RandomNormal";K.registerClass(Lu);var Pu=class extends xr{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`truncatedNormal does not support dType ${e}.`);return ku(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Pu.className="TruncatedNormal";K.registerClass(Pu);var zu=class extends xr{constructor(t){super(),this.gain=t.gain!=null?t.gain:1}apply(t,e){return P(()=>{if(t.length!==2||t[0]!==t[1])throw new O("Identity matrix initializer can only be used for 2D square matrices.");return D(this.gain,Al(t[0]))})}getConfig(){return{gain:this.gain}}};zu.className="Identity";K.registerClass(zu);function XP(r,t="channelsLast"){let e,o;if(le(t),r.length===2)e=r[0],o=r[1];else if([3,4,5].indexOf(r.length)!==-1){if(t==="channelsFirst"){let n=ao(r,2);e=r[1]*n,o=r[0]*n}else if(t==="channelsLast"){let n=ao(r,0,r.length-2);e=r[r.length-2]*n,o=r[r.length-1]*n}}else{let n=ao(r);e=Math.sqrt(n),o=Math.sqrt(n)}return[e,o]}var nr=class extends xr{constructor(t){if(super(),t.scale<0)throw new O(`scale must be a positive float. Got: ${t.scale}`);this.scale=t.scale==null?1:t.scale,this.mode=t.mode==null?"fanIn":t.mode,qP(this.mode),this.distribution=t.distribution==null?"normal":t.distribution,jP(this.distribution),this.seed=t.seed}apply(t,e){let o=XP(t),n=o[0],s=o[1],i=this.scale;if(this.mode==="fanIn"?i/=Math.max(1,n):this.mode==="fanOut"?i/=Math.max(1,s):i/=Math.max(1,(n+s)/2),this.distribution==="normal"){let a=Math.sqrt(i);if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`${this.getClassName()} does not support dType ${e}.`);return ku(t,0,a,e,this.seed)}else{let a=Math.sqrt(3*i);return vo(t,-a,a,e,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}};nr.className="VarianceScaling";K.registerClass(nr);var Zl=class extends nr{constructor(t){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return nr.className}};Zl.className="GlorotUniform";K.registerClass(Zl);var Jl=class extends nr{constructor(t){super({scale:1,mode:"fanAvg",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return nr.className}};Jl.className="GlorotNormal";K.registerClass(Jl);var Ql=class extends nr{constructor(t){super({scale:2,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return nr.className}};Ql.className="HeNormal";K.registerClass(Ql);var tc=class extends nr{constructor(t){super({scale:2,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return nr.className}};tc.className="HeUniform";K.registerClass(tc);var ec=class extends nr{constructor(t){super({scale:1,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return nr.className}};ec.className="LeCunNormal";K.registerClass(ec);var rc=class extends nr{constructor(t){super({scale:1,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return nr.className}};rc.className="LeCunUniform";K.registerClass(rc);var Bu=class extends xr{constructor(t){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=t.gain==null?this.DEFAULT_GAIN:t.gain,this.seed=t.seed}apply(t,e){return P(()=>{if(t.length<2)throw new Ct("Shape must be at least 2D.");if(e!=="int32"&&e!=="float32"&&e!==void 0)throw new TypeError(`Unsupported data type ${e}.`);e=e;let o=b.sizeFromShape(t.slice(0,-1)),n=t[t.length-1],s=o*n;s>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${s}) elements: Slowness may result.`);let i=[Math.max(n,o),Math.min(n,o)],a=Yl(i,0,1,e,this.seed),l=Sv.qr(a,!1),c=l[0],p=l[1].flatten().stridedSlice([0],[Math.min(n,o)*Math.min(n,o)],[Math.min(n,o)+1]);return c=D(c,p.sign()),o<n&&(c=c.transpose()),D(Nt(this.gain),c.reshape(t))})}getConfig(){return{gain:this.gain,seed:this.seed}}};Bu.className="Orthogonal";K.registerClass(Bu);var hI={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function gI(r,t={}){return Yo(r,K.SerializationMap.getMap().classNameMap,t,"initializer")}function ne(r){return ql(r)}function Zt(r){if(typeof r=="string"){let t=r in hI?hI[r]:r;if(t==="GlorotNormal")return new Jl;if(t==="GlorotUniform")return new Zl;if(t==="HeNormal")return new Ql;if(t==="HeUniform")return new tc;if(t==="LeCunNormal")return new ec;if(t==="LeCunUniform")return new rc;{let e={};return e.className=t,e.config={},gI(e)}}else return r instanceof xr?r:gI(r)}function pd(r){return Array.isArray(r)&&Array.isArray(r[0])}function oc(r){return r.length===0?[]:Array.isArray(r[0])?r:[r]}function xt(r){let t;if(Array.isArray(r)){if(r.length!==1)throw new O(`Expected Tensor length to be 1; got ${r.length}`);t=r[0]}else t=r;return t}function At(r){if(Array.isArray(r)&&Array.isArray(r[0])){if(r.length===1)return r=r,r[0];throw new O(`Expected exactly 1 Shape; got ${r.length}`)}else return r}function nc(r){let t=0;for(let e of r)e.shape.length===0?t+=1:t+=e.shape.reduce((o,n)=>o*n);return t}var bI="Variable",Vu=class{constructor(t,e="float32",o=bI,n=!0,s=null){this.dtype=e??"float32",this.shape=t.shape,this.id=nd(),o=o??bI,this.originalName=sd(o),this.name=id(this.originalName),this.trainable_=n,this.constraint=s,this.val=Gb(t,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(t){return this.assertNotDisposed(),ZP(this.val,t),this.val.id!==t.id&&(this.val.assign(t),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(t){this.trainable_=t,this.val.trainable=t}};function ZP(r,t){if(r.shape.toString()!==t.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(r.shape)+" vs. "+JSON.stringify(t.shape))}function Gu(r){return r.map(t=>t.read())}function sc(r){r.forEach(t=>{t[0].write(t[1])})}var te=class{constructor(t){this.dtype=t.dtype,this.shape=t.shape,t.shape!=null?this.ndim=t.shape.length:this.ndim=t.ndim,this.maxNDim=t.maxNDim,this.minNDim=t.minNDim,this.axes=t.axes||{}}},sr=class{constructor(t,e,o,n,s,i,a){this.dtype=t,this.shape=e,this.sourceLayer=o,this.inputs=n,this.callArgs=s,this.outputTensorIndex=a,this.id=nd(),i!=null&&(this.originalName=sd(i),this.name=id(this.originalName)),this.rank=e.length}},JP=0,zn=class{constructor(t,e){this.callArgs=e,this.id=JP++,this.outboundLayer=t.outboundLayer,this.inboundLayers=t.inboundLayers,this.nodeIndices=t.nodeIndices,this.tensorIndices=t.tensorIndices,this.inputTensors=t.inputTensors,this.outputTensors=t.outputTensors,this.inputMasks=t.inputMasks,this.outputMasks=t.outputMasks,this.inputShapes=t.inputShapes,this.outputShapes=t.outputShapes;for(let o of t.inboundLayers)o?.outboundNodes.push(this);t.outboundLayer.inboundNodes.push(this)}getConfig(){let t=[];for(let e of this.inboundLayers)e!=null?t.push(e.name):t.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:t,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}},QP=0,vt=class extends K.Serializable{constructor(t={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=QP++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let e=t.name;if(!e){let o=this.getClassName();e=so(o)+"_"+Hs(o)}if(this.name=e,this.trainable_=t.trainable==null?!0:t.trainable,t.inputShape!=null||t.batchInputShape!=null){let o;if(t.batchInputShape!=null)o=t.batchInputShape;else if(t.inputShape!=null){let s=null;t.batchSize!=null&&(s=t.batchSize),o=[s].concat(t.inputShape)}this.batchInputShape=o;let n=t.dtype;n==null&&(n=t.inputDType),n==null&&(n="float32"),this.dtype=n}t.weights!=null?this.initialWeights=t.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(t,e){return t.name+"_ib-"+e.toString()}getNodeAtIndex(t,e){if(this.inboundNodes.length===0)throw new fr(`The layer has never been called and thus has no defined ${e}.`);if(this.inboundNodes.length<=t)throw new O(`Asked to get ${e} at node ${t}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[t]}getInputAt(t){return Pe(this.getNodeAtIndex(t,"input").inputTensors)}getOutputAt(t){return Pe(this.getNodeAtIndex(t,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Br(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Br(`Layer ${this.name} is not connected, no input to return.`);return Pe(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Br(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Br(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return Pe(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(t=>t())}get updates(){return this._updates}get built(){return this._built}set built(t){this._built=t}get trainable(){return this.trainable_}set trainable(t){this._trainableWeights.forEach(e=>e.trainable=t),this.trainable_=t}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(t=>t.trainable):[]}set trainableWeights(t){this._trainableWeights=t}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(t=>!t.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(t){this._nonTrainableWeights=t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(t){let e=Vt(t);if(this.inputSpec==null||this.inputSpec.length===0)return;let o=Vt(this.inputSpec);if(e.length!==o.length)throw new O(`Layer ${this.name} expects ${o.length} inputs, but it received ${e.length} input tensors. Input received: ${t}`);for(let n=0;n<e.length;n++){let s=e[n],i=o[n];if(i==null)continue;let a=s.rank;if(i.ndim!=null&&a!==i.ndim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${a}`);if(i.maxNDim!=null&&a>i.maxNDim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${a}`);if(i.minNDim!=null&&a<i.minNDim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${a}.`);if(i.dtype!=null&&s.dtype!==i.dtype)throw new O(`Input ${n} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${s.dtype}.`);if(i.axes){let l=s.shape;for(let c in i.axes){let u=Number(c),p=i.axes[c],f=u>=0?l[u]:l[l.length+u];if(p!=null&&[p,null].indexOf(f)===-1)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected axis ${u} of input shape to have value ${p} but got shape ${l}.`)}}if(i.shape!=null)for(let l=0;l<i.shape.length;++l){let c=i.shape[l],u=s.shape[l];if(c!=null&&u!=null&&c!==u)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${s.shape}.`)}}}call(t,e){return t}invokeCallHook(t,e){this._callHook!=null&&this._callHook(t,e)}setCallHook(t){this._callHook=t}clearCallHook(){this._callHook=null}apply(t,e){e=e||{},this.assertNotDisposed();let o=Vt(t),n=rz(t),s=oz(t);if(n===s)throw new O("Arguments to apply() must be all SymbolicTensors or all Tensors");return ko(this.name,()=>{if(!this.built){this.assertInputCompatibility(t);let i=[];for(let a of Vt(t))i.push(a.shape);this.build(Pe(i)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&s&&(this._refCount=1)}if(this.assertInputCompatibility(t),s){let i=this.call(t,e);this.supportsMasking&&this.setMaskMetadata(t,i);let a=Vt(i),l=[];for(let c of a)o.indexOf(c)!==-1&&(c=c.clone()),l.push(c);if(i=Pe(l),this.activityRegularizer!=null)throw new Ct("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return i}else{let i=tz(t),a=this.computeOutputShape(i),l,c=ez(t);if(this.warnOnIncompatibleInputShape(Array.isArray(t)?i[0]:i),a!=null&&a.length>0&&Array.isArray(a[0])?l=a.map((u,p)=>new sr(c,u,this,Vt(t),e,this.name,p)):l=new sr(c,a,this,Vt(t),e,this.name),this.addInboundNode(t,l,null,null,i,a,e),this._refCount++,this.activityRegularizer!=null)throw new Ct("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return l}})}warnOnIncompatibleInputShape(t){if(this.batchInputShape!=null)if(t.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(t)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let e=!1;this.batchInputShape.forEach((o,n)=>{o!=null&&t[n]!=null&&t[n]!==o&&(e=!0)}),e&&console.warn(`The shape of the input tensor (${JSON.stringify(t)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Br(`The layer ${this.name} has never been called and thus has no defined output shape.`);let t=[];for(let e of this.inboundNodes){let o=JSON.stringify(e.outputShapes);t.indexOf(o)===-1&&t.push(o)}if(t.length===1){let e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&e.length===1?e[0]:e}else throw new Br(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new fr(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return nc(this.weights)}build(t){this.built=!0}getWeights(t=!1){return Gu(t?this.trainableWeights:this.weights)}setWeights(t){P(()=>{let e=this.weights;if(e.length!==t.length)throw new O(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${t.length}, but the layer was expecting ${e.length} weights. Provided weights: ${t}...`);if(e.length===0)return;let o=[],n=Gu(e);for(let s=0;s<n.length;++s){let i=n[s],a=e[s],l=t[s];if(!b.arraysEqual(i.shape,l.shape))throw new O(`Layer weight shape ${i.shape} not compatible with provided weight shape ${l.shape}`);o.push([a,l])}sc(o)})}addWeight(t,e,o,n,s,i,a,l){if(this._addedWeightNames.indexOf(t)!==-1)throw new O(`Duplicate weight name ${t} for layer ${this.name}`);this._addedWeightNames.push(t),o==null&&(o="float32"),this.fastWeightInitDuringBuild&&(n=l!=null?l():Zt("zeros"));let c=n.apply(e,o),u=new Vu(c,o,t,i,a);return c.dispose(),s!=null&&this.addLoss(()=>s.apply(u.read())),i==null&&(i=!0),i?this._trainableWeights.push(u):this._nonTrainableWeights.push(u),u}setFastWeightInitDuringBuild(t){this.fastWeightInitDuringBuild=t}addLoss(t){t==null||Array.isArray(t)&&t.length===0||(t=Vt(t),this._losses!==void 0&&this._losses!==null&&this.losses.push(...t))}computeOutputShape(t){return t}computeMask(t,e){if(!this.supportsMasking){if(e!=null)if(Array.isArray(e))e.forEach(o=>{if(o!=null)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return e}setMaskMetadata(t,e,o){if(!this.supportsMasking)return;let n=this.computeMask(t,o),s=Vt(e),i=Vt(n);if(s.length!==i.length)throw new Error(`${this.name} outputs ${s.length} tensors but ${s.length} masks for those tensors`);for(let a=0;a<s.length;a++)s[a].kerasMask=i[a]}addInboundNode(t,e,o,n,s,i,a=null){let l=Vt(t);e=Vt(e),o=Vt(o),n=Vt(n),s=oc(s),i=oc(i);let c=[],u=[],p=[];for(let f of l)c.push(f.sourceLayer),u.push(f.nodeIndex),p.push(f.tensorIndex);new zn({outboundLayer:this,inboundLayers:c,nodeIndices:u,tensorIndices:p,inputTensors:l,outputTensors:e,inputMasks:o,outputMasks:n,inputShapes:s,outputShapes:i},a);for(let f=0;f<e.length;f++)e[f].sourceLayer=this,e[f].nodeIndex=this.inboundNodes.length-1,e[f].tensorIndex=f}getConfig(){let t={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(t.batchInputShape=this.batchInputShape),this.dtype!=null&&(t.dtype=this.dtype),t}disposeWeights(){return this.weights.forEach(t=>t.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let t=0;return--this._refCount===0&&(t=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:t}}};function tz(r){r=Vt(r);let t=[];for(let e of r)t.push(e.shape);return Pe(t)}function ez(r){return"float32"}function py(r,t,e){if((t==null||e!=null&&e>0)&&(t=r.sourceLayer,e=r.nodeIndex),t.inboundNodes.length===0)return[r];{let o=t.inboundNodes[e];if(o.inboundLayers.length===0)return o.inputTensors;{let n=[];for(let s=0;s<o.inboundLayers.length;s++){let i=o.inputTensors[s],a=o.inboundLayers[s],l=o.nodeIndices[s],c=py(i,a,l);for(let u of c)n.indexOf(u)===-1&&n.push(u)}return n}}}function rz(r){let t=!0;for(let e of Vt(r))if(!(e instanceof sr)){t=!1;break}return t}function oz(r){let t=!0;for(let e of Vt(r))if(e instanceof sr){t=!1;break}return t}var Jo=class extends vt{constructor(t){if(super({dtype:t.dtype,name:t.name!=null?t.name:Hs("input").toString()}),t.batchSize==null&&(t.batchSize=null),t.sparse==null&&(t.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=t.sparse,t.inputShape!=null&&t.batchInputShape!=null)throw new O("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let e=t.batchInputShape;if(e==null){if(t.inputShape==null)throw new O("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");e=[t.batchSize].concat(t.inputShape)}else if(t.batchSize!=null)throw new O("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");let o=t.dtype||"float32";this.batchInputShape=e,this.dtype=o,this.inputSpec=[{shape:e}];let n=new sr(this.dtype,this.batchInputShape,this,[],{},this.name);n.nodeIndex=0,n.tensorIndex=0,new zn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[n],outputTensors:[n],inputMasks:[null],outputMasks:[null],inputShapes:[e],outputShapes:[e]})}apply(t,e){throw new O(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}};Jo.className="InputLayer";K.registerClass(Jo);function fy(r){if(r.batchShape==null&&r.shape==null)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(r.batchShape!=null&&r.shape!=null)throw new O("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=r.batchShape;r.shape!=null&&t==null&&(t=[null].concat(r.shape));let e=r.dtype;return e==null&&(e="float32"),new Jo({batchInputShape:t,name:r.name,dtype:e,sparse:r.sparse}).inboundNodes[0].outputTensors[0]}function nz(r,t){if(r.dtype==null||r.dtype===t.dtype)return t;try{return Q(t,r.dtype)}catch{throw new O(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${r.name}' (${r.dtype}).`)}}var Qo=class r{constructor(t){if(this.id2Value={},this.id2Mask={},this.name2Id={},t instanceof r)for(let e in t.id2Value)this.id2Value[e]=t.id2Value[e],e in t.id2Mask&&(this.id2Mask[e]=t.id2Mask[e]);else{if(t==null)return;for(let e of t)this.add(e.key,e.value)}}add(t,e,o){if(this.id2Value[t.id]==null)this.id2Value[t.id]=nz(t,e),this.name2Id[t.name]=t.id,o!=null&&(this.id2Mask[t.id]=o);else throw new O(`Duplicate key: name=${t.name}, id=${t.id}`);return this}addFeed(t){this.add(t.key,t.value)}hasKey(t){return this.id2Value[t.id]!=null}names(){return Object.keys(this.name2Id)}getValue(t){if(t instanceof sr){if(this.id2Value[t.id]==null)throw new O(`Nonexistent key: ${t.name}`);return this.id2Value[t.id]}else{let e=this.name2Id[t];if(e==null)throw new O(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Value[e]}}getMask(t){if(t instanceof sr){if(this.id2Value[t.id]==null)throw new O(`Nonexistent key: ${t.name}`);return this.id2Mask[t.id]}else{let e=this.name2Id[t];if(e==null)throw new O(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Mask[e]}}disposeMasks(){this.id2Mask!=null&&Tt(this.id2Mask)}},fd=new Au,md=new Au;function wI(r){fd?.setMaxEntries(r),md?.setMaxEntries(r)}function ia(r,t,e,o){let n=e==null?!1:e.training,s=Array.isArray(r),i=s?r:[r],a=i.map(d=>d.name),l=[],c=t.names();for(let d of a)c.indexOf(d)!==-1?l.push(t.getValue(d)):l.push(null);o!=null&&(o.maxNumTensors=-1/0,o.minNumTensors=1/0);let u=a.join(",")+"|"+t.names().sort().join(","),p=fd.get(u),f;if(p==null){let d=sz(i,t);p=d.sorted,f=d.recipientCounts,fd.put(u,p),md.put(u,f)}f={},n||Object.assign(f,md.get(u));let m=new Qo(t);for(let d=0;d<p.length;++d){if(o!=null){let F=iu().numTensors;F>o.maxNumTensors&&(o.maxNumTensors=F),F<o.minNumTensors&&(o.minNumTensors=F)}let h=p[d],g=h.sourceLayer;if(g instanceof Jo)continue;let x=[],y=[],C=[],w=!1;for(let F of h.inputs){let _=m.getValue(F),z=m.getMask(F);x.push(_),y.push(z),z!=null&&(w=!0),n||(f[F.name]--,f[F.name]===0&&!t.hasKey(F)&&a.indexOf(F.name)===-1&&!_.isDisposed&&F.sourceLayer.stateful!==!0&&C.push(_))}w&&(e=e||{},e.mask=y[0]);let v=Vt(g.apply(x,e)),S=null;g.supportsMasking&&(S=g.computeMask(x,y));let E=az(h),A=Array.isArray(E)?E:[E];for(let F=0;F<A.length;++F){m.hasKey(A[F])||m.add(A[F],v[F],Array.isArray(S)?S[0]:S);let _=a.indexOf(A[F].name);_!==-1&&(l[_]=v[F])}n||Tt(C)}return m.disposeMasks(),s?l:l[0]}function sz(r,t){b.assert(r!=null&&r.length>0,()=>"Expected at least one fetch, got none");let e=[],o={};if(r.length===1){let n=yI(r[0],t);e=n.sorted,o=n.recipientMap}else{let n=new Set;for(let s of r){let{sorted:i,recipientMap:a}=yI(s,t);for(let l of i)n.has(l.name)||(e.push(l),n.add(l.name));for(let l in a)o[l]==null&&(o[l]=new Set),a[l].forEach(c=>o[l].add(c))}}return{sorted:e,recipientCounts:iz(o)}}function iz(r){let t={};for(let e in r)t[e]=r[e].size;return t}function yI(r,t){let e=new Set,o=[],n={};for(let a of t.names())e.add(a);let s=[],i=[];for(s.push(r);s.length>0;){let a=s[s.length-1];if(e.has(a.name)){s.pop();continue}let l=i[i.length-1]===s.length-1;if(a.inputs.length===0||l)s.pop(),o.push(a),e.add(a.name),l&&i.pop();else{i.push(s.length-1);for(let c of a.inputs)n[c.name]==null&&(n[c.name]=new Set),n[c.name].add(a.name),!e.has(c.name)&&s.push(c)}}return{sorted:o,recipientMap:n}}function az(r){let t;if(r.sourceLayer.inboundNodes.length===1)t=r.sourceLayer.output;else{let e=null;for(let o=0;o<r.sourceLayer.inboundNodes.length;++o)for(let n of r.sourceLayer.inboundNodes[o].outputTensors)if(n.id===r.id){e=o;break}t=r.sourceLayer.getOutputAt(e)}return t}var lz=M();lz.registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,wI);var dd={kernelName:"Abs",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,Us(Q(e,"float32"),-1))}}};var CI={kernelName:ui,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=_t(Q(e,"float32")),n=ie(ft(Nt(1),o));return Ht(at(r,n))}}}};var vI={kernelName:pi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=ie(ft(_t(Q(e,"float32")),1));return at(r,o)}}}};var II={kernelName:"Add",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=r,l=Qt(e.shape,n);return l.length>0&&(a=ut(a,l)),L(a,e.shape)},b:()=>{let a=r,l=Qt(o.shape,n);return l.length>0&&(a=ut(a,l)),L(a,o.shape)}}}};var SI={kernelName:$a,saveAllInputs:!0,gradFunc:(r,t)=>{let e={};return t.forEach((o,n)=>{e[n]=()=>r.clone()}),e}};var kI={kernelName:Zn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>It(e)}}};var TI={kernelName:Aa,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>It(e)}}};var NI={kernelName:fi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,ie(ft(Nt(1),_t(Q(e,"float32")))))}}};var EI={kernelName:mi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=ie(X(Nt(1),_t(Q(e,"float32"))));return at(r,o)}}}};var $I={kernelName:gi,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=X(_t(e),_t(o)),l=D(r,at(o,a)),c=Qt(e.shape,n);return c.length>0&&(l=ut(l,c)),L(l,e.shape)},b:()=>{let a=X(_t(e),_t(o)),l=Ht(D(r,at(e,a))),c=Qt(o.shape,n);return c.length>0&&(l=ut(l,c)),L(l,o.shape)}}}};var AI={kernelName:di,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,X(_t(Q(e,"float32")),1))}}};var RI={kernelName:hi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,ft(Nt(1),_t(Q(e,"float32"))))}}};function cz(r,t,e,o,n,s){let i=k(r,"dy","avgPool3dGrad"),a=k(t,"input","avgPool3dGrad"),l=i,c=a,u=!1;a.rank===4&&(u=!0,l=L(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),c=L(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),T(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),T(c.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${c.rank}.`),oe("avgPool3dGrad",n,s);let p={dy:l,input:c},f={filterSize:e,strides:o,pad:n,dimRoundingMode:s},m=N.runKernel(Da,p,f);return u?L(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var DI=$({avgPool3dGrad_:cz});var FI={kernelName:Qn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i,dimRoundingMode:a}=e;return{x:()=>DI(r,o,n,s,i,a)}}};function uz(r,t,e,o,n){let s=k(r,"dy","avgPoolGrad"),i=k(t,"input","avgPoolGrad");T(i.rank===s.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${s.rank})`);let a=i,l=s,c=!1;i.rank===3&&(c=!0,a=L(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=L(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),T(a.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${a.rank}.`);let u={dy:l,input:a},p={filterSize:e,strides:o,pad:n},f=N.runKernel(Ra,u,p);return c?L(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var _I=$({avgPoolGrad_:uz});var OI={kernelName:Jn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i}=e;return{x:()=>_I(r,o,n,s,i)}}};var MI={kernelName:ts,inputsToSave:["a","b"],gradFunc:(r,t,e)=>{let[o,n]=t,{transposeA:s,transposeB:i}=e;return!s&&!i?{a:()=>Jt(r,n,!1,!0),b:()=>Jt(o,r,!0,!1)}:!s&&i?{a:()=>Jt(r,n,!1,!1),b:()=>Jt(r,o,!0,!1)}:s&&!i?{a:()=>Jt(n,r,!1,!0),b:()=>Jt(o,r,!1,!1)}:{a:()=>Jt(n,r,!0,!0),b:()=>Jt(r,o,!0,!0)}}};var LI={kernelName:es,gradFunc:(r,t,e)=>{let{blockShape:o,crops:n}=e;return{x:()=>k0(r,o,n)}}};var PI={kernelName:lC,gradFunc:(r,t,e)=>{let o=e,n=o.inputShape,s=o.shape,i=Array.from(s);for(let l=n.length-1;l>=0;l--)if(n[l]===s[l])i[l]=1;else if(n[l]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${s}].`);let a=[];for(let l=0;l<i.length;l++)i[l]>1&&a.push(l);return{x:()=>ut(r,a,!0)}}};var zI={kernelName:Lo,gradFunc:r=>({x:()=>r.clone()})};var BI={kernelName:xi,gradFunc:r=>({x:()=>It(r)})};var VI={kernelName:an,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{clipValueMin:n,clipValueMax:s}=e;return{x:()=>ye(Jr(Pr(o,n),jo(o,s)),r,It(r))}}};var GI={kernelName:rs,inputsToSave:["x"],gradFunc:dd.gradFunc};var UI={kernelName:os,saveAllInputs:!0,gradFunc:(r,t,e)=>{let o=t.map(l=>l.shape),{axis:n}=e,s=$e(n,t[0].shape)[0],i=o.map(l=>l[s]);return ur(r,i,s).map(l=>()=>l)}};var WI={kernelName:ns,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{dilations:s,strides:i,pad:a,dataFormat:l}=e;return T(Mr(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>Il(o.shape,r,n,i,a,l),filter:()=>zl(o,r,n.shape,i,a,l)}}};var HI={kernelName:ss,inputsToSave:["dy","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{strides:s,pad:i,dataFormat:a,dimRoundingMode:l}=e;return{dy:()=>Yr(r,n,s,i,a,1,l),filter:()=>zl(r,o,n.shape,s,i,a,l)}}};function pz(r,t,e,o,n){let s=r;r.rank===4&&(s=L(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]]));let i=t;i.rank===4&&(i=L(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),T(s.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),T(i.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),T(e.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${e}.`),T(s.shape[4]===e[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${e[3]}.`),T(i.shape[4]===e[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${e[4]}).`);let a={x:s,dy:i},l={strides:o,pad:n,filterShape:e};return N.runKernel(Ma,a,l)}var KI=$({conv3DBackpropFilter_:pz});var qI={kernelName:is,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s}=e;T(Mr(o),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${o}'`);let[i,a]=t;return{x:()=>Dm(i.shape,r,a,n,s),filter:()=>KI(i,r,a.shape,n,s)}}};var jI={kernelName:"Cos",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(Ht(K0(Q(e,"float32"))),r)}}};var XI={kernelName:ln,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(q0(Q(e,"float32")),r)}}};var YI={kernelName:as,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n,exclusive:s,reverse:i}=e;return{x:()=>{let a=Sb([n],o.rank),l=y0(r,n,s,!i);return a!=null&&(l=Ft(l,a)),l}}}};var ZI={kernelName:ls,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s,dimRoundingMode:i}=e,a=o??[1,1];T(Mr(a),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${a}'`);let[l,c]=t;return T(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),T(c.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${c.rank}.`),T(l.shape[3]===c.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${c.shape[2]}.`),T(tr(n,a),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${n} and dilations '${a}'.`),oe("depthwiseConv2d",s,i),{x:()=>Um(l.shape,r,c,n,s,a,i),filter:()=>Gm(l,r,c.shape,n,s,a,i)}}};var JI={kernelName:Ua,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,s={x:o,filter:n,dy:r},i={x:o,filter:n,dy:r};return{x:()=>N.runKernel(Xc,s,e),filter:()=>N.runKernel(Yc,i,e)}}};var QI={kernelName:"Elu",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t,o={dy:r,y:e};return{x:()=>N.runKernel(Ha,o)}}};var tS={kernelName:"Erf",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=D(qe(Ht(_t(e))),2/Math.sqrt(Math.PI));return{x:()=>D(r,o)}}};var eS={kernelName:"Exp",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,e)}}};var rS={kernelName:cs,inputsToSave:["input"],gradFunc:(r,t)=>{let[e]=t;return{input:()=>L(r,e.shape)}}};var oS={kernelName:yi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,qe(e))}}};var nS={kernelName:un,gradFunc:r=>({x:()=>It(r)})};var sS={kernelName:pn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=at(r,Q(o,"float32")),l=Qt(e.shape,n);return l.length>0?L(ut(a,l),e.shape):a},b:()=>{let a=D(r,Q(e,"float32")),l=Qt(o.shape,n);l.length>0&&(a=L(ut(a,l),o.shape));let c=_t(o);return Ht(at(a,Q(c,"float32")))}}}};var iS={kernelName:us,inputsToSave:["x","mean","variance","scale"],gradFunc:(r,t,e)=>{let{varianceEpsilon:o}=e,[n,s,i,a]=t,l=a??Nt(1),c=Qt(s.shape,n.shape),u=[];if(s.rank===1){for(let w=0;w<n.shape.length-1;++w)u.push(n.shape[w]);u.push(1)}let p=ft(n,s),f=D(r,l),m=H0(X(i,Nt(o))),d=D(D(D(m,m),m),Nt(-.5));return{x:()=>s.rank===1?L(D(D(r,lr(L(m,[1,1,1,s.shape[0]]),u)),l),n.shape):L(D(D(r,m),l),n.shape),mean:()=>{let w=D(D(m,Nt(-1)),f);return s.rank===1&&(w=ut(w,c)),L(w,s.shape)},variance:()=>{let w=D(D(d,p),f);return s.rank===1&&(w=ut(w,c)),L(w,s.shape)},scale:()=>{let w=D(p,m),v=D(r,w);return s.rank===1&&(v=ut(v,c)),L(v,s.shape)},offset:()=>{let w=r;return s.rank===1&&(w=ut(w,c)),L(w,s.shape)}}}};var cS={kernelName:ps,inputsToSave:["x","indices"],gradFunc:(r,t,e)=>{let[o,n]=t,{axis:s,batchDims:i}=e,a=$e(s,o.shape)[0],l=(c,u,p)=>()=>{let f=c.shape,m=u.size,d=f.slice(0,a),h=d.length,g=f.slice(s,f.length).slice(1),x=g.length,y=aS(0,h),C=aS(h+1,h+1+x),w=lS([d,[m],g]),v=L(p,w),S=L(u,[m]),E=lS([[h],y,C]),A=Ft(v,E),F=Y0(A,S,c.shape[a]),_=fu(E);return F=Ft(F,_),F};if(i===1){let c=o.shape[0],u=o.split(c,0);return{x:()=>pr(u.map((m,d)=>l(m,n.slice(d,1),r.slice(d,1))())).reshape(o.shape),indices:()=>n}}else return{x:l(o,n,r),indices:()=>n}}};function aS(r,t){let e=[];for(let o=r;o<t;++o)e.push(o);return e}function lS(r){let t=[];for(let e=0;e<r.length;++e)for(let o=0;o<r[e].length;++o)t.push(r[e][o]);return t}var uS={kernelName:fn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>It(e),b:()=>It(o)}}};var pS={kernelName:Po,gradFunc:r=>({x:()=>Q(r,"float32")})};var fS={kernelName:Ci,gradFunc:r=>({x:()=>It(r)})};var mS={kernelName:vi,gradFunc:r=>({x:()=>It(r)})};var dS={kernelName:Ii,gradFunc:r=>({x:()=>It(r)})};var hS={kernelName:fs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{alpha:n}=e,s=ke(o,0);return{x:()=>ye(s,r,D(r,n))}}};var gS={kernelName:mn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,X(e,1))}}};var xS={kernelName:"Log",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,Q(e,"float32"))}}};var bS={kernelName:cC,inputsToSave:[],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e;return{logits:()=>{let i=qe(o);return ft(r,D(ut(r,n,!0),i))}}}};function fz(r,t,e,o=5,n=1,s=1,i=.5){let a={x:r,y:t,dy:e},l={depthRadius:o,bias:n,alpha:s,beta:i};return N.runKernel(Xa,a,l)}var yS=$({localResponseNormalizationBackprop_:fz});var wS={kernelName:"LRN",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{depthRadius:s,bias:i,alpha:a,beta:l}=e;return{x:()=>yS(o,n,r,s,i,a,l)}}};function gd(r,t,e,o){return t.rank<e.rank&&(t=L(t,qo(t.shape,o))),r.rank<e.rank&&(r=L(r,qo(r.shape,o))),{x:()=>D(r,Q(Zr(e,t),r.dtype))}}var my={kernelName:"Max",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{reductionIndices:n}=o,s=t[0],i=t[1],a=$e(n,s.shape),l=gd(r,i,s,a);return{x:()=>l.x()}}};var CS={kernelName:dn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>D(r,Q(Pr(e,o),"float32")),b:()=>D(r,Q(bu(e,o),"float32"))}}};function mz(r,t,e,o,n,s,i){let a=k(r,"dy","maxPool3dGrad"),l=k(t,"input","maxPool3dGrad"),c=k(e,"output","maxPool3dGrad"),u=a,p=l,f=c,m=!1;l.rank===4&&(m=!0,u=L(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]]),p=L(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),f=L(c,[1,c.shape[0],c.shape[1],c.shape[2],c.shape[3]])),T(u.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${u.rank}.`),T(p.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${p.rank}.`),T(f.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${f.rank}.`),oe("maxPool3dGrad",s,i);let d={dy:u,input:p,output:f},h={filterSize:o,strides:n,pad:s,dimRoundingMode:i},g=N.runKernel(Za,d,h);return m?L(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}var vS=$({maxPool3dGrad_:mz});var IS={kernelName:ds,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=e;return{x:()=>vS(r,o,n,s,i,a,l)}}};function dz(r,t,e,o,n,s,i){let a=k(r,"dy","maxPoolGrad"),l=k(t,"input","maxPoolGrad"),c=k(e,"output","maxPoolGrad");T(l.rank===a.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${a.rank})`),T(a.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${a.rank}.`),T(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),oe("maxPoolGrad",s,i);let u={dy:a,input:l,output:c},p={filterSize:o,strides:n,pad:s,dimRoundingMode:i};return N.runKernel(Ya,u,p)}var SS=$({maxPoolGrad_:dz});var kS={kernelName:ms,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a}=e;return{x:()=>SS(r,o,n,s,i,a)}}};var TS={kernelName:hs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=$e(n,o.shape),a=Ib(o.shape,s)[1],l=zt(a);return{x:()=>{let u=o.shape.slice();s.forEach(m=>{u[m]=1});let p=L(r,u);return at(D(p,cr(o.shape,"float32")),l)}}}};var NS={kernelName:"Min",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{axis:n}=o,[s,i]=t,a=$e(n,s.shape),l=gd(r,i,s,a);return{x:()=>l.x()}}};var ES={kernelName:hn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>D(r,Q(jo(e,o),"float32")),b:()=>D(r,Q(ke(e,o),"float32"))}}};var $S={kernelName:Ja,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Xt(r,s,o.shape)}}};var AS={kernelName:"Mod",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=Qt(e.shape,n);return a.length>0?L(ut(r,a),e.shape):r},b:()=>{let a=D(r,Ht(ji(at(e,o)))),l=Qt(o.shape,n);return l.length>0?L(ut(a,l),o.shape):a}}}};var RS={kernelName:gn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=D(r,Q(o,"float32")),l=Qt(e.shape,n);return l.length>0?L(ut(a,l),e.shape):a},b:()=>{let a=D(r,Q(e,"float32")),l=Qt(o.shape,n);return l.length>0?L(ut(a,l),o.shape):a}}}};var DS={kernelName:"Neg",gradFunc:r=>({x:()=>Ht(r)})};var FS={kernelName:xs,inputsToSave:["indices"],gradFunc:(r,t)=>{let e=t[0];return{indices:()=>ae(e.shape,"float32")}}};var _S={kernelName:gs,gradFunc:r=>({x:()=>It(r)})};var OS={kernelName:bs,saveAllInputs:!0,gradFunc:(r,t,e)=>{let{axis:o}=e;return eo(r,o).map(s=>()=>s)}};var dy={kernelName:ys,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Xt(r,s,o.shape)}}};var MS={kernelName:"Pow",inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(r,t)=>{let[e,o,n]=t,s=e,i=o,a=Dt(s.shape,i.shape);return{a:()=>{let u=Q(i,"float32"),p=D(r,D(u,Lr(s,ft(u,Nt(1))))),f=Qt(s.shape,a);return f.length>0&&(p=ut(p,f)),L(p,s.shape)},b:()=>{let u=ke(s,0),p=ye(u,Ar(s),It(s)),f=D(r,D(n,p)),m=Qt(i.shape,a);return m.length>0&&(f=ut(f,m)),L(f,i.shape)}}}};var LS={kernelName:ws,inputsToSave:["x","alpha"],gradFunc:(r,t)=>{let[e,o]=t,n=ke(e,0);return{x:()=>ye(n,r,D(r,o)),alpha:()=>{let s=ye(n,It(r),D(r,e)),i=Qt(o.shape,r.shape);return i.length>0&&(s=ut(s,i)),L(s,o.shape)}}}};function hz(r,t,e){let o=r.shape.slice();o[e]=1;let n=L(t,o),s=wb(r,e,!0,!1),i=wb(r,e,!0,!0),a=D(s,i);return D(n,a)}function gz(r,t,e){let o=r.shape.length,n=o-e.length,s=I.getAxesPermutation(e,o),i=r;s!=null&&(i=Ft(r,s));let a=i.shape.slice(),c=a.splice(o-e.length,e.length).reduce((f,m)=>f*m,1);a.push(c);let u=i.reshape(a),p=hz(u,t,n);if(p=p.reshape(i.shape),s!=null){let f=I.getUndoAxesPermutation(s);p=Ft(p,f)}return p}var PS={kernelName:rl,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=[];return n==null?s=o.shape.map((i,a)=>a):typeof n=="number"?s=[n]:s=n,{x:()=>gz(o,r,s)}}};var zS={kernelName:cn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=at(r,Q(o,"float32")),l=Qt(e.shape,n);return l.length>0?L(ut(a,l),e.shape):a},b:()=>{let a=D(r,Q(e,"float32")),l=Qt(o.shape,n);l.length>0&&(a=L(ut(a,l),o.shape));let c=_t(o);return Ht(at(a,Q(c,"float32")))}}}};var BS={kernelName:$i,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,Ht(_t(e)))}}};var VS={kernelName:bn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=D(jo(e,6),Us(e));return{x:()=>D(r,Q(o,"float32"))}}};var GS={kernelName:xn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,Q(Us(e),"float32"))}}};var US={kernelName:Cs,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>L(r,e.shape)}}};var WS={kernelName:Is,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel(il,n,e)}}};var HS={kernelName:vs,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel(sl,n,e)}}};var KS={kernelName:Ss,gradFunc:(r,t,e)=>{let{dims:o}=e,n=$e(o,r.shape);return{x:()=>Gs(r,n)}}};var qS={kernelName:yn,gradFunc:r=>({x:()=>It(r)})};var jS={kernelName:wn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>Ht(at(r,D(Lr(e,1.5),2)))}}};var XS={kernelName:ks,inputsToSave:["condition"],gradFunc:(r,t)=>{let[e]=t;return{condition:()=>Q(It(e),"float32"),t:()=>D(r,Q(e,r.dtype)),e:()=>D(r,Q(S0(e),r.dtype))}}};var YS={kernelName:Cn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=ke(e,Nt(0)),n=Nt(ty),s=Nt(ey),i=D(r,s),a=D(D(r,n),qe(Q(e,"float32")));return ye(o,i,a)}}}};var ZS={kernelName:In,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,D(e,ft(Nt(1),e)))}}};var JS={kernelName:Ai,gradFunc:r=>({x:()=>It(r)})};var QS={kernelName:"Sin",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(Fm(Q(e,"float32")),r)}}};var tk={kernelName:vn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(b0(Q(e,"float32")),r)}}};var ek={kernelName:Ts,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{begin:n,size:s}=e,i=o.shape,[a,l]=Qb(o,n,s),c=[];for(let u=0;u<r.rank;u++)c.push([a[u],i[u]-a[u]-l[u]]);return{x:()=>wu(r,c)}}};var rk={kernelName:$s,outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{dim:n}=e,s=!0,i=D(r,o);return{logits:()=>ft(i,D(ut(i,[n],s),o))}}};var ok={kernelName:Sn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,Bs(e))}}};var hy={kernelName:Ns,gradFunc:(r,t,e)=>{let{blockShape:o,paddings:n}=e;return{x:()=>h0(r,o,n)}}};var gy={kernelName:Es,gradFunc:(r,t,e)=>{let{axis:o}=e;return{x:()=>De(r,o)}}};var nk={kernelName:kn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,D(ie(Q(e,"float32")),2))}}};var sk={kernelName:al,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(r,D(Q(e,"float32"),2))}}};var ik={kernelName:Ri,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(2);return{a:()=>D(r,D(n,ft(e,o))),b:()=>D(r,D(n,ft(o,e)))}}};var ak={kernelName:Nn,gradFunc:r=>({x:()=>It(r)})};var lk={kernelName:"Sub",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Dt(e.shape,o.shape);return{a:()=>{let a=r,l=Qt(e.shape,n);return l.length>0&&(a=ut(a,l)),L(a,e.shape)},b:()=>{let a=r,l=Qt(o.shape,n);return l.length>0&&(a=ut(a,l)),L(Ht(a),o.shape)}}}};var ck={kernelName:"Sum",inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,n=o.shape.slice(),{axis:s}=e;$e(s,o.shape).forEach(c=>{n[c]=1});let a=L(r,n),l=D(a,cr(o.shape,"float32"));return{x:()=>l}}};var uk={kernelName:"Tan",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>at(r,_t(Fm(e)))}}};var pk={kernelName:Tn,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>D(ft(Nt(1),_t(e)),r)}}};var fk={kernelName:zo,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{reps:n}=e;return{x:()=>{let i=It(o);if(o.rank===1)for(let a=0;a<n[0];++a)i=X(i,Xt(r,[a*o.shape[0]],[o.shape[0]]));else if(o.rank===2)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)i=X(i,Xt(r,[a*o.shape[0],l*o.shape[1]],[o.shape[0],o.shape[1]]));else if(o.rank===3)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)i=X(i,Xt(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2]],[o.shape[0],o.shape[1],o.shape[2]]));else if(o.rank===4)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)for(let u=0;u<n[3];++u)i=X(i,Xt(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2],u*o.shape[3]],[o.shape[0],o.shape[1],o.shape[2],o.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${o.rank} tensors yet.`);return i}}}};var mk={kernelName:Bo,gradFunc:(r,t,e)=>{let o=e,{perm:n}=o,s=fu(n);return{x:()=>Ft(r,s)}}};var dk={kernelName:As,gradFunc:(r,t,e)=>{let o=e,{axis:n}=o;return{value:()=>pr(r,n)}}};var hk={kernelName:Rs,inputsToSave:["segmentIds"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>xz(r,e)}}};function xz(r,t){let e=Qr(t,It(t)),o=gu(r,e),n=Pr(t,Nt(0,"int32")),s=o.rank-n.rank;for(let a=0;a<s;++a)n=Fe(n,a+1);n=Jr(n,cr(o.shape,"bool"));let i=It(o);return ye(n,o,i)}var gk={kernelName:Ds,gradFunc:r=>({x:()=>It(r)})};var bz=[dd,CI,vI,II,SI,kI,TI,NI,EI,$I,AI,RI,FI,OI,MI,LI,PI,zI,BI,VI,GI,UI,HI,WI,qI,jI,XI,YI,ZI,JI,zS,QI,tS,eS,rS,oS,sS,nS,iS,cS,uS,pS,fS,mS,dS,hS,gS,xS,bS,wS,my,my,CS,IS,kS,TS,NS,ES,$S,AS,RS,DS,FS,_S,OS,dy,dy,MS,LS,PS,BS,VS,GS,US,WS,HS,KS,qS,jS,XS,YS,ZS,JS,QS,tk,ek,rk,ok,hy,hy,gy,gy,nk,ik,sk,ak,lk,ck,uk,pk,fk,mk,dk,hk,gk];for(let r of bz)pC(r);function xy(r,t){return P(()=>ie(ut(D(r,r),t,!0)))}var aa=class extends K.Serializable{getConfig(){return{}}},Hu=class extends aa{constructor(t){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return P(()=>{let e=xy(t,this.axis),o=er(e,0,this.maxValue);return D(t,at(o,X(Ee(),e)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}};Hu.className="MaxNorm";K.registerClass(Hu);var Ku=class extends aa{constructor(t){super(),this.defaultAxis=0,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return P(()=>at(t,X(Ee(),xy(t,this.axis))))}getConfig(){return{axis:this.axis}}};Ku.className="UnitNorm";K.registerClass(Ku);var qu=class extends aa{apply(t){return to(t)}};qu.className="NonNeg";K.registerClass(qu);var ju=class extends aa{constructor(t){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=t.minValue!=null?t.minValue:this.defaultMinValue,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.rate=t.rate!=null?t.rate:this.defaultRate,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return P(()=>{let e=xy(t,this.axis),o=X(D(this.rate,er(e,this.minValue,this.maxValue)),D(1-this.rate,e));return D(t,at(o,X(Ee(),e)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}};ju.className="MinMaxNorm";K.registerClass(ju);var xk={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function fe(r){return ql(r)}function bk(r,t={}){return Yo(r,K.SerializationMap.getMap().classNameMap,t,"constraint")}function me(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in xk?xk[r]:r,config:{}};return bk(e)}else return r instanceof aa?r:bk(r)}async function Bn(r){if(r==null)return;let t=[],e=[],o=[];for(let n in r){let s=r[n];if(typeof s!="number"){let i=s;t.push(i.data()),e.push(n),o.push(i)}}if(t.length>0){let n=await Promise.all(t);for(let s=0;s<n.length;++s)r[e[s]]=n[s][0];Tt(o)}}function xd(r){if(r!=null)for(let t in r){let e=r[t];typeof e!="number"&&e.dispose()}}var yk;(function(r){r[r.SILENT=0]="SILENT",r[r.VERBOSE=1]="VERBOSE"})(yk||(yk={}));var Cz=125,qs=class{constructor(){this.validationData=null}setParams(t){this.params=t}async onEpochBegin(t,e){}async onEpochEnd(t,e){}async onBatchBegin(t,e){}async onBatchEnd(t,e){}async onTrainBegin(t){}async onTrainEnd(t){}setModel(t){}},bd=class{constructor(t,e=10){t==null&&(t=[]),this.callbacks=t,this.queueLength=e}append(t){this.callbacks.push(t)}setParams(t){for(let e of this.callbacks)e.setParams(t)}setModel(t){for(let e of this.callbacks)e.setModel(t)}async onEpochBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochBegin(t,e)}async onEpochEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochEnd(t,e)}async onBatchBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchBegin(t,e)}async onBatchEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchEnd(t,e)}async onTrainBegin(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainBegin(t)}async onTrainEnd(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainEnd(t)}},by=class extends qs{constructor(){super()}async onEpochBegin(t){this.seen=0,this.totals={}}async onBatchEnd(t,e){e==null&&(e={});let o=e.size==null?0:e.size;this.seen+=o;for(let n in e){let s=e[n];if(typeof s=="number")this.totals.hasOwnProperty(n)||(this.totals[n]=0),this.totals[n]=this.totals[n]+s*o;else{let i;n in this.totals?i=this.totals[n]:this.totals[n]=0;let a=P(()=>X(this.totals[n],D(s,o)));this.totals[n]=a,i?.dispose()}}}async onEpochEnd(t,e){if(e!=null)for(let o of this.params.metrics)this.totals[o]!=null&&(typeof this.totals[o]=="number"?e[o]=this.totals[o]/this.seen:P(()=>{let n=D(at(1,this.seen),this.totals[o]);e[o]=n,this.totals[o].dispose(),ar(e[o])}))}},yd=class extends qs{async onTrainBegin(t){this.epoch=[],this.history={}}async onEpochEnd(t,e){e==null&&(e={}),this.epoch.push(t);for(let o in e)this.history[o]==null&&(this.history[o]=[]),this.history[o].push(e[o])}async syncData(){let t=[],e=[],o=[];for(let s in this.history){let i=this.history[s];for(let a=0;a<i.length;++a)if(typeof i[a]!="number"){let l=i[a];t.push(l.data()),e.push(s),o.push(a)}}let n=await Promise.all(t);for(let s=0;s<n.length;++s)this.history[e[s]][o[s]].dispose(),this.history[e[s]][o[s]]=n[s][0]}},wd=class extends qs{constructor(t,e){if(super(),this.currentEpoch=0,this.nowFunc=t.nowFunc,this.nextFrameFunc=t.nextFrameFunc||$u,this.yieldEvery=e||"auto",this.yieldEvery==="auto"&&(this.yieldEvery=Cz),this.yieldEvery==="never"&&t.onYield!=null)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");b.isNumber(this.yieldEvery)&&(this.maybeWait=Zv(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=t.onTrainBegin,this.trainEnd=t.onTrainEnd,this.epochBegin=t.onEpochBegin,this.epochEnd=t.onEpochEnd,this.batchBegin=t.onBatchBegin,this.batchEnd=t.onBatchEnd,this.yield=t.onYield}async maybeWait(t,e,o){let n=[];this.yield!=null&&(await Bn(o),n.push(this.yield(t,e,o))),n.push(this.nextFrameFunc()),await Promise.all(n)}async onEpochBegin(t,e){this.currentEpoch=t,this.epochBegin!=null&&(await Bn(e),await this.epochBegin(t,e))}async onEpochEnd(t,e){let o=[];this.epochEnd!=null&&(await Bn(e),o.push(this.epochEnd(t,e))),this.yieldEvery==="epoch"&&o.push(this.nextFrameFunc()),await Promise.all(o)}async onBatchBegin(t,e){this.batchBegin!=null&&(await Bn(e),await this.batchBegin(t,e))}async onBatchEnd(t,e){let o=[];this.batchEnd!=null&&(await Bn(e),o.push(this.batchEnd(t,e))),this.yieldEvery==="batch"?o.push(this.nextFrameFunc()):b.isNumber(this.yieldEvery)&&o.push(this.maybeWait(this.currentEpoch,t,e)),await Promise.all(o)}async onTrainBegin(t){this.trainBegin!=null&&(await Bn(t),await this.trainBegin(t))}async onTrainEnd(t){this.trainEnd!=null&&(await Bn(t),await this.trainEnd(t))}};function Cd(r,t){return r==null&&(r={}),r instanceof qs?[r]:Array.isArray(r)&&r[0]instanceof qs?r:Vt(r).map(o=>new wd(o,t))}var Xu=class r{constructor(){}static registerCallbackConstructor(t,e){b.assert(t>=0&&Number.isInteger(t),()=>`Verbosity level is expected to be an integer >= 0, but got ${t}`),r.checkForDuplicate(e),r.constructors[t]==null&&(r.constructors[t]=[]),r.constructors[t].push(e)}static checkForDuplicate(t){for(let e in r.constructors)r.constructors[+e].forEach(n=>{if(n===t)throw new O("Duplicate callback constructor.")})}static clear(){r.constructors={}}static createCallbacks(t){let e=[];for(let o in r.constructors){let n=+o;t>=n&&e.push(...r.constructors[n])}return e.map(o=>new o)}};Xu.constructors={};function vd(r,t,e,o,n,s,i,a,l){let c=new yd,u=[new by,...Xu.createCallbacks(t)];r!=null&&u.push(...r),u.push(c);let p=new bd(u);return p.setParams({epochs:e,initialEpoch:o,samples:n,steps:s,batchSize:i,verbose:t,doValidation:a,metrics:l}),{callbackList:p,history:c}}function yr(r,t={},e=!1){return Yo(r,K.SerializationMap.getMap().classNameMap,t,"layer",e)}function Yu(r,t){return P(()=>{r.dtype!=="float32"&&(r=Q(r,"float32"));let e=ut(na(r),t,!0),o=Fn(e.shape,Ee()),n=ie(Qr(e,o));return at(r,n)})}function la(r,t){return P(()=>we(na(ft(t,r)),-1))}function Ju(r,t){return P(()=>we(Re(ft(t,r)),-1))}function Qu(r,t){return P(()=>{let e=ft(r,t),o=er(Re(r),Ee(),Number.MAX_VALUE),n=Re(at(e,o));return D(100,we(n,-1))})}function vz(r,t){return P(()=>{let e=er(t,Ee(),Number.MAX_VALUE),o=Ar(X(1,e)),n=er(r,Ee(),Number.MAX_VALUE),s=Ar(X(1,n));return we(na(ft(o,s)),-1)})}function Iz(r,t){return P(()=>{let e=Qr(0,ft(1,D(r,t)));return we(na(e),-1)})}function Sz(r,t){return P(()=>{let e=Qr(0,ft(1,D(r,t)));return we(e,-1)})}function kz(r,t){return P(()=>{let e=ut(D(r,t),-1),o=rr(D(ft(1,r),t),-1);return Qr(0,X(1,ft(o,e)))})}function Tz(r,t){return P(()=>{let e=Math.log(2),o=ft(t,r),n=ft(X(o,Dl(D(-2,o))),e);return we(n,-1)})}function ca(r,t,e=!1){return P(()=>{if(e)t=Su(t);else{let o=ut(t,t.shape.length-1,!0);t=at(t,o)}return t=er(t,Ee(),1-Ee()),Ht(ut(D(Q(r,"float32"),Ar(t)),t.shape.length-1))})}function ic(r,t,e=!1){return P(()=>{let o=Q(ji(lI(r)),"int32");t=er(t,Ee(),1-Ee());let n=t.shape,s=L(Mm(o,n[n.length-1]),n);return ca(s,t,e)})}function Nz(r,t){if(!b.arraysEqual(r.shape,t.shape))throw new O(`logits and labels must have the same shape, but got shapes ${JSON.stringify(r.shape)} and ${JSON.stringify(t.shape)}`);return P(()=>{let e=to(t),o=Ht(Re(t));return X(ft(e,D(t,r)),Tb(qe(o)))})}function ac(r,t){return P(()=>{let e;return e=er(t,Ee(),1-Ee()),e=Ar(at(e,ft(1,e))),we(Nz(r,e),-1)})}function Ez(r,t){return P(()=>{let e=er(r,Ee(),1),o=er(t,Ee(),1);return ut(D(r,Ar(at(e,o))),-1)})}function $z(r,t){return P(()=>{let e=Ar(X(Ee(),t));return we(ft(t,D(r,e)),-1)})}function Id(r,t){return P(()=>{let e=Yu(r,-1),o=Yu(t,-1),n=D(e,o);return Ht(ut(n,-1))})}var Zu={meanSquaredError:la,meanAbsoluteError:Ju,meanAbsolutePercentageError:Qu,meanSquaredLogarithmicError:vz,squaredHinge:Iz,hinge:Sz,categoricalHinge:kz,logcosh:Tz,categoricalCrossentropy:ca,sparseCategoricalCrossentropy:ic,binaryCrossentropy:ac,kullbackLeiblerDivergence:Ez,poisson:$z,cosineProximity:Id};function Sd(r){if(typeof r=="string"){if(r in Zu)return Zu[r];let t=`Unknown loss ${r}`;throw r.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${r}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new O(t)}else return r}function Td(r,t){return P(()=>{let e=D(.5,je(t)),o=or(ke(t,e),r.dtype);return we(Zr(r,o),-1)})}function Nd(r,t){return P(()=>or(Zr(Gi(r,-1),Gi(t,-1)),"float32"))}function Az(r,t){return P(()=>Q(ut(Jr(Zr(r,1),Zr(t,1))),"float32"))}function Rz(r,t){return P(()=>Q(ut(Jr(Zr(r,0),Zr(t,1))),"float32"))}function Ck(r,t){return P(()=>{let e=Az(r,t),o=Rz(r,t),n=X(e,o);return Q(ye(ke(n,0),at(e,n),0),"float32")})}function yy(r,t){return ac(r,t)}function wy(r,t){return r.rank===t.rank&&(r=On(r,[r.rank-1])),t=Gi(t,-1),t.dtype!==r.dtype&&(t=Q(t,r.dtype)),Q(Zr(r,t),"float32")}var Dz=la,Fz=la,_z=Ju,Oz=Ju,Mz=Qu,Lz=Qu,Ed=ca,Pz=Id,Cy=ic,kd={binaryAccuracy:Td,categoricalAccuracy:Nd,precision:Ck,categoricalCrossentropy:Ed,sparseCategoricalCrossentropy:Cy,mse:Dz,MSE:Fz,mae:_z,MAE:Oz,mape:Mz,MAPE:Lz,cosine:Pz};function vk(r){if(typeof r=="string"&&r in kd)return kd[r];if(typeof r!="string"&&r!=null)return r;throw new O(`Unknown metric ${r}`)}function tp(r){if(Vr(r!==null,`Unknown LossOrMetricFn ${r}`),typeof r=="string")return r;{let t;for(let e of Object.keys(Zu))if(Zu[e]===r){t=e;break}if(t!==void 0)return t;for(let e of Object.keys(kd))if(kd[e]===r){t=e;break}return t!==void 0?t:r.name}}function Sk(r){let t={Adagrad:()=>ra.adagrad(.01),Adadelta:()=>ra.adadelta(1,.95,Ee()),Adam:()=>ra.adam(.001,.9,.999,Ee()),Adamax:()=>ra.adamax(.002,.9,.999,Ee(),0),RMSProp:()=>ra.rmsprop(.001,.9,0,Ee()),SGD:()=>ra.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,r in t)return t[r]();throw new O(`Unknown Optimizer ${r}`)}function Iy(r,t,e=!1){if(r==null||typeof r!="object"||Object.getPrototypeOf(r)!==Object.prototype||!vy(r))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(e){let o=JSON.stringify(r);o.length>1048576&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${o.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= 1048576.`)}}function vy(r){if(r===null)return!0;if(typeof r=="object")if(Object.getPrototypeOf(r)===Object.prototype){let t=Object.keys(r);for(let e of t)if(typeof e!="string"||!vy(r[e]))return!1;return!0}else if(Array.isArray(r)){for(let t of r)if(!vy(t))return!1;return!0}else return!1;else{let t=typeof r;return t==="string"||t==="number"||t==="boolean"}}function kk(r,t,e,o=console.log){let n=Vz(r),s=["Layer (type)","Input Shape","Output shape","Param #"];n?(t=t||90,e=e||[.32,.61,.89,1]):(t=t||115,e=e||[.24,.48,.7,.8,1]),e[e.length-1]<=1&&(e=e.map(u=>Math.floor(t*u)));let i;if(!n){s.push("Receives inputs"),i=[];for(let u in r.nodesByDepth)i.push(...r.nodesByDepth[u])}o("_".repeat(t)),$d(s,e,o),o("=".repeat(t));let a=r.layers;for(let u=0;u<a.length;++u)n?Gz(a[u],e,o):Uz(a[u],e,i,o),o((u===a.length-1?"=":"_").repeat(t));r.checkTrainableWeightsConsistency();let l=Bz(r),c=nc(r.nonTrainableWeights);o(`Total params: ${l+c}`),o(`Trainable params: ${l}`),o(`Non-trainable params: ${c}`),o("_".repeat(t))}function Bz(r){let t;return r.collectedTrainableWeights!=null?t=nc(r.collectedTrainableWeights):t=nc(r.trainableWeights),t}function Vz(r){let t=!0,e=[],o=[];for(let n in r.nodesByDepth)e.push(r.nodesByDepth[n]);for(let n of e){if(n.length>1||n.length===1&&n[0].inboundLayers.length>1){t=!1;break}o.push(...n)}if(t)for(let n of r.layers){let s=!1;for(let i of n.inboundNodes)if(o.indexOf(i)!==-1)if(s){t=!1;break}else s=!0;if(!t)break}return t}function $d(r,t,e=console.log){let o="";for(let n=0;n<r.length;++n)n>0&&(o=o.slice(0,o.length-1)+" "),o+=r[n],o=o.slice(0,t[n]),o+=" ".repeat(t[n]-o.length);e(o)}function Gz(r,t,e){let o,n;try{n=r.inboundNodes.map(l=>JSON.stringify(l.inputShapes)).join(",")}catch{n="multiple"}try{o=JSON.stringify(r.outputShape)}catch{o="multiple"}let s=r.name,i=r.getClassName(),a=[`${s} (${i})`,n,o,r.countParams().toString()];$d(a,t,e)}function Uz(r,t,e,o){let n,s;try{s=r.inboundNodes.map(p=>JSON.stringify(p.inputShapes)).join(",")}catch{s="multiple"}try{n=JSON.stringify(r.outputShape)}catch{n="multiple"}let i=[];for(let p of r.inboundNodes)if(!(e!=null&&e.length>0&&e.indexOf(p)===-1))for(let f=0;f<p.inboundLayers.length;++f){let m=p.inboundLayers[f].name,d=p.nodeIndices[f],h=p.tensorIndices[f];i.push(`${m}[${d}][${h}]`)}let a=r.name,l=r.getClassName(),c=i.length===0?"":i[0],u=[`${a} (${l})`,s,n,r.countParams().toString(),c];$d(u,t,o);for(let p=1;p<i.length;++p)$d(["","","","",i[p]],t,o)}function Tk(r,t,e){return(r==="inboundNodes"||r==="outputLayers"||r==="inputLayers")&&t===0&&typeof e=="string"}function lc(r,t){if(r===null)return null;if(typeof r=="string")return Mn(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];Tk(t,n,s)?e.push(s):e.push(lc(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o];if(o==="name"&&typeof n=="string")e[o]=n;else{let s=Mn(o);e[s]=lc(n,s)}}return e}}function Ad(r,t){if(r==null)return null;if(typeof r=="string")return so(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];Tk(t,n,s)?e.push(s):e.push(Ad(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o],s=so(o);(o==="name"||o==="className")&&typeof n=="string"?e[s]=n:e[s]=Ad(n,o)}return e}}var ep="4.22.0";var Wz=r=>{let t=Object.keys(r);if(t.length===0)return!1;let e=t[0].split("/");return!isNaN(parseInt(e[e.length-1],10))},Rd=class r extends vt{constructor(t){if(super({}),this.containerNodes=new Set,this.name=t.name,this.name==null){let y=this.getClassName().toLowerCase();this.name=Hs(y)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(t.inputs)?this.inputs=t.inputs.slice():this.inputs=[t.inputs],Array.isArray(t.outputs)?this.outputs=t.outputs.slice():this.outputs=[t.outputs],io(this.inputs).length!==this.inputs.length)throw new O(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(y=>y.name)}`);io(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(y=>y.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(let y of this.outputs){let C=y.sourceLayer,w=y.nodeIndex,v=y.tensorIndex;this.outputLayers.push(C),this.outputLayersNodeIndices.push(w),this.outputLayersTensorIndices.push(v)}for(let y of this.inputs){let C=y.sourceLayer,w=y.nodeIndex,v=y.tensorIndex;Vr(w===0,"input layer has >1 nodes"),Vr(v===0,"input layer has >1 tensors"),this.inputLayers.push(C),this.inputLayersNodeIndices.push(w),this.inputLayersTensorIndices.push(v)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let y=0;y<this.inputLayers.length;y++){let C=this.inputLayers[y];if(!(C instanceof Jo))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${t.inputs}. Input ${y} (0-based) originates from layer type ${C.getClassName()}.`);this.inputNames.push(C.name),this.feedInputShapes.push(C.batchInputShape),this.feedInputNames.push(C.name)}for(let y of this.outputLayers)this.outputNames.push(y.name);this.internalInputShapes=this.inputs.map(y=>y.shape),this.internalOutputShapes=this.outputs.map(y=>y.shape);let e={},o={},n={},s={},i={},a=[],l=(y,C,w,v,S,E)=>{(v==null||S==null||E==null)&&(v=y.sourceLayer,S=y.nodeIndex,E=y.tensorIndex);let A=v.inboundNodes[S];if(w.indexOf(A)!==-1)throw new fr(`The tensor ${y.name} at layer "${v.name}" is part of a cycle.`);if(C.indexOf(A)!==-1)return;this.containerNodes.add(r.nodeKey(v,S)),v.id in i||(i[v.id]=Object.keys(i).length),w.indexOf(A)===-1&&w.push(A);let F=A.inboundLayers.length;for(let _=0;_<F;_++){let z=A.inputTensors[_],B=A.inboundLayers[_],V=A.nodeIndices[_],W=A.tensorIndices[_];l(z,C,w,B,V,W)}for(C.push(A);w.indexOf(A)>=0;)w.splice(w.indexOf(A),1);a.push(A)},c=[],u=[];for(let y of this.outputs)l(y,c,u);let p=a.slice().reverse();for(let y of p){o[y.id]=y,y.id in e||(e[y.id]=0);let C=e[y.id],w=n[y.outboundLayer.id]==null?0:n[y.outboundLayer.id];C=Math.max(C,w),n[y.outboundLayer.id]=C,s[y.outboundLayer.id]=y.outboundLayer,e[y.id]=C;for(let v=0;v<y.inboundLayers.length;v++){let S=y.inboundLayers[v],E=y.nodeIndices[v],A=S.inboundNodes[E],F=e[A.id]==null?0:e[A.id];e[A.id]=Math.max(C+1,F),o[A.id]=A}}let f={};for(let y in e){let C=e[y];C in f||(f[C]=[]),f[C].push(o[y])}let m={};for(let y in n){let C=n[y];C in m||(m[C]=[]),m[C].push(s[y])}let d=Object.keys(m).map(y=>parseInt(y,10)).sort(Ru);this.layers=[];for(let y of d){let C=m[y];C.sort((w,v)=>{let S=i[w.id],E=i[v.id];return S<E?-1:S>E?1:0});for(let w of C)w instanceof r&&this.internalContainerRefs.push(w),this.layers.push(w)}this.layersByDepth=m,d=Object.keys(f).map(y=>parseInt(y,10)).sort(Ru);let h=this.inputs.slice(),g=[];for(let y of d)for(let C of f[y]){let w=C.outboundLayer;if(w!=null){for(let v of C.inputTensors)if(h.indexOf(v)===-1)throw new fr(`Graph disconnected: cannot obtain value for tensor ${v} at layer "${w.name}". The following previous layers were accessed without issue: ${g}`);for(let v of C.outputTensors)h.push(v);g.push(w.name)}}this.nodesByDepth=f;let x=this.layers.map(y=>y.name);for(let y of x){let C=x.filter(w=>w===y).length;if(C!==1)throw new fr(`The name "${y}" is used ${C} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(x))}this.outboundNodes=[],this.inboundNodes=[],new zn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(y=>null),outputMasks:this.outputs.map(y=>null),inputShapes:this.inputs.map(y=>y.shape),outputShapes:this.outputs.map(y=>y.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();let t={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(let e of this.layers)t.numDisposedVariables+=e.dispose().numDisposedVariables;for(let e of this.internalContainerRefs)t.numDisposedVariables+=e.dispose().numDisposedVariables}return t.refCountAfterDispose=this._refCount,t}get trainable(){return this.trainable_}set trainable(t){this.layers.forEach(e=>{e._trainableWeights.forEach(o=>o.trainable=t)}),this.trainable_=t}get trainableWeights(){if(this._trainableWeights.length>0)throw new O("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let t=[];for(let e of this.layers)t=t.concat(e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.layers)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.layers)e.push(...o.trainableWeights);return e.concat(t)}return t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(t,e=!0){let o={},n=0,s=Wz(t);s&&this.parseWeights(t);for(let a of this.layers)for(let[l,c]of a.weights.entries()){let u=s?`${c.name.split("/").slice(0,-1).join("/")+"/"}${l}`:c.originalName;if(o[u]!=null)throw new O(`Duplicate weight name: ${u}`);o[u]=c,n++}let i=[];for(let a in t){let l=a;if(o[a]==null){let c=a.split("/");l=c.slice(0,-2).concat([c[c.length-1]]).join("/")}if(o[l]!=null)i.push([o[l],t[a]]);else if(e)throw new O(`Provided weight data has no target variable: ${a}`);delete o[l]}if(e){let a=[];for(let l in o)a.push(l);if(a.length>0)throw new O(`${a.length} of ${n} weights are not set: ${a}`)}sc(i)}parseWeights(t){for(let e in Object.keys(t)){let o=e.split("/"),n=["vars","layer_checkpoint_dependencies"],s=o.map(i=>i.startsWith("_")?i.slice(1):i).filter(i=>!n.includes(i)).join("/");s!==e&&(t[s]=t[e],delete t[e])}}updatedConfig(){let t=this.getConfig(),e={};return e.className=this.getClassName(),e.config=t,e.kerasVersion=`tfjs-layers ${ep}`,e.backend="TensorFlow.js",e}toJSON(t,e=!0){let o=Ad(this.updatedConfig());return e?JSON.stringify(o):o}call(t,e){return P(()=>{t=Vt(t);let o=new Qo;for(let n=0;n<this.inputs.length;++n)o.add(this.inputs[n],t[n]);return ia(this.outputs,o,e)})}computeMask(t,e){return P(()=>{t=Vt(t);let o;return e==null?o=no(null,t.length):o=Vt(e),this.runInternalGraph(t,o)[1]})}computeOutputShape(t){let e=oc(t);if(e.length!==this.inputLayers.length)throw new O(`Invalid inputShape argument ${t}: model has ${this.inputLayers.length} tensor inputs.`);let o={};for(let a=0;a<e.length;a++){let l=this.inputLayers[a],c=e[a],u=l.name+"_0_0";o[u]=c}let n=Object.keys(this.nodesByDepth).map(a=>parseInt(a,10)).sort(Ru);if(n.length>1)for(let a of n){let l=this.nodesByDepth[a];for(let c of l){let u=c.outboundLayer;if(this.inputLayers.map(h=>h.id).indexOf(u.id)!==-1)continue;let p=[];for(let h=0;h<c.inboundLayers.length;h++){let g=c.inboundLayers[h],x=c.nodeIndices[h],y=c.tensorIndices[h],C=`${g.name}_${x}_${y}`,w=o[C];p.push(w)}let f=u.computeOutputShape(Pe(p)),m=oc(f),d=u.inboundNodes.indexOf(c);for(let h=0;h<m.length;h++){let g=`${u.name}_${d}_${h}`;o[g]=m[h]}}}let s=[],i=[];for(let a=0;a<this.outputLayers.length;a++){let l=this.outputLayers[a],c=this.outputLayersNodeIndices[a],u=this.outputLayersTensorIndices[a],p=`${l.name}_${c}_${u}`;i.push(p)}for(let a=0;a<i.length;a++){let l=i[a];Vr(l in o),s.push(o[l])}return Pe(s)}runInternalGraph(t,e){e==null&&(e=no(null,t.length));let o={};for(let l=0;l<this.inputs.length;++l){let c=this.inputs[l],u=t[l],p=e[l];o[c.id]=[u,p]}let n=Object.keys(this.nodesByDepth).map(l=>parseInt(l,10)).sort(Ru);for(let l of n){let c=this.nodesByDepth[l];for(let u of c){let p=u.outboundLayer,f=u.inputTensors,m=u.outputTensors,d=new Array;for(let h of f)h.id in o&&d.push(o[h.id]);if(d.length===f.length){let h={},g,x,y,C;if(u.callArgs!=null&&(h=u.callArgs),d.length===1){let[w,v]=d[0];h.mask==null&&(h.mask=v),y=Vt(p.call(w,h)),C=Vt(p.computeMask(w,v)),g=[w],x=[v]}else g=d.map(w=>w[0]),x=d.map(w=>w[1]),h.mask==null&&(h.mask=x),y=Vt(p.call(g,h)),C=Vt(p.computeMask(g,x));if(p.activityRegularizer)throw new Ct("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let w=0;w<m.length;++w){let v=m[w],S=y[w],E=C[w];o[v.id]=[S,E]}}}}let s=[],i=[],a=[];for(let l of this.outputs){Vr(l.id in o,`Could not compute output ${l.name} : ${l.id}`);let[c,u]=o[l.id];a.push(c.shape),s.push(c),i.push(u)}return[s,i,a]}buildNodeConversionMap(t){let e={},o;for(let n of this.layers){o=n instanceof r?1:0;for(let s=0;s<n.inboundNodes.length;s++){let i=r.nodeKey(n,s);this.containerNodes.has(i)&&(e[i]=o,o+=1)}}return e}getLayer(t,e){if(e!=null)return this.findLayer(e);if(t==null)throw new O("Provide either a layer name or layer index");if(typeof t=="number")return this.findLayer(t);for(let o of this.layers)if(o.name===t)return o;throw new O(`No such layer: ${t}`)}findLayer(t){if(this.layers.length<=t)throw new O(`Was asked to retrieve layer at index ${t}, but model only has ${this.layers.length} layer(s).`);return this.layers[t]}calculateLosses(){return P(()=>{let t=[];for(let e of this.layers)for(let o=0;o<e.inboundNodes.length;++o){let n=r.nodeKey(e,o);this.containerNodes.has(n)&&t.push(...e.calculateLosses())}return t})}getConfig(){let t={name:this.name},e=this.buildNodeConversionMap(this.layers),o=[];for(let i of this.layers){let a=i.getClassName(),l=i.getConfig(),c=[];for(let p=0;p<i.inboundNodes.length;p++){let f=i.inboundNodes[p],m=r.nodeKey(i,p),d={};if(this.containerNodes.has(m)){if(f.callArgs)try{JSON.stringify(f.callArgs),d=f.callArgs}catch{console.warn(`Layer ${i.name} was passed non-serializable keyword arguments: ${f.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),d={}}if(f.inboundLayers.length>0){let h=[];for(let g=0;g<f.inboundLayers.length;g++){let x=f.inboundLayers[g],y=f.nodeIndices[g],C=f.tensorIndices[g],w=r.nodeKey(x,y),v=e[w];v==null&&(v=0),h.push([x.name,v,C,d])}c.push(h)}}}let u={};u.name=i.name,u.className=a,u.config=l,u.inboundNodes=c,o.push(u)}t.layers=o;let n=[];for(let i=0;i<this.inputLayers.length;i++){let a=this.inputLayers[i],l=this.inputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.inputLayersTensorIndices[i];n.push([a.name,u,p])}t.inputLayers=n;let s=[];for(let i=0;i<this.outputLayers.length;i++){let a=this.outputLayers[i],l=this.outputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.outputLayersTensorIndices[i];s.push([a.name,u,p])}return t.outputLayers=s,t}static fromConfig(t,e,o={},n=!1){let s={},i={};function a(g,x){g.name in i?i[g.name].push(x):i[g.name]=[x]}function l(g,x){let y=[],C;for(let w of x){let v=w[0],S=w[1],E=w[2];if(C=w[3]==null?{}:w[3],!(v in s)){a(g,x);return}let A=s[v];if(A.inboundNodes.length<=S){a(g,x);return}let F=A.inboundNodes[S];y.push(F.outputTensors[E])}y.length>0&&g.apply(Pe(y),C)}function c(g){let x=g.name,y=yr(g,e.customObjects!=null?e.customObjects:{});y.setFastWeightInitDuringBuild(n),s[x]=y,g.inboundNodes.forEach(w=>{if(!(w instanceof Array))throw new O(`Corrupted configuration, expected array for nodeData: ${w}`);a(y,w)})}let u=e.name,p=e.layers;for(let g of p)c(g);for(;!Xv(i);)for(let g of p){let x=s[g.name];if(x.name in i){let y=i[x.name];delete i[x.name];for(let C of y)l(x,C)}}let f=[],m=[],d=e.inputLayers;for(let g of d){let x=g[0],y=g[1],C=g[2];Vr(x in s);let v=s[x].inboundNodes[y].outputTensors;f.push(v[C])}let h=e.outputLayers;for(let g of h){let x=g[0],y=g[1],C=g[2];Vr(x in s);let v=s[x].inboundNodes[y].outputTensors;m.push(v[C])}return new t({inputs:f,outputs:m,name:u})}get stateful(){if(this._stateful)throw new O("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(let t of this.layers)if(t.stateful)return!0;return!1}resetStates(){P(()=>{this.layers.forEach(t=>{t.stateful&&t.resetStates()})})}};function Hz(r,t,e){let o=t.length;if(r==null||Array.isArray(r)&&r.length===0)return t.map(n=>null);if(o===1)return Array.isArray(r)&&r.length===1?r:typeof r=="object"&&t[0]in r?[r[t[0]]]:[r];if(Array.isArray(r)){if(r.length!==o)throw new Error(`Provided ${e} is an array of ${r.length} element(s), but the model has ${o} outputs. Make sure a set of weights is provided for each model output.`);return r}else if(typeof r=="object"&&Object.keys(r).length>0&&typeof r[Object.keys(r)[0]]=="object"){let n=[];return t.forEach(s=>{s in r?n.push(r[s]):n.push(null)}),n}else throw new Error(`The model has multiple (${o}) outputs, so ${e} must be either an array with ${o} elements or an object with ${t} keys. Provided ${e} not understood: ${JSON.stringify(r)}`)}function Dd(r,t){return Hz(r,t,"classWeight")}async function Fd(r,t,e,o){if(t!=null||o!=null)throw new Error("Support sampleWeight is not implemented yet");if(e!=null){let n=P(()=>{if(r.shape.length===1)return Or(r);if(r.shape.length===2){if(r.shape[1]>1)return Gi(r,1);if(r.shape[1]===1)return L(r,[r.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${r.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}else throw new Error(`Unexpected rank of target (y) tensor (${r.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),s=Array.from(await n.data());Tt(n);let i=[];return s.forEach(a=>{if(e[a]==null)throw new Error(`classWeight must contain all classes in the training data. The class ${a} exists in the data but not in classWeight`);i.push(e[a])}),Ne(i,"float32")}else return null}function Nk(r,t){return D(r,t)}var Kz=32;function Ak(r,t){let e,o,n=t;e=n.xs,o=n.ys,b.assert(e!=null&&o!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);let s=Ek("input",r.inputNames,e),i=Ek("output",r.outputNames,o),a=s[0].shape[0];b.assert(s.length===r.inputs.length,()=>`LayersModel has ${r.inputs.length} inputs, but the dataset provides ${s.length} inputs.  (Expected input keys: ${JSON.stringify(r.inputNames)})`),b.assert(i.length===r.outputs.length,()=>`LayersModel has ${r.outputs.length} outputs, but the dataset provides ${i.length} outputs.  (Expected output keys: ${JSON.stringify(r.outputNames)})`);for(let l=0;l<s.length;l++)b.assert(s[l].shape[0]===a,()=>`Batch size mismatch: input ${r.inputNames[l]} has ${s[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);for(let l=0;l<i.length;l++)b.assert(i[l].shape[0]===a,()=>`Batch size mismatch: output ${r.outputNames[l]} has ${i[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);return{xs:s,ys:i}}function Ek(r,t,e){if(e instanceof re)return[e];if(Array.isArray(e))return b.assert(e.length===t.length,()=>`Received an array of ${e.length} Tensors, but expected ${t.length} to match the ${r} keys ${t}.`),e;{let o=[];for(let n of t){if(e[n]==null)throw new O(`The feature data generated by the dataset lacks the required ${r} key '${n}'.`);o.push(e[n])}return o}}function qz(r){if(r.length===3)throw new Ct("Validation with sample weights is not implemented yet.");return{xs:r[0],ys:r[1]}}async function Rk(r,t,e){let o=e.batchesPerEpoch!=null;if(b.assert(r.optimizer!=null,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),b.assert(e!=null,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),b.assert(e.epochs!=null&&e.epochs>0&&Number.isInteger(e.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${e.epochs}`),b.assert(!o||e.batchesPerEpoch>0&&Number.isInteger(e.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${e.batchesPerEpoch}`),b.assert(e.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),r.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");r.isTraining=!0;try{let n=e.validationData!=null,s,i;if(n)if($k(e.validationData))b.assert(e.validationBatches==null||e.validationBatches>0&&Number.isInteger(e.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${e.validationBatches}`);else{let g=qz(e.validationData);s=g.xs,i=g.ys}let a=r.makeTrainFunction(),l=r.getDedupedMetricsNames(),c;n?c=l.slice().concat(l.map(g=>"val_"+g)):c=l.slice();let u=Cd(e.callbacks,e.yieldEvery),p=e.verbose==null?1:e.verbose,{callbackList:f,history:m}=vd(u,p,e.epochs,null,null,jz(t,e),null,n,c);f.setModel(r),r.history=m,await f.onTrainBegin(),r.stopTraining_=!1;let d=e.initialEpoch==null?0:e.initialEpoch,h=await t.iterator();for(;d<e.epochs;){let g={};await f.onEpochBegin(d);let x=0,y=0;for(o||(h=await t.iterator());!o||x<e.batchesPerEpoch;){let C=await h.next();if(o&&C.done){console.warn(`You provided \`batchesPerEpoch\` as ${e.batchesPerEpoch}, but your dataset iterator ran out of data after ${x} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${e.batchesPerEpoch*e.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(C.value!=null){let{xs:w,ys:v}=Ak(r,C.value),S={};S.batch=y,S.size=w[0].shape[0],await f.onBatchBegin(y,S);let E=[];if(e.classWeight!=null){let _=Dd(e.classWeight,r.outputNames);for(let z=0;z<_.length;++z)E.push(await Fd(v[z],null,_[z]))}let A=w.concat(v).concat(E),F=a(A);Tt(A);for(let _=0;_<l.length;++_){let z=l[_],B=F[_];S[z]=B,ar(B)}await f.onBatchEnd(y,S),xd(S),y++,x++}if(o?x>=e.batchesPerEpoch:C.done){if(n){let w;$k(e.validationData)?w=Vt(await r.evaluateDataset(e.validationData,{batches:e.validationBatches})):w=Vt(r.evaluate(s,i,{batchSize:e.validationBatchSize==null?Kz:e.validationBatchSize,verbose:0}));for(let v=0;v<r.metricsNames.length;++v)g[`val_${r.metricsNames[v]}`]=w[v]}break}if(r.stopTraining_)break}if(await f.onEpochEnd(d,g),d++,r.stopTraining_)break}return await f.onTrainEnd(),await r.history.syncData(),r.history}finally{r.isTraining=!1}}function jz(r,t){let e=null;return t.batchesPerEpoch!=null?e=t.batchesPerEpoch:Number.isFinite(r.size)&&(e=r.size),e}function $k(r){return typeof r.iterator=="function"}function Xz(r){return typeof r.next=="function"}async function Dk(r,t,e){e=e||{};let o=e.batches!=null,n=r.testFunction,s=[];if(e.verbose>0)throw new Ct("Verbose mode is not implemented yet.");b.assert(!o||e.batches>0&&Number.isInteger(e.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(e.batches)}`);let i=Xz(t)?t:await t.iterator(),a=0,l=0;for(;!o||l<e.batches;){let c=await i.next();if(s=P(()=>{if(c.value){let{xs:u,ys:p}=Ak(r,c.value),f=u.concat(p),m=P(()=>n(f));if(Tt(f),l===0)for(let h=0;h<m.length;++h)s.push(Nt(0));let d=f[0].shape[0];for(let h=0;h<m.length;++h){let g=m[h],x=s[h];s[h]=P(()=>X(s[h],D(d,g))),l>0&&Tt(x)}Tt(m),a+=d,++l}return s}),c.done){o&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${e.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let c=0;c<s.length;++c){let u=s[c];s[c]=at(s[c],a),Tt(u)}return Pe(s)}function _d(r){b.assert(r>0&&Number.isInteger(r),()=>`batchSize is required to be a positive integer, but got ${r}`)}function cc(r,t,e){return r==null?[null]:Array.isArray(r)?r.map(o=>Ln(o,t,e-t)):Ln(r,t,e-t)}function Od(r,t){return P(()=>r==null?null:Array.isArray(r)?r.map(e=>Od(e,t)):cd(r,t.dtype==="int32"?t:Q(t,"int32")))}function Md(r,t){let e=[],o=0,n=null;for(;o<r;)n=o+t,n>=r&&(n=r),e.push([o,n]),o=n;return e}function Sy(r){let t=[];r instanceof re&&(r=[r]);for(let e=0;e<r.length;++e){let o=r[e];if(o.rank===1)t.push(Pn(o,1));else{if(o.rank===0)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");t.push(o)}}return t}function co(r,t){if(r==null)return;let e=[];if(t instanceof re)e.push(t.id);else if(Array.isArray(t))t.forEach(n=>e.push(n.id));else if(t!=null)for(let n in t){let s=t[n];e.push(s.id)}let o=[];if(r instanceof re)e.indexOf(r.id)===-1&&o.push(r);else if(Array.isArray(r))r.forEach(n=>{e.indexOf(n.id)===-1&&o.push(n)});else if(r!=null)for(let n in r){let s=r[n];e.indexOf(s.id)===-1&&o.push(s)}o.forEach(n=>{n.isDisposed||n.dispose()})}function Yz(r){return r instanceof re}function ky(r){return Array.isArray(r)}function Fk(r){return!Yz(r)&&!ky(r)}function _k(r,t,e,o=!0,n=""){if(t==null||t.length===0){if(r!=null){let i=!1;if(ky(r)&&r.length>0)i=!0;else if(Fk(r)){for(let a in r)if(r.hasOwnProperty(a)){i=!0;break}}else i=!0;if(i)throw new O(`Error when checking model ${n} expected no data, but got ${r}`)}return[]}if(r==null)return t.map(i=>null);let s;if(Fk(r)){r=r,s=[];for(let i of t){if(r[i]==null)throw new O(`No data provided for "${i}". Need data for each key in: ${t}`);s.push(r[i])}}else if(ky(r)){if(r=r,r.length!==t.length)throw new O(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${r}`);s=r}else{if(r=r,t.length>1)throw new O(`The model ${n} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${r.shape}`);s=[r]}if(s=Sy(s),e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new O(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s). but got array with shape ${a.shape}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u>=0&&c!==u)throw new O(`${n} expected a batch of elements where each example has shape [${e[i].slice(1,e[i].length)}] (i.e.,tensor shape [*,${e[i].slice(1,e[i].length)}]) but the ${n} received an input with ${a.shape[0]} examples, each with shape [${a.shape.slice(1,a.shape.length)}] (tensor shape [${a.shape}])`)}}return s}function Zz(r,t,e){let o=io(r.map(s=>s.shape[0]));o.sort();let n=io(t.map(s=>s.shape[0]));if(n.sort(),o.length>1)throw new O(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(r.map(s=>s.shape))}`);if(n.length>1)throw new O(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(s=>s.shape))}`);if(o.length>0&&n.length>0&&!b.arraysEqual(o,n))throw new O(`Input Tensors should have the same number of samples as target Tensors. Found ${o[0]} input sample(s) and ${n[0]} target sample(s).`)}function Jz(r,t,e){let o=[la,ac,ca];for(let n=0;n<r.length;++n){let s=r[n],i=t[n],a=e[n];if(i!=null){if(i===ca&&s.shape[s.shape.length-1]===1)throw new O(`You are passing a target array of shape ${s.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(o.indexOf(i)!==-1){let l=s.shape.slice(1),c=a.slice(1);for(let u=0;u<l.length;++u){let p=l[u],f=c[u];if(f!=null&&p!==f)throw new O(`A target Tensor with shape ${s.shape} was passed for an output of shape ${a}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}function Ok(r,t,e,o=!0,n=""){let s;if(Array.isArray(r)){if(r.length!==t.length)throw new O(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${r.length} Tensors(s).`);s=r}else{if(t.length>1)throw new O(`The model expects ${t.length} ${n} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(r.shape)}.`);s=[r]}if(e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new O(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s), but got array with shape ${JSON.stringify(a.shape)}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u!==c)throw new O(`Error when checking ${n}: expected ${t[i]} to have shape ${JSON.stringify(e[i])} but got array with shape ${JSON.stringify(a.shape)}.`)}}}function Qz(r,t){if(r==null||Array.isArray(r)&&r.length===0)return t.map(o=>[]);let e;if(typeof r=="string"||typeof r=="function")e=[r];else if(Array.isArray(r)||typeof r=="object")e=r;else throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${r}`);if(Array.isArray(e))return t.map(o=>e);{let o=[];for(let n of t){let s=e.hasOwnProperty(n)?e[n]:[];Array.isArray(s)||(s=[s]),o.push(s)}return o}}var t3="layers-model",uo=class extends Rd{constructor(t){super(t),this.isTraining=!1}summary(t,e,o=console.log){if(!this.built)throw new O("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");kk(this,t,e,o)}compile(t){if(t.loss==null&&(t.loss=[]),this.loss=t.loss,typeof t.optimizer=="string")this.optimizer_=Sk(t.optimizer),this.isOptimizerOwned=!0;else{if(!(t.optimizer instanceof Xe))throw new O("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=t.optimizer,this.isOptimizerOwned=!1}let e=[];if(!Array.isArray(t.loss)&&typeof t.loss!="string"&&typeof t.loss!="function"){t.loss=t.loss;for(let i in t.loss)if(this.outputNames.indexOf(i)===-1)throw new O(`Unknown entry in loss dictionary: "${i}". Only expected the following keys: ${this.outputNames}`);for(let i of this.outputNames)t.loss[i]==null&&console.warn(`Output "${i}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${i} during training`),e.push(Sd(t.loss[i]))}else if(Array.isArray(t.loss)){if(t.loss.length!==this.outputs.length)throw new O(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${t.loss}.`);e=t.loss.map(a=>Sd(a))}else{let i=Sd(t.loss);this.outputs.forEach(a=>{e.push(i)})}this.lossFunctions=e,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let i=0;i<this.outputs.length;++i){let a=this.internalOutputShapes[i],l=this.outputNames[i];this.feedOutputNames.push(l),this.feedOutputShapes.push(a),this.feedLossFns.push(this.lossFunctions[i])}let o=[];this.metrics=t.metrics,this.metricsNames=["loss"],this.metricsTensors=[],ko("loss",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=this.lossFunctions[i];this.outputs.length>1&&(this.metricsTensors.push([a,i]),this.metricsNames.push(this.outputNames[i]+"_loss"))}});let n=Qz(t.metrics,this.outputNames),s=(i,a,l)=>{this.outputNames.length>1&&(a=this.outputNames[i]+"_"+a),this.metricsNames.push(a),this.metricsTensors.push([l,i])};ko("metric",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=n[i];(c=>{let p,f,m;for(let d of c){if(typeof d=="string"&&["accuracy","acc","crossentropy","ce"].indexOf(d)!==-1){let g=this.internalOutputShapes[i];g[g.length-1]===1||this.lossFunctions[i]===ac?["accuracy","acc"].indexOf(d)!==-1?f=Td:["crossentropy","ce"].indexOf(d)!==-1&&(f=yy):this.lossFunctions[i]===ic?["accuracy","acc"].indexOf(d)!==-1?f=wy:["crossentropy","ce"].indexOf(d)!==-1&&(f=Cy):["accuracy","acc"].indexOf(d)!==-1?f=Nd:["crossentropy","ce"].indexOf(d)!==-1&&(f=Ed);let x;["accuracy","acc"].indexOf(d)!==-1?x="acc":["crossentropy","ce"].indexOf(d)!==-1&&(x="ce"),m=f,p=""+x}else m=vk(d),p=""+tp(d);let h;ko(p,()=>{h=m}),s(i,p,h)}})(a)}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(t,e,o={}){let n=o.batchSize==null?32:o.batchSize;_d(n);let i=this.standardizeUserDataXY(t,e,!0,n);try{let a=i[0].concat(i[1]);this.makeTestFunction();let l=this.testFunction,c=this.testLoop(l,a,n,o.verbose,o.steps);return Pe(c)}finally{co(i[0],t),co(i[1],e)}}async evaluateDataset(t,e){return this.makeTestFunction(),Dk(this,t,e)}checkNumSamples(t,e,o,n="steps"){let s;if(o!=null){if(s=null,e!=null)throw new O(`If ${n} is set, batchSize must be null or undefined.Got batchSize = ${e}`)}else if(t!=null)Array.isArray(t)?s=t[0].shape[0]:s=t.shape[0];else throw new O(`Either the input data should have a defined shape, or ${n} shoud be specified.`);return s}execute(t,e){if(Array.isArray(e)&&e.length===0)throw new O("`outputs` is an empty Array, which is not allowed.");let o=Array.isArray(e),n=o?e:[e],s=this.retrieveSymbolicTensors(n),i=new Qo;if(t instanceof re&&(t=[t]),Array.isArray(t)){if(t.length!==this.inputs.length)throw new O(`The number of inputs provided (${t.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let l=0;l<this.inputs.length;++l)i.add(this.inputs[l],t[l])}else for(let l of this.inputs){let c=t[l.name];if(c==null)throw new O(`No value is provided for the model's input ${l.name}`);i.add(l,c)}let a=ia(s,i);return o?a:a[0]}retrieveSymbolicTensors(t){let e=no(null,t.length),o=t.length;for(let n of this.layers){let s=Array.isArray(n.output)?n.output:[n.output],i=s.map(a=>a.name);for(let a=0;a<t.length;++a){let l=i.indexOf(t[a]);if(l!==-1&&(e[a]=s[l],o--),o===0)break}if(o===0)break}if(o>0){let n=[];throw e.forEach((s,i)=>{s==null&&n.push(t[i])}),new O(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(n)}`)}return e}predictLoop(t,e=32,o=!1){return P(()=>{let n=this.checkNumSamples(t);if(o)throw new Ct("Verbose predictLoop() is not implemented yet.");let s=Md(n,e),i=this.outputs.map(a=>[]);for(let a=0;a<s.length;++a)P(()=>{let c=s[a][0],u=s[a][1],p=cc(t,c,u),f=[];if(Array.isArray(p))for(let d=0;d<p.length;++d)f.push({key:this.inputs[d],value:p[d]});else f.push({key:this.inputs[0],value:p});let m=new Qo(f);return ia(this.outputs,m)}).forEach((c,u)=>i[u].push(c));return Pe(i.map(a=>De(a,0)))})}predict(t,e={}){let o=Sy(t);Ok(o,this.inputNames,this.feedInputShapes,!1);try{let n=e.batchSize==null?32:e.batchSize;return _d(n),this.predictLoop(o,n)}finally{co(o,t)}}predictOnBatch(t){Ok(t,this.inputNames,this.feedInputShapes,!0);let e=(Array.isArray(t)?t[0]:t).shape[0];return this.predictLoop(t,e)}standardizeUserDataXY(t,e,o=!0,n){if(this.optimizer_==null)throw new fr("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");let s=[];for(let i=0;i<this.feedOutputShapes.length;++i){let a=this.feedOutputShapes[i];this.feedLossFns[i]===ic?s.push(a.slice(0,a.length-1).concat([1])):s.push(a)}if(t=_k(t,this.feedInputNames,this.feedInputShapes,!1,"input"),e=_k(e,this.feedOutputNames,s,!1,"target"),Zz(t,e,null),Jz(e,this.feedLossFns,this.feedOutputShapes),this.stateful&&n!=null&&n>0&&t[0].shape[0]%n!==0)throw new O(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${n}. Found: ${t[0].shape[0]} sample(s).`);return[t,e]}async standardizeUserData(t,e,o,n,s=!0,i){let[a,l]=this.standardizeUserDataXY(t,e,s,i);if(o!=null)throw new Error("sample weight is not supported yet.");let c=null;if(n!=null){let u=Dd(n,this.outputNames);c=[];for(let p=0;p<u.length;++p)c.push(await Fd(l[p],null,u[p]))}return[a,l,c]}testLoop(t,e,o,n=0,s){return P(()=>{let i=this.checkNumSamples(e,o,s,"steps"),a=[];if(n>0)throw new Ct("Verbose mode is not implemented yet.");if(s!=null)throw new Ct("steps mode in testLoop() is not implemented yet");{let l=Md(i,o),c=Ne(dr(0,i));for(let u=0;u<l.length;++u){let p=l[u][0],f=l[u][1],m=Ln(c,p,f-p),d=Od(e,m),h=t(d);if(u===0)for(let g=0;g<h.length;++g)a.push(Nt(0));for(let g=0;g<h.length;++g){let x=h[g];a[g]=X(a[g],D(f-p,x))}}for(let u=0;u<a.length;++u)a[u]=at(a[u],i)}return a})}getDedupedMetricsNames(){let t=this.metricsNames,e=[];for(let o=0;o<t.length;++o){let n=t[o],s=n;if(sy(t,n)>1){let i=sy(t.slice(0,o),n);s+=`_${i}`}e.push(s)}return e}makeTrainFunction(){return t=>{let e=[],o=t.slice(0,this.inputs.length),n=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),s=t.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),i=[],a=()=>{let p=[];for(let h=0;h<this.inputs.length;++h)p.push({key:this.inputs[h],value:o[h]});let f=new Qo(p),m=ia(this.outputs,f,{training:!0}),d;for(let h=0;h<this.lossFunctions.length;++h){let g=this.lossFunctions[h],x=g(n[h],m[h]);s[h]!=null&&(x=Nk(x,s[h]));let y=we(x);e.push(y),h===0?d=x:d=X(d,x)}for(let h=0;h<this.metricsTensors.length;++h){let g;if(this.outputs.length>1&&h<this.outputs.length)g=e[h];else{let x=this.metricsTensors[h][0],y=this.metricsTensors[h][1];g=we(x(n[y],m[y]))}ar(g),i.push(g)}return d=we(d),this.calculateLosses().forEach(h=>{d=X(d,h)}),d},l=this.collectedTrainableWeights.map(p=>p.read());return[this.optimizer_.minimize(a,!0,l)].concat(i)}}makeTestFunction(){this.testFunction=t=>P(()=>{let e=[],o,n=t.slice(0,this.inputs.length),s=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=[];for(let c=0;c<this.inputs.length;++c)i.push({key:this.inputs[c],value:n[c]});let a=new Qo(i),l=ia(this.outputs,a);for(let c=0;c<this.lossFunctions.length;++c){let u=this.lossFunctions[c],p=we(u(s[c],l[c]));c===0?o=p:o=X(o,p),e.push(o)}for(let c=0;c<this.metricsTensors.length;++c){let u=this.metricsTensors[c][0],p=this.metricsTensors[c][1],f=we(u(s[p],l[p]));e.push(f)}return e})}async fit(t,e,o={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");this.isTraining=!0;let n,s,i,a,l,c,u,p,f;try{let m=o.batchSize==null?32:o.batchSize;_d(m);let h=await this.standardizeUserData(t,e,o.sampleWeight,o.classWeight,!1,m);n=h[0],s=h[1],f=h[2];let g=!1,x;if(o.validationData!=null&&o.validationData.length>0){if(g=!0,o.validationData.length===2)l=o.validationData[0],c=o.validationData[1];else throw o.validationData.length===3?new Ct("validationData including sample weights is not supported yet."):new O(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${o.validationData} is invalid.`);let _=await this.standardizeUserData(l,c,null,null,!0,m);u=_[0],p=_[1],x=u.concat(p)}else if(o.validationSplit!=null&&o.validationSplit>0&&o.validationSplit<1){g=!0;let F=Math.floor(n[0].shape[0]*(1-o.validationSplit)),_=n[0].shape[0];u=cc(n,F,_),i=n,n=cc(n,0,F),p=cc(s,F,_),a=s,s=cc(s,0,F),x=u.concat(p)}else o.validationSteps!=null&&(g=!0);let y=n.concat(s).concat(f);this.checkTrainableWeightsConsistency();let C=this.makeTrainFunction(),w=this.getDedupedMetricsNames(),v,S;g?(this.makeTestFunction(),v=this.testFunction,S=w.slice().concat(w.map(F=>"val_"+F))):(v=null,x=[],S=w.slice());let E=Cd(o.callbacks,o.yieldEvery);return await this.fitLoop(C,y,w,m,o.epochs,o.verbose,E,v,x,o.shuffle,S,o.initialEpoch,null,null)}finally{this.isTraining=!1,co(n,t),co(s,e),co(i,t),co(a,e),co(u,l),co(p,c),f!=null&&Tt(f)}}async fitLoop(t,e,o,n,s,i,a,l,c,u,p,f,m,d){n==null&&(n=32),s==null&&(s=1),u==null&&(u=!0),f==null&&(f=0);let h=!1;if(l!=null&&c!=null&&(h=!0),d!=null&&(h=!0,m==null))throw new O("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");let g=this.checkNumSamples(e,n,m,"steps_per_epoch"),x;g!=null&&(x=dr(0,g)),i==null&&(i=1);let{callbackList:y,history:C}=vd(a,i,s,f,g,m,n,h,p);y.setModel(this),this.history=C,await y.onTrainBegin(),this.stopTraining_=!1;for(let w=f;w<s;++w){await y.onEpochBegin(w);let v={};if(m!=null)throw new Ct("stepsPerEpoch mode is not implemented yet.");{if(u==="batch")throw new Ct("batch shuffling is not implemneted yet");u&&b.shuffle(x);let S=Ne(x),E=Md(g,n);for(let A=0;A<E.length;++A){let F={};if(await y.onBatchBegin(A,F),P(()=>{let _=E[A][0],z=E[A][1],B=Ln(S,_,z-_);F.batch=A,F.size=z-_;let V=Od(e,B),W=t(V);for(let G=0;G<o.length;++G){let q=o[G],Y=W[G];F[q]=Y,ar(Y)}if(A===E.length-1&&h){let G=this.testLoop(l,c,n);for(let q=0;q<o.length;++q){let Y=o[q],H=G[q];ar(H),v["val_"+Y]=H}}}),await y.onBatchEnd(A,F),xd(F),this.stopTraining_)break}S.dispose()}if(await y.onEpochEnd(w,v),this.stopTraining_)break}return await y.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(t,e){return Rk(this,t,e)}async trainOnBatch(t,e){let o=await this.standardizeUserData(t,e),n=o[0],s=o[1],a=this.makeTrainFunction()(n.concat(s)),l=[];for(let c of a){let u=await c.data();l.push(u[0])}return Tt(a),co(o[0],t),co(o[1],e),Pe(l)}getNamedWeights(t){let e=[],o=t!=null&&t.trainableOnly,n=o?this.trainableWeights:this.weights,s=this.getWeights(o);for(let i=0;i<n.length;++i)o&&!n[i].trainable||e.push({name:n[i].originalName,tensor:s[i]});return e}set stopTraining(t){this.stopTraining_=t}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(t){this.optimizer_!==t&&(this.optimizer_=t,this.isOptimizerOwned=!1)}dispose(){let t=super.dispose();if(t.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){let e=iu().numTensors;this.optimizer_.dispose(),t.numDisposedVariables+=e-iu().numTensors}return t}getLossIdentifiers(){let t;if(typeof this.loss=="string")t=so(this.loss);else if(Array.isArray(this.loss)){for(let e of this.loss)if(typeof e!="string")throw new Error("Serialization of non-string loss is not supported.");t=this.loss.map(e=>so(e))}else{let e=Object.keys(this.loss);t={};let o=this.loss;for(let n of e)if(typeof o[n]=="string")t[n]=so(o[n]);else throw new Error("Serialization of non-string loss is not supported.")}return t}getMetricIdentifiers(){if(typeof this.metrics=="string"||typeof this.metrics=="function")return[so(tp(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(t=>so(tp(t)));{let t={};for(let e in this.metrics)t[e]=so(tp(this.metrics[e]));return t}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(t){if(t.weighted_metrics!=null)throw new Error("Loading weight_metrics is not supported yet.");if(t.loss_weights!=null)throw new Error("Loading loss_weights is not supported yet.");if(t.sample_weight_mode!=null)throw new Error("Loading sample_weight_mode is not supported yet.");let e=lc(t.optimizer_config),o=yr(e),n;if(typeof t.loss=="string")n=Mn(t.loss);else if(Array.isArray(t.loss))n=t.loss.map(i=>Mn(i));else if(t.loss!=null){n={};for(let i in t.loss)n[i]=Mn(t.loss[i])}let s;if(Array.isArray(t.metrics))s=t.metrics.map(i=>Mn(i));else if(t.metrics!=null){s={};for(let i in t.metrics)s[i]=Mn(t.metrics[i])}this.compile({loss:n,metrics:s,optimizer:o})}async save(t,e){if(typeof t=="string"){let c=Io.getSaveHandlers(t);if(c.length===0)throw new O(`Cannot find any save handlers for URL '${t}'`);if(c.length>1)throw new O(`Found more than one (${c.length}) save handlers for URL '${t}'`);t=c[0]}if(t.save==null)throw new O("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");let o=await Io.encodeWeights(this.getNamedWeights(e)),a={modelTopology:this.toJSON(null,!1),format:t3,generatedBy:`TensorFlow.js tfjs-layers v${ep}`,convertedBy:null};if((e==null?!1:e.includeOptimizer)&&this.optimizer!=null){a.trainingConfig=this.getTrainingConfig();let c="optimizer",{data:u,specs:p}=await Io.encodeWeights(await this.optimizer.getWeights(),c);o.specs.push(...p),o.data=Io.concatenateArrayBuffers([o.data,u])}return this.userDefinedMetadata!=null&&(Iy(this.userDefinedMetadata,this.name,!0),a.userDefinedMetadata=this.userDefinedMetadata),a.weightData=o.data,a.weightSpecs=o.specs,t.save(a)}setUserDefinedMetadata(t){Iy(t,this.name),this.userDefinedMetadata=t}getUserDefinedMetadata(){return this.userDefinedMetadata}};uo.className="Model";K.registerClass(uo);var Ld=class extends uo{};Ld.className="Functional";K.registerClass(Ld);async function Pd(r,t){if(t==null&&(t={}),typeof r=="string"){let e=Io.getLoadHandlers(r,t);if(e.length===0)e.push(Io.browserHTTPRequest(r,t));else if(e.length>1)throw new O(`Found more than one (${e.length}) load handlers for URL '${r}'`);r=e[0]}return e3(r,void 0,t)}async function e3(r,t,e){if(e==null&&(e={}),r.load==null)throw new O("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let o=await r.load(),n=o.modelTopology;n.model_config!=null&&(n=n.model_config);let s=e.strict==null?!0:e.strict,i=o.weightData!=null&&o.weightSpecs!=null&&s,a=yr(lc(n),t,i),l=o.trainingConfig;if(l!=null&&a.loadTrainingConfig(l),o.userDefinedMetadata!=null&&a.setUserDefinedMetadata(o.userDefinedMetadata),o.weightData!=null){if(o.weightSpecs==null)throw new O("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");let{modelWeights:c,optimizerWeights:u}=r3(o.weightData,o.weightSpecs);a.loadWeights(c,s),a.optimizer!=null&&u.length>0&&await a.optimizer.setWeights(u),Tt(c),Tt(u.map(p=>p.tensor))}return a}function r3(r,t){let e=Io.decodeWeights(r,t),o={},n=[];return t.forEach(s=>{s.group==="optimizer"?n.push({name:s.name,tensor:e[s.name]}):o[s.name]=e[s.name]}),{modelWeights:o,optimizerWeights:n}}var uc=class r extends uo{constructor(t){if(super({inputs:[],outputs:[]}),t=t||{},this.trainable=!0,this.built=!1,this.name=t.name!=null?t.name:Hs("sequential_"),t.layers!=null)for(let e of t.layers)this.add(e)}checkShape(t){if(t.inboundNodes[0].outputTensors[0].shape.some(o=>o<0))throw new O(`Negative dimension size caused by adding layer ${t.name} with input shape [${t.inboundNodes[0].inputTensors[0].shape}]`)}add(t){let e=t instanceof r||t instanceof uo,o;if(e){if(o=t,o.outputs.length!==1)throw new O("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(o.inputs.length!==1)throw new O("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(this.outputs.length===0){if(t.inboundNodes.length===0){if(t.batchInputShape==null)throw new O("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let n=fy({batchShape:t.batchInputShape,dtype:t.dtype,name:t.name+"_input"});t.apply(n)}if(e)this.outputs=o.outputs,this.inputs=o.inputs;else{if(t.inboundNodes.length!==1)throw new O(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${t.name} which has ${t.inboundNodes.length} pre-existing inbound connections.`);if(t.inboundNodes[0].outputTensors.length!==1)throw new O("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[t.inboundNodes[0].outputTensors[0]],this.inputs=py(this.outputs[0])}this.inboundNodes=[],new zn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:no(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(n=>n.shape),outputShapes:this.outputs[0].shape})}else{let n=t.apply(this.outputs[0]);if(Array.isArray(n))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[n],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(t),this.built=!1}pop(){if(this.layers.length===0)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let t=this.layers.length-1;this.layers[t].outboundNodes=[],this.outputs=[this.layers[t].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(t,e){return this.model==null&&this.build(),this.model.call(t,e)}build(t){if(At(t),this.inputs.length===0||this.outputs.length===0)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new uo({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(t,e,o=console.log){this.built||this.build(),super.summary(t,e,o)}setWeights(t){this.model==null&&this.build(),this.model.setWeights(t)}evaluate(t,e,o={}){if(!this.built)throw new fr("The model needs to be compiled before being used.");return this.model.evaluate(t,e,o)}async evaluateDataset(t,e){if(!this.built)throw new fr("The model needs to be compiled before being used.");return this.model.evaluateDataset(t,e)}predict(t,e={}){return this.model==null&&this.build(),this.model.predict(t,e)}predictOnBatch(t){return this.model==null&&this.build(),this.model.predictOnBatch(t)}compile(t){this.build(),this.model.compile(t),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(t){this.model.optimizer=t}async fit(t,e,o={}){if(!this.built)throw new fr("The model needs to be compiled before being used.");return this.model.fit(t,e,o)}async fitDataset(t,e){if(!this.built)throw new fr("The model needs to be compiled before being used.");return this.model.fitDataset(t,e)}async trainOnBatch(t,e){return this.model.trainOnBatch(t,e)}static fromConfig(t,e,o={},n=!1){let s,i={};if(e instanceof Array){if(e[0].className==null||e[0].className==="Merge")throw new O("Legacy serialization format not supported yet.");s=e}else b.assert(e.layers!=null,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),s=e.layers,delete e.layers,i=e;let a=new t(i);if(!(a instanceof r))throw new Ct(`Sequential.fromConfig called on non-Sequential input: ${a}`);for(let l of s){let u=yr(l,void 0,n);n&&u.setFastWeightInitDuringBuild(!0),a.add(u)}return a}set stopTraining(t){if(this.model==null)throw new O("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=t}get stopTraining(){if(this.model==null)throw new O("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){let t=[];for(let e of this.layers){let o={};o.className=e.getClassName(),o.config=e.getConfig(),t.push(o)}return{name:this.name,layers:t}}};uc.className="Sequential";K.registerClass(uc);var Ue=class extends K.Serializable{getConfig(){return{}}},zd=class extends Ue{apply(t,e=1){return uI(t,e)}};zd.className="elu";K.registerClass(zd);var Bd=class extends Ue{apply(t){return Bb(t)}};Bd.className="selu";K.registerClass(Bd);var Vd=class extends Ue{apply(t){return to(t)}};Vd.className="relu";K.registerClass(Vd);var Gd=class extends Ue{apply(t){return P(()=>Vs(6,to(t)))}};Gd.className="relu6";K.registerClass(Gd);var Ud=class extends Ue{apply(t){return t}};Ud.className="linear";K.registerClass(Ud);var Wd=class extends Ue{apply(t){return Bs(t)}};Wd.className="sigmoid";K.registerClass(Wd);var Hd=class extends Ue{apply(t){return fI(t)}};Hd.className="hardSigmoid";K.registerClass(Hd);var Kd=class extends Ue{apply(t){return Dl(t)}};Kd.className="softplus";K.registerClass(Kd);var qd=class extends Ue{apply(t){return pI(t)}};qd.className="softsign";K.registerClass(qd);var jd=class extends Ue{apply(t){return pu(t)}};jd.className="tanh";K.registerClass(jd);var pc=class extends Ue{apply(t,e=-1){return Su(t,e)}};pc.className="softmax";K.registerClass(pc);var Xd=class extends Ue{apply(t,e=-1){return Eb(t,e)}};Xd.className="logSoftmax";K.registerClass(Xd);var Yd=class extends Ue{apply(t){return P(()=>P(()=>{let e=Math.sqrt(2),o=D(.5,X(1,Cb(at(t,e))));return D(t,o)}))}};Yd.className="gelu";K.registerClass(Yd);var Zd=class extends Ue{apply(t){return P(()=>D(.5,D(t,X(1,pu(D(ie(at(2,Math.PI)),X(t,D(.044715,Lr(t,3)))))))))}};Zd.className="gelu_new";K.registerClass(Zd);var Jd=class extends Ue{apply(t){return P(()=>D(t,pu(Dl(t))))}};Jd.className="mish";K.registerClass(Jd);var Qd=class extends Ue{apply(t,e=1){return P(()=>D(Bs(D(t,e)),t))}};Qd.className="swish";K.registerClass(Qd);function No(r){return r.getClassName()}function Ty(r,t={}){return Yo(r,K.SerializationMap.getMap().classNameMap,t,"activation")}function Eo(r){if(r==null){let t={};return t.className="linear",t.config={},Ty(t)}if(typeof r=="string"){let t={};return t.className=r,t.config={},Ty(t)}else return r instanceof Ue?r:Ty(r)}function o3(r){if(r!=null&&typeof r!="object")throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${r}`)}var th=class extends K.Serializable{},rp=class extends th{constructor(t){super(),o3(t),this.l1=t==null||t.l1==null?.01:t.l1,this.l2=t==null||t.l2==null?.01:t.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(t){return P(()=>{let e=ae([1]);return this.hasL1&&(e=X(e,ut(D(this.l1,Re(t))))),this.hasL2&&(e=X(e,ut(D(this.l2,na(t))))),L(e,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(t,e){return new t({l1:e.l1,l2:e.l2})}};rp.className="L1L2";K.registerClass(rp);var Mk={l1l2:"L1L2"};function Kt(r){return ql(r)}function Lk(r,t={}){return Yo(r,K.SerializationMap.getMap().classNameMap,t,"regularizer")}function ee(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in Mk?Mk[r]:r,config:{}};return Lk(e)}else return r instanceof th?r:Lk(r)}var op=class extends vt{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null&&(this.maxValue=t.maxValue)}call(t,e){t=xt(t);let o=to(t);return this.maxValue!=null&&(o=er(o,0,this.maxValue)),o}computeOutputShape(t){return t}getConfig(){let t={maxValue:this.maxValue},e=super.getConfig();return Object.assign(t,e),t}};op.className="ReLU";K.registerClass(op);var np=class extends vt{constructor(t){super(t??{}),this.DEFAULT_ALPHA=.3,t==null&&(t={}),this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=xt(t);return xu(o,this.alpha)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};np.className="LeakyReLU";K.registerClass(np);var sp=class extends vt{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA_INITIALIZER="zeros",t==null&&(t={}),this.supportsMasking=!0,this.alphaInitializer=Zt(t.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=ee(t.alphaRegularizer),this.alphaConstraint=me(t.alphaConstraint),t.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(t.sharedAxes))this.sharedAxes=t.sharedAxes;else if(typeof t.sharedAxes=="number")this.sharedAxes=[t.sharedAxes];else throw new O(`Expected sharedAxes to be a number or an array of numbers, but got ${t.sharedAxes}`)}build(t){t=At(t);let e=t.slice(1);if(this.sharedAxes!=null)for(let n of this.sharedAxes)e[n-1]=1;this.alpha=this.addWeight("alpha",e,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let o={};if(this.sharedAxes!=null)for(let n=1;n<t.length;++n)o[n]=t[n];this.inputSpec=[new te({ndim:t.length,axes:o})],this.built=!0}call(t,e){return t=xt(t),Cu(t,this.alpha.read())}getConfig(){let t={alphaInitializer:ne(this.alphaInitializer),alphaRegularizer:Kt(this.alphaRegularizer),alphaConstraint:fe(this.alphaConstraint),sharedAxes:this.sharedAxes},e=super.getConfig();return Object.assign(t,e),t}};sp.className="PReLU";K.registerClass(sp);var ip=class extends vt{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA=1,t==null&&(t={}),t.alpha!=null&&t.alpha!==this.DEFAULT_ALPHA)throw new Ct(`Non-default alpha value (${t.alpha}) is not supported by the ELU layer yet.`);this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=xt(t);return qi(o)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};ip.className="ELU";K.registerClass(ip);var ap=class extends vt{constructor(t){super(t??{}),this.DEFAULT_THETA=1,t==null&&(t={}),this.theta=t.theta==null?this.DEFAULT_THETA:t.theta}call(t,e){let o=xt(t);return D(o,Q(ke(o,this.theta),"float32"))}computeOutputShape(t){return t}getConfig(){let t={theta:this.theta},e=super.getConfig();return Object.assign(t,e),t}};ap.className="ThresholdedReLU";K.registerClass(ap);var lp=class extends vt{constructor(t){super(t??{}),this.DEFAULT_AXIS=1,t==null&&(t={}),this.softmax=new pc().apply,this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis}call(t,e){return P(()=>{let o=xt(t),n=e.mask;if(n!=null){let s=D(ft(cr(o.shape),Q(n,o.dtype)),Nt(-1e9));o=X(o,s)}return this.axis instanceof Array?this.axis.length>1?qe(ft(o,$b(o,this.axis,!0))):this.softmax(o,this.axis[0]):this.softmax(o,this.axis)})}computeOutputShape(t){return t}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};lp.className="Softmax";K.registerClass(lp);function js(r,t,e){if(typeof r=="number")return no(r,t);if(r.length!==t)throw new O(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${r.length} elements.`);for(let o=0;o<t;++o){let n=r[o];if(!iI(n))throw new O(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(r)} including a non-integer number ${n}`)}return r}function wr(r,t,e,o,n=1){if(r==null)return r;let s=t+(t-1)*(n-1),i;return e==="same"?i=r:i=r-s+1,Math.floor((i+o-1)/o)}function $o(r,t,e,o){if(r==null)return null;if(o==="valid")r=r*t+To([e-t,0]);else if(o==="same")r=r*t;else throw new O(`Unsupport padding mode: ${o}.`);return r}function gp(r,t){return P(()=>(le(t),t==="channelsFirst"?Ft(r,[0,2,3,1]):r))}function Ny(r,t){return P(()=>(le(t),t==="channelsFirst"?Ft(r,[0,2,3,4,1]):r))}function s3(r,t,e,o=1,n="valid",s,i=1){return P(()=>{if(s==null&&(s=hr()),le(s),r.shape.length!==3)throw new O(`The input of a conv1dWithBias operation should be 3, but is ${r.shape.length} instead.`);if(t.shape.length!==3)throw new O(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(e!=null&&e.shape.length!==1)throw new O(`The bias for a conv1dWithBias operation should be 1, but is ${e.shape.length} instead`);if(s==="channelsFirst"&&(r=Ft(r,[0,2,1])),n==="causal")throw new Ct("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let a=gb(r,t,o,n==="same"?"same":"valid","NWC",i);return e!=null&&(a=gr(a,e)),a})}function Pk(r,t,e,o=[1,1],n="valid",s,i,a=null){return P(()=>{if(s==null&&(s=hr()),le(s),r.rank!==3&&r.rank!==4)throw new O(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${r.rank}.`);if(t.rank!==3&&t.rank!==4)throw new O(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${r.rank}.`);let l=gp(r,s);if(n==="causal")throw new Ct("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=ta.conv2d({x:l,filter:t,strides:o,pad:n==="same"?"same":"valid",dilations:i,dataFormat:"NHWC",bias:e,activation:a}),s==="channelsFirst"&&(l=Ft(l,[0,3,1,2])),l})}function i3(r,t,e,o=[1,1,1],n="valid",s,i){return P(()=>{if(s==null&&(s=hr()),le(s),r.rank!==4&&r.rank!==5)throw new O(`conv3dWithBias expects input to be of rank 4 or 5, but received ${r.rank}.`);if(t.rank!==4&&t.rank!==5)throw new O(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${r.rank}.`);let a=Ny(r,s);if(n==="causal")throw new Ct("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return a=bb(a,t,o,n==="same"?"same":"valid","NDHWC",i),e!=null&&(a=gr(a,e)),s==="channelsFirst"&&(a=Ft(a,[0,4,1,2,3])),a})}var cp=class r extends vt{constructor(t,e){if(super(e),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",r.verifyArgs(e),this.rank=t,Ce(this.rank,"rank"),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new Ct(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=js(e.kernelSize,t,"kernelSize"),this.strides=js(e.strides==null?1:e.strides,t,"strides"),this.padding=e.padding==null?"valid":e.padding,mr(this.padding),this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,le(this.dataFormat),this.activation=Eo(e.activation),this.useBias=e.useBias==null?!0:e.useBias,this.biasInitializer=Zt(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=me(e.biasConstraint),this.biasRegularizer=ee(e.biasRegularizer),this.activityRegularizer=ee(e.activityRegularizer),this.dilationRate=js(e.dilationRate==null?1:e.dilationRate,t,"dilationRate"),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new O(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new O(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new O(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(t){if(Vr("kernelSize"in t,"required key 'kernelSize' not in config"),typeof t.kernelSize!="number"&&!ed(t.kernelSize,"number",1,3))throw new O(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(t.kernelSize)}.`)}getConfig(){let t={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:No(this.activation),useBias:this.useBias,biasInitializer:ne(this.biasInitializer),biasRegularizer:Kt(this.biasRegularizer),activityRegularizer:Kt(this.activityRegularizer),biasConstraint:fe(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}},fc=class r extends cp{constructor(t,e){super(t,e),this.kernel=null,r.verifyArgs(e),this.filters=e.filters,Ce(this.filters,"filters"),this.kernelInitializer=Zt(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=me(e.kernelConstraint),this.kernelRegularizer=ee(e.kernelRegularizer)}build(t){t=At(t);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O(`The channel dimension of the input should be defined. Found ${t[e]}`);let o=t[e],n=this.kernelSize.concat([o,this.filters]);this.kernel=this.addWeight("kernel",n,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[e]:o}}],this.built=!0}call(t,e){return P(()=>{t=xt(t);let o,n=this.bias==null?null:this.bias.read(),s=rd(this.activation.getClassName());if(s!=null&&this.rank===2)o=Pk(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate,s);else{if(this.rank===1)o=s3(t,this.kernel.read(),n,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)o=Pk(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)o=i3(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new Ct("convolutions greater than 3D are not implemented yet.");this.activation!=null&&(o=this.activation.apply(o))}return o})}computeOutputShape(t){t=At(t);let e=[],o=this.dataFormat==="channelsLast"?t.slice(1,t.length-1):t.slice(2);for(let s=0;s<o.length;++s){let i=wr(o[s],this.kernelSize[s],this.padding,this.strides[s],typeof this.dilationRate=="number"?this.dilationRate:this.dilationRate[s]);e.push(i)}let n=[t[0]];return this.dataFormat==="channelsLast"?(n=n.concat(e),n.push(this.filters)):(n.push(this.filters),n=n.concat(e)),n}getConfig(){let t={filters:this.filters,kernelInitializer:ne(this.kernelInitializer),kernelRegularizer:Kt(this.kernelRegularizer),kernelConstraint:fe(this.kernelConstraint)},e=super.getConfig();return Object.assign(t,e),t}static verifyArgs(t){if(!("filters"in t)||typeof t.filters!="number"||t.filters<1)throw new O(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(t.filters)}`)}},mc=class r extends fc{constructor(t){super(2,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!ed(t.kernelSize,"number",1,2))throw new O(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(t.kernelSize)}.`)}};mc.className="Conv2D";K.registerClass(mc);var dc=class r extends fc{constructor(t){super(3,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!(Array.isArray(t.kernelSize)&&(t.kernelSize.length===1||t.kernelSize.length===3)))throw new O(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(t.kernelSize)}.`)}};dc.className="Conv3D";K.registerClass(dc);var up=class extends mc{constructor(t){if(super(t),this.inputSpec=[new te({ndim:4})],this.padding!=="same"&&this.padding!=="valid")throw new O(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=At(t),t.length!==4)throw new O("Input should have rank 4; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new te({ndim:4,axes:{[e]:o}})],this.built=!0}call(t,e){return P(()=>{let o=xt(t);if(o.shape.length!==4)throw new O(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a;this.dataFormat==="channelsFirst"?(i=2,a=3):(i=1,a=2);let l=n[i],c=n[a],u=this.kernelSize[0],p=this.kernelSize[1],f=this.strides[0],m=this.strides[1],d=$o(l,f,u,this.padding),h=$o(c,m,p,this.padding),g=[s,d,h,this.filters];this.dataFormat!=="channelsLast"&&(o=Ft(o,[0,2,3,1]));let x=xb(o,this.kernel.read(),g,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(x=Ft(x,[0,3,1,2])),this.bias!=null&&(x=gr(x,this.bias.read(),this.dataFormat)),this.activation!=null&&(x=this.activation.apply(x)),x})}computeOutputShape(t){t=At(t);let e=t.slice(),o,n,s;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3):(o=3,n=1,s=2);let i=this.kernelSize[0],a=this.kernelSize[1],l=this.strides[0],c=this.strides[1];return e[o]=this.filters,e[n]=$o(e[n],l,i,this.padding),e[s]=$o(e[s],c,a,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};up.className="Conv2DTranspose";K.registerClass(up);var pp=class extends dc{constructor(t){if(super(t),this.inputSpec=[new te({ndim:5})],this.padding!=="same"&&this.padding!=="valid")throw new O(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=At(t),t.length!==5)throw new O("Input should have rank 5; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new te({ndim:5,axes:{[e]:o}})],this.built=!0}call(t,e){return P(()=>{let o=xt(t);if(o.shape.length!==5)throw new O(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a,l;this.dataFormat==="channelsFirst"?(l=2,i=3,a=4):(l=1,i=2,a=3);let c=n[l],u=n[i],p=n[a],f=this.kernelSize[0],m=this.kernelSize[1],d=this.kernelSize[2],h=this.strides[0],g=this.strides[1],x=this.strides[2],y=$o(c,h,f,this.padding),C=$o(u,g,m,this.padding),w=$o(p,x,d,this.padding),v=[s,y,C,w,this.filters];this.dataFormat!=="channelsLast"&&(o=Ft(o,[0,2,3,4,1]));let S=yb(o,this.kernel.read(),v,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(S=Ft(S,[0,4,1,2,3])),this.bias!==null&&(S=gr(S,this.bias.read(),this.dataFormat)),this.activation!==null&&(S=this.activation.apply(S)),S})}computeOutputShape(t){t=At(t);let e=t.slice(),o,n,s,i;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3,i=4):(o=4,n=1,s=2,i=3);let a=this.kernelSize[0],l=this.kernelSize[1],c=this.kernelSize[2],u=this.strides[0],p=this.strides[1],f=this.strides[2];return e[o]=this.filters,e[n]=$o(e[n],u,a,this.padding),e[s]=$o(e[s],p,l,this.padding),e[i]=$o(e[i],f,c,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};pp.className="Conv3DTranspose";K.registerClass(pp);var eh=class extends fc{constructor(t,e){if(super(t,e),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,e.filters==null)throw new O("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(e.kernelInitializer!=null||e.kernelRegularizer!=null||e.kernelConstraint!=null)throw new O("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(e.padding!=null&&e.padding!=="same"&&e.padding!=="valid")throw new O(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(e.padding)}`);this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=Zt(e.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=ee(e.depthwiseRegularizer),this.depthwiseConstraint=me(e.depthwiseConstraint),this.pointwiseInitializer=Zt(e.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=ee(e.pointwiseRegularizer),this.pointwiseConstraint=me(e.pointwiseConstraint)}build(t){if(t=At(t),t.length<this.rank+2)throw new O(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(t)}`);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null||t[e]<0)throw new O(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(t[e])}`);let o=t[e],n=this.kernelSize.concat([o,this.depthMultiplier]),s=[];for(let a=0;a<this.rank;++a)s.push(1);s.push(o*this.depthMultiplier,this.filters);let i=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",n,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,i,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",s,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,i,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,i,this.biasConstraint):this.bias=null,this.inputSpec=[new te({ndim:this.rank+2,axes:{[e]:o}})],this.built=!0}call(t,e){return P(()=>{t=xt(t);let o;if(this.rank===1)throw new Ct("1D separable convolution is not implemented yet.");return this.rank===2&&(this.dataFormat==="channelsFirst"&&(t=Ft(t,[0,2,3,1])),o=Vb(t,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(o=gr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),this.dataFormat==="channelsFirst"&&(o=Ft(o,[0,3,1,2])),o})}getConfig(){let t=super.getConfig();return delete t.rank,delete t.kernelInitializer,delete t.kernelRegularizer,delete t.kernelConstraint,t.depthwiseInitializer=ne(this.depthwiseInitializer),t.pointwiseInitializer=ne(this.pointwiseInitializer),t.depthwiseRegularizer=Kt(this.depthwiseRegularizer),t.pointwiseRegularizer=Kt(this.pointwiseRegularizer),t.depthwiseConstraint=fe(this.depthwiseConstraint),t.pointwiseConstraint=fe(this.pointwiseConstraint),t}};eh.className="SeparableConv";var fp=class extends eh{constructor(t){super(2,t)}};fp.className="SeparableConv2D";K.registerClass(fp);var mp=class r extends fc{constructor(t){super(1,t),r.verifyArgs(t),this.inputSpec=[{ndim:3}]}getConfig(){let t=super.getConfig();return delete t.rank,delete t.dataFormat,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!ed(t.kernelSize,"number",1,1))throw new O(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(t.kernelSize)}.`)}};mp.className="Conv1D";K.registerClass(mp);var dp=class extends vt{constructor(t){super(t),typeof t.cropping=="number"?this.cropping=[[t.cropping,t.cropping],[t.cropping,t.cropping]]:typeof t.cropping[0]=="number"?this.cropping=[[t.cropping[0],t.cropping[0]],[t.cropping[1],t.cropping[1]]]:this.cropping=t.cropping,this.dataFormat=t.dataFormat===void 0?"channelsLast":t.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(t){return this.dataFormat==="channelsFirst"?[t[0],t[1],t[2]-this.cropping[0][0]-this.cropping[0][1],t[3]-this.cropping[1][0]-this.cropping[1][1]]:[t[0],t[1]-this.cropping[0][0]-this.cropping[0][1],t[2]-this.cropping[1][0]-this.cropping[1][1],t[3]]}call(t,e){return P(()=>{if(t=xt(t),this.dataFormat==="channelsLast"){let o=Fu(t,this.cropping[0][0],t.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return Fu(o,this.cropping[1][0],t.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}else{let o=Fu(t,this.cropping[0][0],t.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return Fu(o,this.cropping[1][0],t.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){let t={cropping:this.cropping,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};dp.className="Cropping2D";K.registerClass(dp);var hp=class extends vt{constructor(t){super(t),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=t.size==null?this.DEFAULT_SIZE:t.size,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,le(this.dataFormat),this.interpolation=t.interpolation==null?"nearest":t.interpolation,nI(this.interpolation)}computeOutputShape(t){if(this.dataFormat==="channelsFirst"){let e=t[2]==null?null:this.size[0]*t[2],o=t[3]==null?null:this.size[1]*t[3];return[t[0],t[1],e,o]}else{let e=t[1]==null?null:this.size[0]*t[1],o=t[2]==null?null:this.size[1]*t[2];return[t[0],e,o,t[3]]}}call(t,e){return P(()=>{let o=xt(t),n=o.shape;if(this.dataFormat==="channelsFirst"){o=Ft(o,[0,2,3,1]);let s=this.size[0]*n[2],i=this.size[1]*n[3],a=this.interpolation==="nearest"?zr.resizeNearestNeighbor(o,[s,i]):zr.resizeBilinear(o,[s,i]);return Ft(a,[0,3,1,2])}else{let s=this.size[0]*n[1],i=this.size[1]*n[2];return this.interpolation==="nearest"?zr.resizeNearestNeighbor(o,[s,i]):zr.resizeBilinear(o,[s,i])}})}getConfig(){let t={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}};hp.className="UpSampling2D";K.registerClass(hp);function a3(r,t,e=[1,1],o="valid",n,s){return P(()=>{n==null&&(n=hr()),le(n);let i=gp(r,n);if(r.rank!==4)throw new O(`Input for depthwiseConv2d is required to be 4-D, but is instead ${r.rank}-D`);if(t.rank!==4)throw new O(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return i=Hi(i,t,e,o==="same"?"same":"valid","NHWC",s),n==="channelsFirst"&&(i=Ft(i,[0,3,1,2])),i})}var xp=class extends cp{constructor(t){super(2,t),this.depthwiseKernel=null,this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=Zt(t.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=me(t.depthwiseConstraint),this.depthwiseRegularizer=ee(t.depthwiseRegularizer)}build(t){if(t=At(t),t.length<4)throw new O(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(t)}.`);let e=this.dataFormat==="channelsFirst"?1:3;if(t[e]==null||t[e]<0)throw new O(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${t[e]}).`);let o=t[e],n=[this.kernelSize[0],this.kernelSize[1],o,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",n,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[o*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return P(()=>{t=xt(t);let o=a3(t,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(o=gr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),o})}computeOutputShape(t){t=At(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[1]*this.depthMultiplier:t[3]*this.depthMultiplier,s=wr(e,this.kernelSize[0],this.padding,this.strides[0]),i=wr(o,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat==="channelsFirst"?[t[0],n,s,i]:[t[0],s,i,n]}getConfig(){let t=super.getConfig();return t.depthMultiplier=this.depthMultiplier,t.depthwiseInitializer=ne(this.depthwiseInitializer),t.depthwiseRegularizer=Kt(this.depthwiseRegularizer),t.depthwiseConstraint=fe(this.depthwiseRegularizer),t}};xp.className="DepthwiseConv2D";K.registerClass(xp);function Ey(r,t,e,o){if(Array.isArray(r)){if(t!=null||e!=null)throw new O("When inputs is an array, neither initialState or constants should be provided");o!=null&&(e=r.slice(r.length-o,r.length),r=r.slice(0,r.length-o)),r.length>1&&(t=r.slice(1,r.length)),r=r[0]}function n(s){return s==null||Array.isArray(s)?s:[s]}return t=n(t),e=n(e),{inputs:r,initialState:t,constants:e}}function $y(r,t,e,o=!1,n,s,i=!1,a=!1){return P(()=>{let l=t.shape.length;if(l<3)throw new O(`Input should be at least 3D, but is ${l}D.`);let c=[1,0].concat(dr(2,l));if(t=Ft(t,c),s!=null)throw new Ct("The rnn() functoin of the deeplearn.js backend does not support constants yet.");i&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),n!=null&&(n=Q(Q(n,"bool"),"float32"),n.rank===l-1&&(n=Fe(n,-1)),n=Ft(n,c)),o&&(t=Gs(t,0),n!=null&&(n=Gs(n,0)));let u=[],p,f=e,m=t.shape[0],d=eo(t),h;n!=null&&(h=eo(n));for(let x=0;x<m;++x){let y=d[x],C=P(()=>r(y,f));if(n==null)p=C[0],f=C[1];else{let w=P(()=>{let v=h[x],S=ft(je(v),v),E=X(D(C[0],v),D(f[0],S)),A=f.map((F,_)=>X(D(C[1][_],v),D(F,S)));return{output:E,newStates:A}});p=w.output,f=w.newStates}a&&u.push(p)}let g;return a&&(g=pr(u,1)),[p,g,f]})}var Ao=class r extends vt{constructor(t){super(t);let e;if(t.cell==null)throw new O("cell property is missing for the constructor of RNN.");if(Array.isArray(t.cell)?e=new xc({cells:t.cell}):e=t.cell,e.stateSize==null)throw new O("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=e,this.returnSequences=t.returnSequences==null?!1:t.returnSequences,this.returnState=t.returnState==null?!1:t.returnState,this.goBackwards=t.goBackwards==null?!1:t.goBackwards,this._stateful=t.stateful==null?!1:t.stateful,this.unroll=t.unroll==null?!1:t.unroll,this.supportsMasking=!0,this.inputSpec=[new te({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;return dr(0,t).map(e=>null)}else return this.states_}setStates(t){this.states_=t}computeOutputShape(t){pd(t)&&(t=t[0]),t=t;let e=this.cell.stateSize;Array.isArray(e)||(e=[e]);let o=e[0],n;if(this.returnSequences?n=[t[0],t[1],o]:n=[t[0],o],this.returnState){let s=[];for(let i of e)s.push([t[0],i]);return[n].concat(s)}else return n}computeMask(t,e){return P(()=>{Array.isArray(e)&&(e=e[0]);let o=this.returnSequences?e:null;if(this.returnState){let n=this.states.map(s=>null);return[o].concat(n)}else return o})}get states(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,e=[];for(let o=0;o<t;++o)e.push(null);return e}else return this.states_}set states(t){this.states_=t}build(t){if(this.numConstants!=null)throw new Ct("Constants support is not implemented in RNN yet.");pd(t)&&(t=t[0]),t=t;let o=this.stateful?t[0]:null,n=t.slice(2);this.inputSpec[0]=new te({shape:[o,null,...n]});let s=[t[0]].concat(t.slice(2));this.cell.build(s);let i;if(Array.isArray(this.cell.stateSize)?i=this.cell.stateSize:i=[this.cell.stateSize],this.stateSpec!=null){if(!b.arraysEqual(this.stateSpec.map(a=>a.shape[a.shape.length-1]),i))throw new O(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=i.map(a=>new te({shape:[null,a]}));this.stateful&&this.resetStates()}resetStates(t,e=!1){P(()=>{if(!this.stateful)throw new Br("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape[0];if(o==null)throw new O("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>ae([o,n])):this.states_=[ae([o,this.cell.stateSize])];else if(t==null)Tt(this.states_),this.keptStates!=null&&(Tt(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>ae([o,n])):this.states_[0]=ae([o,this.cell.stateSize]);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new O(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e===!0?this.keptStates.push(this.states_.slice()):Tt(this.states_);for(let n=0;n<this.states_.length;++n){let s=t[n],i=Array.isArray(this.cell.stateSize)?this.cell.stateSize[n]:this.cell.stateSize,a=[o,i];if(!b.arraysEqual(s.shape,a))throw new O(`State ${n} is incompatible with layer ${this.name}: expected shape=${a}, received shape=${s.shape}`);this.states_[n]=s}}this.states_=this.states_.map(n=>ar(n.clone()))})}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=Ey(t,o,n,this.numConstants);t=s.inputs,o=s.initialState,n=s.constants;let i=[],a=[];if(o!=null){e.initialState=o,i=i.concat(o),this.stateSpec=[];for(let c of o)this.stateSpec.push(new te({shape:c.shape}));a=a.concat(this.stateSpec)}if(n!=null&&(e.constants=n,i=i.concat(n),this.numConstants=n.length),i[0]instanceof sr){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let f=super.apply(c,e);return this.inputSpec=p,f}else return super.apply(t,e)}call(t,e){return P(()=>{let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;t=xt(t),s==null&&(this.stateful?s=this.states_:s=this.getInitialState(t));let i=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(s.length!==i)throw new O(`RNN Layer has ${i} state(s) but was passed ${s.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");let a={training:n},c=$y((d,h)=>{let g=this.cell.call([d].concat(h),a);return[g[0],g.slice(1)]},t,s,this.goBackwards,o,null,this.unroll,this.returnSequences),u=c[0],p=c[1],f=c[2];this.stateful&&this.resetStates(f,n);let m=this.returnSequences?p:u;return this.returnState?[m].concat(f):m})}getInitialState(t){return P(()=>{let e=ae(t.shape);return e=ut(e,[1,2]),e=Pn(e),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(o=>o>1?ld(e,[1,o]):e):this.cell.stateSize>1?[ld(e,[1,this.cell.stateSize])]:[e]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(t)}getConfig(){let t=super.getConfig(),e={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(e.numConstants=this.numConstants);let o=this.cell.getConfig();return this.getClassName()===r.className&&(e.cell={className:this.cell.getClassName(),config:o}),Object.assign(Object.assign(Object.assign({},o),t),e)}static fromConfig(t,e,o={}){let n=e.cell,s=yr(n,o);return new t(Object.assign(e,{cell:s}))}};Ao.className="RNN";K.registerClass(Ao);var Xs=class extends vt{},hc=class extends Xs{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,Ce(this.units,"units"),this.activation=Eo(t.activation==null?this.DEFAULT_ACTIVATION:t.activation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Zt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Zt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Zt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=ee(t.kernelRegularizer),this.recurrentRegularizer=ee(t.recurrentRegularizer),this.biasRegularizer=ee(t.biasRegularizer),this.kernelConstraint=me(t.kernelConstraint),this.recurrentConstraint=me(t.recurrentConstraint),this.biasConstraint=me(t.biasConstraint),this.dropout=oa([1,To([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=oa([1,To([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=At(t),this.kernel=this.addWeight("kernel",[t[t.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return P(()=>{if(t=t,t.length!==2)throw new O(`SimpleRNNCell expects 2 input Tensors, got ${t.length}.`);let o=t[1];t=t[0];let n=e.training==null?!1:e.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Vn({ones:()=>je(t),rate:this.dropout,training:n,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Vn({ones:()=>je(o),rate:this.recurrentDropout,training:n,dropoutFunc:this.dropoutFunc}));let s,i=this.dropoutMask,a=this.recurrentDropoutMask;i!=null?s=lo(D(t,i),this.kernel.read()):s=lo(t,this.kernel.read()),this.bias!=null&&(s=gr(s,this.bias.read())),a!=null&&(o=D(o,a));let l=X(s,lo(o,this.recurrentKernel.read()));return this.activation!=null&&(l=this.activation.apply(l)),[l,l]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:No(this.activation),useBias:this.useBias,kernelInitializer:ne(this.kernelInitializer),recurrentInitializer:ne(this.recurrentInitializer),biasInitializer:ne(this.biasInitializer),kernelRegularizer:Kt(this.kernelRegularizer),recurrentRegularizer:Kt(this.recurrentRegularizer),biasRegularizer:Kt(this.biasRegularizer),activityRegularizer:Kt(this.activityRegularizer),kernelConstraint:fe(this.kernelConstraint),recurrentConstraint:fe(this.recurrentConstraint),biasConstraint:fe(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},t),e)}};hc.className="SimpleRNNCell";K.registerClass(hc);var bp=class extends Ao{constructor(t){t.cell=new hc(t),super(t)}call(t,e){return P(()=>{this.cell.dropoutMask!=null&&(Tt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Tt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return new t(e)}};bp.className="SimpleRNN";K.registerClass(bp);var gc=class extends Xs{constructor(t){if(super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.resetAfter)throw new O("GRUCell does not support reset_after parameter set to true.");this.units=t.units,Ce(this.units,"units"),this.activation=Eo(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=Eo(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Zt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Zt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Zt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=ee(t.kernelRegularizer),this.recurrentRegularizer=ee(t.recurrentRegularizer),this.biasRegularizer=ee(t.biasRegularizer),this.kernelConstraint=me(t.kernelConstraint),this.recurrentConstraint=me(t.recurrentConstraint),this.biasConstraint=me(t.biasConstraint),this.dropout=oa([1,To([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=oa([1,To([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=At(t);let e=t[t.length-1];this.kernel=this.addWeight("kernel",[e,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return P(()=>{if(t=t,t.length!==2)throw new O(`GRUCell expects 2 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training==null?!1:e.training,n=t[1];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Vn({ones:()=>je(t),rate:this.dropout,training:o,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Vn({ones:()=>je(n),rate:this.recurrentDropout,training:o,count:3,dropoutFunc:this.dropoutFunc}));let s=this.dropoutMask,i=this.recurrentDropoutMask,a,l,c;0<this.dropout&&this.dropout<1&&(t=D(t,s[0]));let u=lo(t,this.kernel.read());this.useBias&&(u=gr(u,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(n=D(n,i[0]));let p=this.recurrentKernel.read(),[f,m]=ur(p,[2*this.units,this.units],p.rank-1),d=lo(n,f),[h,g,x]=ur(u,3,u.rank-1),[y,C]=ur(d,2,d.rank-1);a=this.recurrentActivation.apply(X(h,y)),l=this.recurrentActivation.apply(X(g,C));let w=lo(D(l,n),m);c=this.activation.apply(X(x,w));let v=X(D(a,n),D(X(1,Ht(a)),c));return[v,v]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:No(this.activation),recurrentActivation:No(this.recurrentActivation),useBias:this.useBias,kernelInitializer:ne(this.kernelInitializer),recurrentInitializer:ne(this.recurrentInitializer),biasInitializer:ne(this.biasInitializer),kernelRegularizer:Kt(this.kernelRegularizer),recurrentRegularizer:Kt(this.recurrentRegularizer),biasRegularizer:Kt(this.biasRegularizer),activityRegularizer:Kt(this.activityRegularizer),kernelConstraint:fe(this.kernelConstraint),recurrentConstraint:fe(this.recurrentConstraint),biasConstraint:fe(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},t),e)}};gc.className="GRUCell";K.registerClass(gc);var yp=class extends Ao{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new gc(t),super(t)}call(t,e){return P(()=>{this.cell.dropoutMask!=null&&(Tt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Tt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};yp.className="GRU";K.registerClass(yp);var Ys=class extends Xs{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,Ce(this.units,"units"),this.activation=Eo(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=Eo(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Zt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Zt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Zt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=t.unitForgetBias,this.kernelRegularizer=ee(t.kernelRegularizer),this.recurrentRegularizer=ee(t.recurrentRegularizer),this.biasRegularizer=ee(t.biasRegularizer),this.kernelConstraint=me(t.kernelConstraint),this.recurrentConstraint=me(t.recurrentConstraint),this.biasConstraint=me(t.biasConstraint),this.dropout=oa([1,To([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=oa([1,To([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){var e;t=At(t);let o=t[t.length-1];this.kernel=this.addWeight("kernel",[o,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint);let n;if(this.useBias){if(this.unitForgetBias){let s=this.biasInitializer,i=this.units;n=new(e=class extends xr{apply(l,c){let u=s.apply([i]),p=new sa().apply([i]),f=s.apply([i*2]);return uy(uy(u,p),f)}},e.className="CustomInit",e)}else n=this.biasInitializer;this.bias=this.addWeight("bias",[this.units*4],null,n,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(t,e){return P(()=>{let o=e.training==null?!1:e.training;if(t=t,t.length!==3)throw new O(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let n=t[1],s=t[2];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Vn({ones:()=>je(t),rate:this.dropout,training:o,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Vn({ones:()=>je(n),rate:this.recurrentDropout,training:o,count:4,dropoutFunc:this.dropoutFunc}));let i=this.dropoutMask,a=this.recurrentDropoutMask,l,c,u,p;0<this.dropout&&this.dropout<1&&(t=D(t,i[0]));let f=lo(t,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(n=D(n,a[0])),f=X(f,lo(n,this.recurrentKernel.read())),this.useBias&&(f=gr(f,this.bias.read()));let[m,d,h,g]=ur(f,4,f.rank-1);l=this.recurrentActivation.apply(m),c=this.recurrentActivation.apply(d),u=X(D(c,s),D(l,this.activation.apply(h))),p=this.recurrentActivation.apply(g);let x=D(p,this.activation.apply(u));return[x,x,u]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:No(this.activation),recurrentActivation:No(this.recurrentActivation),useBias:this.useBias,kernelInitializer:ne(this.kernelInitializer),recurrentInitializer:ne(this.recurrentInitializer),biasInitializer:ne(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:Kt(this.kernelRegularizer),recurrentRegularizer:Kt(this.recurrentRegularizer),biasRegularizer:Kt(this.biasRegularizer),activityRegularizer:Kt(this.activityRegularizer),kernelConstraint:fe(this.kernelConstraint),recurrentConstraint:fe(this.recurrentConstraint),biasConstraint:fe(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},t),e)}};Ys.className="LSTMCell";K.registerClass(Ys);var wp=class extends Ao{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new Ys(t),super(t)}call(t,e){return P(()=>{this.cell.dropoutMask!=null&&(Tt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Tt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};wp.className="LSTM";K.registerClass(wp);var xc=class extends Xs{constructor(t){super(t),this.cells=t.cells}get stateSize(){let t=[];for(let e of this.cells.slice().reverse())Array.isArray(e.stateSize)?t.push(...e.stateSize):t.push(e.stateSize);return t}call(t,e){return P(()=>{t=t;let o=t.slice(1),n=[];for(let a of this.cells.slice().reverse())Array.isArray(a.stateSize)?n.push(o.splice(0,a.stateSize.length)):n.push(o.splice(0,1));n.reverse();let s=[],i;for(let a=0;a<this.cells.length;++a){let l=this.cells[a];o=n[a],a===0?i=[t[0]].concat(o):i=[i[0]].concat(o),i=l.call(i,e),s.push(i.slice(1))}o=[];for(let a of s.slice().reverse())o.push(...a);return[i[0]].concat(o)})}build(t){pd(t)&&(t=t[0]),t=t;let e;this.cells.forEach((o,n)=>{ko(`RNNCell_${n}`,()=>{o.build(t),Array.isArray(o.stateSize)?e=o.stateSize[0]:e=o.stateSize,t=[t[0],e]})}),this.built=!0}getConfig(){let t=super.getConfig(),e=s=>({className:s.getClassName(),config:s.getConfig()}),n={cells:this.cells.map(e)};return Object.assign(Object.assign({},t),n)}static fromConfig(t,e,o={}){let n=[];for(let s of e.cells)n.push(yr(s,o));return new t({cells:n})}get trainableWeights(){if(!this.trainable)return[];let t=[];for(let e of this.cells)t.push(...e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.cells)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.cells)e.push(...o.trainableWeights);return e.concat(t)}return t}getWeights(){let t=[];for(let e of this.cells)t.push(...e.weights);return Gu(t)}setWeights(t){let e=[];for(let o of this.cells){let n=o.weights.length,s=t.splice(n);for(let i=0;i<o.weights.length;++i)e.push([o.weights[i],s[i]])}sc(e)}};xc.className="StackedRNNCells";K.registerClass(xc);function Vn(r){let{ones:t,rate:e,training:o=!1,count:n=1,dropoutFunc:s}=r,i=()=>s!=null?s(t(),e):ud(t(),e),a=()=>Ks(i,t,o);return!n||n<=1?ar(a().clone()):Array(n).fill(void 0).map(a).map(c=>ar(c.clone()))}var l3=function(r,t){var e={};for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&t.indexOf(o)<0&&(e[o]=r[o]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,o=Object.getOwnPropertySymbols(r);n<o.length;n++)t.indexOf(o[n])<0&&Object.prototype.propertyIsEnumerable.call(r,o[n])&&(e[o[n]]=r[o[n]]);return e};var rh=class extends Ao{constructor(t){if(t.unroll)throw new Ct("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(t.cell))throw new Ct("It is not possible at the moment to stack convolutional cells.");super(t),this.inputSpec=[new te({ndim:5})]}call(t,e){return P(()=>{if(this.cell.dropoutMask!=null&&(Tt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Tt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),e&&e.constants)throw new O("ConvRNN2D cell does not support constants");let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}computeOutputShape(t){let e=this.computeSingleOutputShape(t);return this.returnSequences||(e=[e[0],...e.slice(2)]),this.returnState&&(e=[e,...Array(2).fill([t[0],...e.slice(-3)])]),e}getInitialState(t){return P(()=>{let{stateSize:e}=this.cell,o=t.shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)],i=ae(s);return Array.isArray(e)?Array(e.length).fill(i):[i]})}resetStates(t,e=!1){P(()=>{if(!this.stateful)throw new Br("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)];if(o[0]==null)throw new O("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ae(s)):this.states_=[ae(s)];else if(t==null)Tt(this.states_),this.keptStates!=null&&(Tt(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ae(s)):this.states_[0]=ae(s);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new O(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e?this.keptStates.push(this.states_.slice()):Tt(this.states_);for(let a=0;a<this.states_.length;++a){let l=t[a],c=s;if(!b.arraysEqual(l.shape,c))throw new O(`State ${a} is incompatible with layer ${this.name}: expected shape=${c}, received shape=${l.shape}`);this.states_[a]=l}}this.states_=this.states_.map(a=>ar(a.clone()))})}computeSingleOutputShape(t){let{dataFormat:e,filters:o,kernelSize:n,padding:s,strides:i,dilationRate:a}=this.cell,l=e==="channelsFirst",c=t[l?3:2],u=t[l?4:3],p=wr(c,n[0],s,i[0],a[0]),f=wr(u,n[1],s,i[1],a[1]);return[...t.slice(0,2),...l?[o,p,f]:[p,f,o]]}};rh.className="ConvRNN2D";var bc=class extends Ys{constructor(t){let{filters:e,kernelSize:o,strides:n,padding:s,dataFormat:i,dilationRate:a}=t;super(Object.assign(Object.assign({},t),{units:e})),this.filters=e,Ce(this.filters,"filters"),this.kernelSize=js(o,2,"kernelSize"),this.kernelSize.forEach(l=>Ce(l,"kernelSize")),this.strides=js(n||1,2,"strides"),this.strides.forEach(l=>Ce(l,"strides")),this.padding=s||"valid",mr(this.padding),this.dataFormat=i||"channelsLast",le(this.dataFormat),this.dilationRate=js(a||1,2,"dilationRate"),this.dilationRate.forEach(l=>Ce(l,"dilationRate"))}build(t){var e;t=At(t);let o=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[o]==null)throw new O(`The channel dimension of the input should be defined. Found ${t[o]}`);let n=t[o],s=4,i=this.kernelSize.concat([n,this.filters*s]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let a=this.kernelSize.concat([this.filters,this.filters*s]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",a,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let l;if(this.unitForgetBias){let c=this.biasInitializer,u=this.filters;l=new(e=class extends xr{apply(f,m){let d=c.apply([u]),h=cr([u]),g=c.apply([u*2]);return Xl([d,h,g])}},e.className="CustomInit",e)}else l=this.biasInitializer;this.bias=this.addWeight("bias",[this.filters*s],null,l,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(t,e){return P(()=>{if(t.length!==3)throw new O(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training||!1,n=t[0],s=t[1],i=t[2],a=4;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Vn({ones:()=>je(n),rate:this.dropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let l=this.dropoutMask,c=(nt,rt,lt)=>!rt||!rt[lt]?nt:D(rt[lt],nt),u=c(n,l,0),p=c(n,l,1),f=c(n,l,2),m=c(n,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Vn({ones:()=>je(s),rate:this.recurrentDropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let d=this.recurrentDropoutMask,h=c(s,d,0),g=c(s,d,1),x=c(s,d,2),y=c(s,d,3),C=3,[w,v,S,E]=ur(this.kernel.read(),a,C),[A,F,_,z]=this.useBias?ur(this.bias.read(),a):[null,null,null,null];u=this.inputConv(u,w,A,this.padding),p=this.inputConv(p,v,F,this.padding),f=this.inputConv(f,S,_,this.padding),m=this.inputConv(m,E,z,this.padding);let[B,V,W,G]=ur(this.recurrentKernel.read(),a,C);h=this.recurrentConv(h,B),g=this.recurrentConv(g,V),x=this.recurrentConv(x,W),y=this.recurrentConv(y,G);let q=this.recurrentActivation.apply(X(u,h)),Y=this.recurrentActivation.apply(X(p,g)),H=X(D(Y,i),D(q,this.activation.apply(X(f,x)))),J=D(this.recurrentActivation.apply(X(m,y)),this.activation.apply(H));return[J,J,H]})}getConfig(){let t=super.getConfig(),{units:e}=t,o=l3(t,["units"]),n={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},o),n)}inputConv(t,e,o,n){let s=Yr(t,e,this.strides,n||"valid",this.dataFormat==="channelsFirst"?"NCHW":"NHWC",this.dilationRate);return o?gr(s,o,this.dataFormat):s}recurrentConv(t,e){return Yr(t,e,1,"same",this.dataFormat==="channelsFirst"?"NCHW":"NHWC")}};bc.className="ConvLSTM2DCell";K.registerClass(bc);var Cp=class extends rh{constructor(t){let e=new bc(t);super(Object.assign(Object.assign({},t),{cell:e}))}static fromConfig(t,e){return new t(e)}};Cp.className="ConvLSTM2D";K.registerClass(Cp);var yc=class extends vt{constructor(t){super(t),this.rate=Math.max(Math.min(t.rate,1),0),this.noiseShape=t.noiseShape,this.seed=t.seed,this.supportsMasking=!0}getNoiseShape(t){if(this.noiseShape==null)return this.noiseShape;let e=t.shape,o=[];for(let n=0;n<this.noiseShape.length;++n)o.push(this.noiseShape[n]==null?e[n]:this.noiseShape[n]);return o}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);if(0<this.rate&&this.rate<1){let n=e.training==null?!1:e.training,s=this.getNoiseShape(o);return Ks(()=>ud(o,this.rate,s,this.seed),()=>o,n)}return t})}getConfig(){let t={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},e=super.getConfig();return Object.assign(t,e),t}dispose(){return super.dispose()}};yc.className="Dropout";K.registerClass(yc);var vp=class extends yc{constructor(t){super(t),this.inputSpec=[{ndim:3}]}getNoiseShape(t){let e=t.shape;return[e[0],1,e[2]]}};vp.className="SpatialDropout1D";K.registerClass(vp);var Ip=class extends vt{constructor(t){if(super(t),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.batchInputShape==null&&t.inputShape==null&&t.inputDim!=null){let e=null;t.batchSize!=null&&(e=t.batchSize),this.batchInputShape=[e,t.inputDim]}this.units=t.units,Ce(this.units,"units"),this.activation=Eo(t.activation),t.useBias!=null&&(this.useBias=t.useBias),this.kernelInitializer=Zt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=Zt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=me(t.kernelConstraint),this.biasConstraint=me(t.biasConstraint),this.kernelRegularizer=ee(t.kernelRegularizer),this.biasRegularizer=ee(t.biasRegularizer),this.activityRegularizer=ee(t.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(t){t=At(t);let e=t[t.length-1];this.kernel==null&&(this.kernel=this.addWeight("kernel",[e,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:e}}],this.built=!0}computeOutputShape(t){t=At(t);let e=t.slice();return e[e.length-1]=this.units,e}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t),n=rd(this.activation.getClassName()),s;return n!=null?s=lo(o,this.kernel.read(),n,this.bias?this.bias.read():null):(s=lo(o,this.kernel.read()),this.bias!=null&&(s=gr(s,this.bias.read())),this.activation!=null&&(s=this.activation.apply(s))),s})}getConfig(){let t={units:this.units,activation:No(this.activation),useBias:this.useBias,kernelInitializer:ne(this.kernelInitializer),biasInitializer:ne(this.biasInitializer),kernelRegularizer:Kt(this.kernelRegularizer),biasRegularizer:Kt(this.biasRegularizer),activityRegularizer:Kt(this.activityRegularizer),kernelConstraint:fe(this.kernelConstraint),biasConstraint:fe(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}};Ip.className="Dense";K.registerClass(Ip);var Sp=class extends vt{constructor(t){t=t||{},super(t),this.inputSpec=[{minNDim:3}],this.dataFormat=t.dataFormat}computeOutputShape(t){t=At(t);for(let e of t.slice(1))if(e==null)throw new O(`The shape of the input to "Flatten" is not fully defined (got ${t.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[t[0],ao(t,1)]}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);if(this.dataFormat==="channelsFirst"&&o.rank>1){let n=[0];for(let s=2;s<o.rank;++s)n.push(s);n.push(1),o=Ft(o,n)}return cI(o)})}getConfig(){let t={};this.dataFormat!=null&&(t.dataFormat=this.dataFormat);let e=super.getConfig();return Object.assign(t,e),t}};Sp.className="Flatten";K.registerClass(Sp);var kp=class extends vt{constructor(t){super(t),this.supportsMasking=!0,this.activation=Eo(t.activation)}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);return this.activation.apply(o)})}getConfig(){let t={activation:No(this.activation)},e=super.getConfig();return Object.assign(t,e),t}};kp.className="Activation";K.registerClass(kp);var Tp=class extends vt{constructor(t){super(t),this.n=t.n,this.inputSpec=[{ndim:2}]}computeOutputShape(t){return[t[0],this.n,t[1]]}call(t,e){return P(()=>(t=xt(t),aI(t,this.n)))}getConfig(){let t={n:this.n},e=super.getConfig();return Object.assign(t,e),t}};Tp.className="RepeatVector";K.registerClass(Tp);var Np=class extends vt{constructor(t){super(t),this.targetShape=t.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(t){return t<0||t==null}fixUnknownDimension(t,e){let o="Total size of new array must be unchanged.",n=e.slice(),s=1,i=null;for(let l=0;l<n.length;++l){let c=n[l];if(this.isUnknown(c))if(i===null)i=l;else throw new O("Can only specifiy one unknown dimension.");else s*=c}let a=ao(t);if(i!==null){if(s===0||a%s!==0)throw new O(o);n[i]=a/s}else if(a!==s)throw new O(o);return n}computeOutputShape(t){let e=!1;for(let o=0;o<t.length;++o)if(this.isUnknown(t[o])){e=!0;break}return e?t.slice(0,1).concat(this.targetShape):t.slice(0,1).concat(this.fixUnknownDimension(t.slice(1),this.targetShape))}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t),n=o.shape,s=n.slice(0,1).concat(this.fixUnknownDimension(n.slice(1),this.targetShape));return L(o,s)})}getConfig(){let t={targetShape:this.targetShape},e=super.getConfig();return Object.assign(t,e),t}};Np.className="Reshape";K.registerClass(Np);var Ep=class extends vt{constructor(t){if(super(t),t.dims==null)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(t.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${t.dims} instead.`);let e=dr(1,t.dims.length+1);if(!b.arraysEqual(t.dims.slice().sort(),e))throw new Error("Invalid permutation `dims`: "+JSON.stringify(t.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=t.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new te({ndim:this.dims.length+1})]}computeOutputShape(t){t=At(t);let e=t.slice();return this.dims.forEach((o,n)=>{e[n+1]=t[o]}),e}call(t,e){return Ft(xt(t),this.dimsIncludingBatch)}getConfig(){let t={dims:this.dims},e=super.getConfig();return Object.assign(t,e),t}};Ep.className="Permute";K.registerClass(Ep);var $p=class extends vt{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null?this.maskValue=t.maskValue==null?0:t.maskValue:this.maskValue=0}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={maskValue:this.maskValue};return Object.assign(e,t),e}computeMask(t,e){let o=xt(t);return Rm(Ol(o,this.maskValue),-1)}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t),i=Rm(Ol(o,this.maskValue),-1,!0);return D(o,Q(i,o.dtype))})}};$p.className="Masking";K.registerClass($p);var Ap=class extends vt{constructor(t){if(super(t),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",t.batchInputShape==null&&t.inputShape==null){let e=null;t.batchSize!=null&&(e=t.batchSize),t.inputLength==null?this.batchInputShape=[e,null]:this.batchInputShape=[e].concat(Vt(t.inputLength))}this.inputDim=t.inputDim,Ce(this.inputDim,"inputDim"),this.outputDim=t.outputDim,Ce(this.outputDim,"outputDim"),this.embeddingsInitializer=Zt(t.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=ee(t.embeddingsRegularizer),this.activityRegularizer=ee(t.activityRegularizer),this.embeddingsConstraint=me(t.embeddingsConstraint),this.maskZero=t.maskZero,this.supportsMasking=t.maskZero,this.inputLength=t.inputLength}build(t){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(t){}computeMask(t,e){return P(()=>this.maskZero?(t=xt(t),Ol(t,It(t))):null)}computeOutputShape(t){if(t=At(t),this.inputLength==null)return[...t,this.outputDim];let e=Vt(this.inputLength);if(e.length!==t.length-1)throw new O(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);{let o=0;for(let n=0;n<e.length;++n){let s=e[n],i=t[n+1];if(s!=null&&i!=null&&s!==i)throw new O(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);s==null&&(e[o]=i),o++}}return[t[0],...e,this.outputDim]}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);o.dtype!=="int32"&&(o=or(o,"int32"));let n=cd(this.embeddings.read(),L(o,[o.size]));return L(n,At(this.computeOutputShape(o.shape)))})}getConfig(){let t={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:ne(this.embeddingsInitializer),embeddingsRegularizer:Kt(this.embeddingsRegularizer),activityRegularizer:Kt(this.activityRegularizer),embeddingsConstraint:fe(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},e=super.getConfig();return Object.assign(t,e),t}};Ap.className="Embedding";K.registerClass(Ap);var Gn=class extends vt{constructor(t){super(t||{}),this.supportsMasking=!0}mergeFunction(t){throw new Ct}computeElementwiseOpOutputShape(t,e){if(t==null||e==null)return null;if(t.length<e.length)return this.computeElementwiseOpOutputShape(e,t);if(e.length===0)return t;let o=t.slice(0,t.length-e.length);for(let n=0;n<e.length;++n){let s=t[t.length-e.length+n],i=e[n];if(s==null||i==null||s<0||i<0)o.push(null);else if(s===1)o.push(i);else if(i===1)o.push(s);else{if(s!==i)throw new O("Operands could not be broadcast together with shapes "+JSON.stringify(t)+" "+JSON.stringify(e));o.push(s)}}return o}build(t){if(Array.isArray(t)&&!Array.isArray(t[0])&&(t=[At(t)]),t=t,t.length<2)throw new O(`A merge layer should be called on an Array of at least 2 inputs. Got ${t.length} input(s).`);let e=[];for(let s of t)s!=null&&s[0]!==null&&e.push(s[0]);if(e=io(e),e.length>1)throw new O(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(t)}.`);let o=t[0]==null?null:t[0].slice(1);for(let s=1;s<t.length;++s){let i=t[s]==null?null:t[s].slice(1);o=this.computeElementwiseOpOutputShape(o,i)}let n=t.map(s=>s.length);t.indexOf(null)===-1&&io(n).length===1?this.reshapeRequired=!1:this.reshapeRequired=!0}call(t,e){return P(()=>{if(t=t,this.reshapeRequired){let o=[],n=t.map(s=>s.rank);if(n.indexOf(null)===-1){let s=To(n);for(let i of t){let a=i.rank;for(let l=0;l<s-a;++l)i=Pn(i,1);o.push(i)}return this.mergeFunction(o)}else{let s=!1;for(let l of t){let c=l.rank;if(c==null){let u=l.shape,p=u[0],f=u.slice(1).concat([p]),m=L(l,[p].concat(ao(u.slice(1))));m=Ft(m,[1,0]),m=L(m,f),o.push(m),s=!0}else if(c>1){let u=dr(1,c).concat([0]);o.push(Ft(l,u)),s=!0}else o.push(l)}let i=this.mergeFunction(o),a=i.rank;if(s){if(a==null){let l=i.shape,c=l.length,u=l[c-1],p=[u].concat(l.slice(0,l.length-1));i=L(Ft(L(i,[-1,u]),[1,0]),p)}else if(a>1){let l=[a-1].concat(dr(0,a-1));i=Ft(i,l)}}return i}}else return this.mergeFunction(t)})}computeOutputShape(t){t=t;let e;t[0]==null?e=null:e=t[0].slice(1);for(let n=1;n<t.length;++n){let s=t[n]==null?null:t[n].slice(1);e=this.computeElementwiseOpOutputShape(e,s)}let o=[];for(let n of t)n!=null&&n[0]!==null&&o.push(n[0]);return o=io(o),o.length===1?e=o.concat(e):e=[null].concat(e),e}computeMask(t,e){return P(()=>{if(e==null)return null;if(!Array.isArray(e))throw new O("`mask` should be an Array");if(!Array.isArray(t))throw new O("`inputs` should be an Array");if(e.length!==t.length)throw new O(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${t.length} vs ${e.length})`);if(e.every(n=>n==null))return null;e=e.map(n=>n==null?n:Fe(n,0));let o=e[0];for(let n=1;n<e.length-1;++n)o=Jr(o,e[n]);return o})}},Dp=class extends Gn{constructor(t){super(t)}mergeFunction(t){return P(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=X(e,t[o]);return e})}};Dp.className="Add";K.registerClass(Dp);var Fp=class extends Gn{constructor(t){super(t)}mergeFunction(t){return P(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=D(e,t[o]);return e})}};Fp.className="Multiply";K.registerClass(Fp);var _p=class extends Gn{constructor(t){super(t)}mergeFunction(t){return P(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=X(e,t[o]);return D(1/t.length,e)})}};_p.className="Average";K.registerClass(_p);var Op=class extends Gn{constructor(t){super(t)}mergeFunction(t){return P(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=Qr(e,t[o]);return e})}};Op.className="Maximum";K.registerClass(Op);var Mp=class extends Gn{constructor(t){super(t)}mergeFunction(t){return P(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=Vs(e,t[o]);return e})}};Mp.className="Minimum";K.registerClass(Mp);var Lp=class extends Gn{constructor(t){super(t),this.DEFAULT_AXIS=-1,t==null&&(t={}),this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){if(!(Array.isArray(t)&&Array.isArray(t[0]))||t.length===1)throw new O("A `Concatenate` layer should be called on a list of at least 2 inputs");t=t;let e=!0;for(let n of t)if(n!=null){e=!1;break}if(e)return;let o=[];for(let n=0;n<t.length;++n){let s=t[n].slice();s.splice(this.axis,1);let i=!1;for(let a of o)if(b.arraysEqual(a,s)){i=!0;break}i||o.push(s)}if(o.length>1)throw new O("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(t))}mergeFunction(t){return P(()=>Xl(t,this.axis))}computeOutputShape(t){if(!(Array.isArray(t)&&Array.isArray(t[0])))throw new O("A `Concatenate` layer should be called on a list of inputs.");let e=t,o=e[0].slice(),n=this.axis<0?o.length+this.axis:this.axis;for(let s of e.slice(1)){if(o[n]==null||s[n]==null){o[n]=null;break}o[n]+=s[n]}return o}computeMask(t,e){if(e==null)return null;if(!Array.isArray(e))throw new O("`mask` should be an array for Concatenate");if(!Array.isArray(t))throw new O("`inputs` should be an array for Concatenate");if(e.length!==t.length)throw new O(`Mismatch in the length of mask (${e.length}) and the legnth of inputs (${t.length})`);return P(()=>{let o=!0;if(e.forEach(i=>{if(i!=null){o=!1;return}}),o)return null;let n=[];for(let i=0;i<t.length;++i)e[i]==null?n.push(Q(je(t[i]),"bool")):e[i].rank<t[i].rank?n.push(Fe(e[i],-1)):n.push(e[i]);let s=De(n,this.axis);return nb(s,-1,!1)})}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};Lp.className="Concatenate";K.registerClass(Lp);function Rp(r,t){for(;r<0;)r+=t;return r}function c3(r,t,e){if(r.shape.length>3||t.shape.length>3)throw new Ct("batchDot is not implemented for tensors of 4D or higher rank yet");if(b.assert(r.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${r.shape.length}`),b.assert(r.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),typeof e=="number"&&(e=[e,e]),r.dtype==="complex64"||t.dtype==="complex64")throw new Ct("batchDot is not implemented for complex64-type Tensors yet.");let o=r.shape.length,n=t.shape.length;e==null&&(e=[o-1,n-2]);let s=e;return P(()=>{let i;if(o>n){i=o-n;let l=[];for(let c=0;c<i;++c)l.push(1);t=L(t,t.shape.concat(l))}else if(n>o){i=n-o;let l=[];for(let c=0;c<i;++c)l.push(1);r=L(r,r.shape.concat(l))}else i=0;let a;if(r.shape.length===2&&t.shape.length===2)s[0]===s[1]?a=ut(D(r,t),s[0]):a=ut(D(Ft(r,[1,0]),t),s[1]);else{let l=s[0]!==r.shape.length-1,c=s[1]===t.shape.length-1;a=Jt(r,t,l,c)}if(i>0){let l;o>n?l=o+n-3:l=o-1;let c=[];for(let u=l;u<l+i;++u)c.push(u);a=On(a,c)}return a.shape.length===1&&(a=Fe(a,1)),a})}var Pp=class extends Gn{constructor(t){super(t),this.axes=t.axes,this.normalize=t.normalize==null?!1:t.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){b.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0],o=t[1];if(e.length>3||o.length>3)throw new Ct("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);if(e[n[0]]!==o[n[1]])throw new O(`Dimension incompatibility: ${e[n[0]]} !== ${o[n[1]]}`)}mergeFunction(t){if(t.length!==2)throw new O(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${t.length} input(s).`);let e=t[0],o=t[1],n;return Array.isArray(this.axes)?n=this.axes.map((s,i)=>Rp(s,t[i].shape.length)):n=[Rp(this.axes,e.shape.length),Rp(this.axes,o.shape.length)],this.normalize&&(e=Yu(e,n[0]),o=Yu(o,n[1])),c3(e,o,n)}interpretAxes(t,e){let o;return Array.isArray(this.axes)?o=this.axes:o=[Rp(this.axes,t.length),Rp(this.axes,e.length)],o}computeOutputShape(t){b.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0].slice(),o=t[1].slice();if(e.length>3||o.length>3)throw new Ct("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);e.splice(n[0],1),o.splice(n[1],1),o.splice(0,1);let s=e.concat(o);return s.length===1&&s.push(1),s}computeMask(t,e){return null}getConfig(){let t={axes:this.axes,normalize:this.normalize},e=super.getConfig();return Object.assign(t,e),t}};Pp.className="Dot";K.registerClass(Pp);var zp=class extends vt{constructor(t){super(t),this.supportsMasking=!0,this.stddev=t.stddev}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={stddev:this.stddev};return Object.assign(e,t),e}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);return Ks(()=>X(Yl(o.shape,0,this.stddev),o),()=>o,e.training||!1)})}};zp.className="GaussianNoise";K.registerClass(zp);var Bp=class extends vt{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return P(()=>{this.invokeCallHook(t,e);let o=xt(t);return this.rate>0&&this.rate<1?Ks(()=>{let s=Math.sqrt(this.rate/(1-this.rate));return D(o,Yl(o.shape,1,s))},()=>o,e.training||!1):o})}};Bp.className="GaussianDropout";K.registerClass(Bp);var Vp=class extends vt{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate,this.noiseShape=t.noiseShape}_getNoiseShape(t){return this.noiseShape||xt(t).shape}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return P(()=>{if(this.rate<1&&this.rate>0){let o=this._getNoiseShape(t);return Ks(()=>{let s=xt(t),l=-1.6732632423543772*1.0507009873554805,c=Pr(vo(o),this.rate);c=or(c,"float32");let u=((1-this.rate)*(1+this.rate*l**2))**-.5,p=-u*l*this.rate,f=X(D(s,c),D(X(c,-1),l));return X(D(f,u),p)},()=>xt(t),e.training||!1)}return t})}};Vp.className="AlphaDropout";K.registerClass(Vp);function Gp(r,t,e,o,n,s=.001){let i;if(r.rank===2)i=cb(r,t,e,o,n,s);else if(r.rank===3)i=ub(r,t,e,o,n,s);else if(r.rank===4)i=pb(r,t,e,o,n,s);else throw new Ct(`batchNormalization is not implemented for array of rank ${r.rank} yet`);return i}function u3(r,t,e,o,n=.001){return P(()=>{let s=_l(r,o),i=s.mean,a=s.variance;return[Gp(r,i,a,e,t,n),i,a]})}function p3(r,t,e,o,n=.001){return P(()=>{let s=_l(r,o),i=s.mean,a=s.variance,l=[];for(let d of dr(0,r.rank))o.indexOf(d)!==-1?l.push(1):l.push(r.shape[d]);let c=L(i,l),u=L(a,l),p=t==null?null:L(t,l),f=e==null?null:L(e,l);return[Gp(r,c,u,f,p,n),i,a]})}function f3(r,t,e,o,n=.001){return b.arraysEqual(o.slice().sort(),dr(0,r.rank-1))?u3(r,t,e,o,n):p3(r,t,e,o,n)}var Up=class extends vt{constructor(t){t==null&&(t={}),super(t),this.supportsMasking=!0,this.axis=t.axis==null?-1:t.axis,this.momentum=t.momentum==null?.99:t.momentum,this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Zt(t.betaInitializer||"zeros"),this.gammaInitializer=Zt(t.gammaInitializer||"ones"),this.movingMeanInitializer=Zt(t.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=Zt(t.movingVarianceInitializer||"ones"),this.betaConstraint=me(t.betaConstraint),this.gammaConstraint=me(t.gammaConstraint),this.betaRegularizer=ee(t.betaRegularizer),this.gammaRegularizer=ee(t.gammaRegularizer)}build(t){t=At(t);let e=this.axis>=0?this.axis:this.axis+t.length,o=t[e];if(o==null)throw new O(`Axis ${e} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(t)}.`);this.inputSpec=[new te({ndim:t.length,axes:{[e]:o}})];let n=[o];this.scale&&(this.gamma=this.addWeight("gamma",n,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",n,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",n,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",n,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(t,e){return P(()=>{let o=e.training==null?!1:e.training,n=xt(t),s=n.shape,i=s.length,a=dr(0,i),l=this.axis>=0?this.axis:this.axis+i;a.splice(l,1);let c=no(1,i);c[l]=s[l];let u=a.slice();u.sort();let p=!b.arraysEqual(u,dr(0,i).slice(0,i-1)),f=()=>{if(p){let y=L(this.movingMean.read(),c),C=L(this.movingVariance.read(),c),w=this.center?L(this.beta.read(),c):null,v=this.scale?L(this.gamma.read(),c):null;return Gp(n,y,C,w,v,this.epsilon)}else return Gp(n,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!o)return f();let[m,d,h]=f3(n,this.gamma.read(),this.beta.read(),a,this.epsilon),g=(y,C,w)=>{P(()=>{let v=1-w,S=y.read(),E=D(ft(S,C),v);y.write(ft(S,E))})};return g(this.movingMean,d,this.momentum),g(this.movingVariance,h,this.momentum),m})}getConfig(){let t={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:ne(this.betaInitializer),gammaInitializer:ne(this.gammaInitializer),movingMeanInitializer:ne(this.movingMeanInitializer),movingVarianceInitializer:ne(this.movingVarianceInitializer),betaRegularizer:Kt(this.betaRegularizer),gammaRegularizer:Kt(this.gammaRegularizer),betaConstraint:fe(this.betaConstraint),gammaConstraint:fe(this.gammaConstraint)},e=super.getConfig();return Object.assign(t,e),t}};Up.className="BatchNormalization";K.registerClass(Up);var Wp=class extends vt{constructor(t){if(t==null&&(t={}),super(t),this.axis=t.axis==null?-1:t.axis,typeof this.axis=="number"){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(let e of this.axis)if(!Number.isInteger(e))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Zt(t.betaInitializer||"zeros"),this.gammaInitializer=Zt(t.gammaInitializer||"ones"),this.betaRegularizer=ee(t.betaRegularizer),this.gammaRegularizer=ee(t.gammaRegularizer),this.supportsMasking=!0}build(t){t=At(t);let e=t.length;typeof this.axis=="number"&&(this.axis=[this.axis]);for(let s=0;s<this.axis.length;++s)this.axis[s]<0&&(this.axis[s]+=e);for(let s of this.axis)if(s<0||s>=e)throw new Error(`Invalid axis: ${s}`);if(this.axis.length!==io(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);let o=this.axis.map(s=>t[s]),n=!0;this.scale?this.gamma=this.addWeight("gamma",o,"float32",this.gammaInitializer,this.gammaRegularizer,n):this.gamma=null,this.center?this.beta=this.addWeight("beta",o,"float32",this.betaInitializer,this.betaRegularizer,n):this.beta=null,this.built=!0}call(t,e){let o=xt(t),n=o.shape,s=n.length;return P(()=>{let{mean:a,variance:l}=_l(o,this.axis,!0),c=no(1,s);for(let h of this.axis)c[h]=n[h];let u=h=>h!=null&&h.shape.length!==s?L(h,c):h,p=this.scale?u(this.gamma.read()):null,f=this.center?u(this.beta.read()):null,m=[],d=[];for(let h=0;h<s;++h)this.axis.indexOf(h)!==-1?(m.push(n[h]),d.push(1)):(m.push(1),d.push(n[h]));return a=lr(a,m),l=lr(l,m),p!=null&&(p=lr(p,d)),f!=null&&(f=lr(f,d)),Gp(o,a,l,f,p,this.epsilon)})}getConfig(){let t={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:ne(this.betaInitializer),gammaInitializer:ne(this.gammaInitializer),betaRegularizer:Kt(this.betaRegularizer),gammaRegularizer:Kt(this.gammaRegularizer)},e=super.getConfig();return Object.assign(t,e),t}};Wp.className="LayerNormalization";K.registerClass(Wp);function m3(r,t,e){return P(()=>{if(r.rank!==4)throw new O(`temporalPadding expects input tensor to be 4-D, but received a ${r.rank}-D tensor.`);if(t==null&&(t=[[1,1],[1,1]]),t.length!==2||t[0].length!==2||t[1].length!==2)throw new O("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(e==null&&(e=hr()),e!=="channelsLast"&&e!=="channelsFirst")throw new O(`Unknown data format: ${e}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let o;return e==="channelsFirst"?o=[[0,0],[0,0],t[0],t[1]]:o=[[0,0],t[0],t[1],[0,0]],wu(r,o)})}var Hp=class extends vt{constructor(t){if(t==null&&(t={}),super(t),this.dataFormat=t.dataFormat==null?hr():t.dataFormat,t.padding==null)this.padding=[[1,1],[1,1]];else if(typeof t.padding=="number")this.padding=[[t.padding,t.padding],[t.padding,t.padding]];else{if(t.padding=t.padding,t.padding.length!==2)throw new O(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${t.padding.length} array.`);let e,o;if(typeof t.padding[0]=="number")e=[t.padding[0],t.padding[0]],o=[t.padding[1],t.padding[1]];else{if(t.padding=t.padding,t.padding[0].length!==2)throw new O(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${t.padding[0].length} array.`);if(e=t.padding[0],t.padding[1].length!==2)throw new O(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${t.padding[1].length} array.`);o=t.padding[1]}this.padding=[e,o]}this.inputSpec=[new te({ndim:4})]}computeOutputShape(t){t=At(t);let e,o;return this.dataFormat==="channelsFirst"?(t[2]!=null&&t[2]>=0?e=t[2]+this.padding[0][0]+this.padding[0][1]:e=null,t[3]!=null&&t[3]>=0?o=t[3]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],t[1],e,o]):(t[1]!=null&&t[1]>=0?e=t[1]+this.padding[0][0]+this.padding[0][1]:e=null,t[2]!=null&&t[2]>=0?o=t[2]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],e,o,t[3]])}call(t,e){return P(()=>m3(xt(t),this.padding,this.dataFormat))}getConfig(){let t={padding:this.padding,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};Hp.className="ZeroPadding2D";K.registerClass(Hp);function lh(r,t,e,o,n,s){return P(()=>{le(n),iy(s),mr(o),e==null&&(e=[1,1]),o==null&&(o="valid"),n==null&&(n=hr()),s==null&&(s="max"),r=gp(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=Ab(r,t,e,a):i=ab(r,t,e,a),n==="channelsFirst"&&(i=Ft(i,[0,3,1,2])),i})}function zk(r,t,e,o,n,s){return P(()=>{le(n),iy(s),mr(o),e==null&&(e=[1,1,1]),o==null&&(o="valid"),n==null&&(n=hr()),s==null&&(s="max"),r=Ny(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=Rb(r,t,e,a):i=lb(r,t,e,a),n==="channelsFirst"&&(i=Ft(i,[0,4,1,2,3])),i})}var oh=class extends vt{constructor(t){if(t.poolSize==null&&(t.poolSize=2),super(t),typeof t.poolSize=="number")this.poolSize=[t.poolSize];else if(Array.isArray(t.poolSize)&&t.poolSize.length===1&&typeof t.poolSize[0]=="number")this.poolSize=t.poolSize;else throw new O(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.poolSize)}`);if(Ce(this.poolSize,"poolSize"),t.strides==null)this.strides=this.poolSize;else if(typeof t.strides=="number")this.strides=[t.strides];else if(Array.isArray(t.strides)&&t.strides.length===1&&typeof t.strides[0]=="number")this.strides=t.strides;else throw new O(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.strides)}`);Ce(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,mr(this.padding),this.inputSpec=[new te({ndim:3})]}computeOutputShape(t){t=At(t);let e=wr(t[1],this.poolSize[0],this.padding,this.strides[0]);return[t[0],e,t[2]]}call(t,e){return P(()=>{this.invokeCallHook(t,e),t=Pn(xt(t),2);let o=this.poolingFunction(xt(t),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return On(o,[2])})}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides},e=super.getConfig();return Object.assign(t,e),t}},Kp=class extends oh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),lh(t,e,o,n,s,"max")}};Kp.className="MaxPooling1D";K.registerClass(Kp);var qp=class extends oh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),lh(t,e,o,n,s,"avg")}};qp.className="AveragePooling1D";K.registerClass(qp);var nh=class extends vt{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==2)throw new O(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides];Ce(this.poolSize,"poolSize"),Ce(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,le(this.dataFormat),mr(this.padding),this.inputSpec=[new te({ndim:4})]}computeOutputShape(t){t=At(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2];return e=wr(e,this.poolSize[0],this.padding,this.strides[0]),o=wr(o,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o]:[t[0],e,o,t[3]]}call(t,e){return P(()=>(this.invokeCallHook(t,e),this.poolingFunction(xt(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},jp=class extends nh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),lh(t,e,o,n,s,"max")}};jp.className="MaxPooling2D";K.registerClass(jp);var Xp=class extends nh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),lh(t,e,o,n,s,"avg")}};Xp.className="AveragePooling2D";K.registerClass(Xp);var sh=class extends vt{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==3)throw new O(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides,t.strides];Ce(this.poolSize,"poolSize"),Ce(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,le(this.dataFormat),mr(this.padding),this.inputSpec=[new te({ndim:5})]}computeOutputShape(t){t=At(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[4]:t[3];return e=wr(e,this.poolSize[0],this.padding,this.strides[0]),o=wr(o,this.poolSize[1],this.padding,this.strides[1]),n=wr(n,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o,n]:[t[0],e,o,n,t[4]]}call(t,e){return P(()=>(this.invokeCallHook(t,e),this.poolingFunction(xt(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},Yp=class extends sh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),zk(t,e,o,n,s,"max")}};Yp.className="MaxPooling3D";K.registerClass(Yp);var Zp=class extends sh{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return le(s),mr(n),zk(t,e,o,n,s,"avg")}};Zp.className="AveragePooling3D";K.registerClass(Zp);var ih=class extends vt{constructor(t){super(t),this.inputSpec=[new te({ndim:3})]}computeOutputShape(t){return[t[0],t[2]]}call(t,e){throw new Ct}},Jp=class extends ih{constructor(t){super(t||{})}call(t,e){return P(()=>{let o=xt(t);return we(o,1)})}};Jp.className="GlobalAveragePooling1D";K.registerClass(Jp);var Qp=class extends ih{constructor(t){super(t||{})}call(t,e){return P(()=>{let o=xt(t);return rr(o,1)})}};Qp.className="GlobalMaxPooling1D";K.registerClass(Qp);var ah=class extends vt{constructor(t){super(t),this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,le(this.dataFormat),this.inputSpec=[new te({ndim:4})]}computeOutputShape(t){return t=t,this.dataFormat==="channelsLast"?[t[0],t[3]]:[t[0],t[1]]}call(t,e){throw new Ct}getConfig(){let t={dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},tf=class extends ah{call(t,e){return P(()=>{let o=xt(t);return this.dataFormat==="channelsLast"?we(o,[1,2]):we(o,[2,3])})}};tf.className="GlobalAveragePooling2D";K.registerClass(tf);var ef=class extends ah{call(t,e){return P(()=>{let o=xt(t);return this.dataFormat==="channelsLast"?rr(o,[1,2]):rr(o,[2,3])})}};ef.className="GlobalMaxPooling2D";K.registerClass(ef);var ch=class extends vt{constructor(t){super(t),this.layer=t.layer}build(t){this.built=!0}get trainable(){return this.layer!=null?this.layer.trainable:!1}set trainable(t){this.layer!=null&&(this.layer.trainable=t)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(t){this.layer.setWeights(t)}getConfig(){let t={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},e=super.getConfig();return Object.assign(t,e),t}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(t)}static fromConfig(t,e,o={}){let n=e.layer,s=yr(n,o);delete e.layer;let i={layer:s};return Object.assign(i,e),new t(i)}},rf=class extends ch{constructor(t){super(t),this.supportsMasking=!0}build(t){if(t=At(t),t.length<3)throw new O(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(t)}`);this.inputSpec=[{shape:t}];let e=[t[0]].concat(t.slice(2));this.layer.built||(this.layer.build(e),this.layer.built=!0),super.build(t)}computeOutputShape(t){t=At(t);let e=[t[0]].concat(t.slice(2)),o=this.layer.computeOutputShape(e),n=t[1];return[o[0],n].concat(o.slice(1))}call(t,e){return P(()=>(t=xt(t),$y((i,a)=>[xt(this.layer.call(i,e)),[]],t,[],!1,null,null,!1,!0)[1]))}};rf.className="TimeDistributed";K.registerClass(rf);function d3(r){Zo(rI,"BidirectionalMergeMode",r)}var h3="concat",of=class extends ch{constructor(t){super(t);let e=t.layer.getConfig(),o={};o.className=t.layer.getClassName(),o.config=e,this.forwardLayer=yr(o),e.goBackwards=e.goBackwards!==!0;let n={};if(n.className=t.layer.getClassName(),n.config=e,this.backwardLayer=yr(n),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=t.mergeMode===void 0?h3:t.mergeMode,d3(this.mergeMode),t.weights)throw new Ct("weights support is not implemented for Bidirectional layer yet.");this._stateful=t.layer.stateful,this.returnSequences=t.layer.returnSequences,this.returnState=t.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=t.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(t){this._trainable=t,this.forwardLayer!=null&&(this.forwardLayer.trainable=t),this.backwardLayer!=null&&(this.backwardLayer.trainable=t)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(t){let e=t.length,o=Math.floor(e/2);this.forwardLayer.setWeights(t.slice(0,o)),this.backwardLayer.setWeights(t.slice(o))}computeOutputShape(t){let e=this.forwardLayer.computeOutputShape(t);Array.isArray(e)&&Array.isArray(e[0])||(e=[e]),e=e;let o,n,s;return this.returnState&&(s=e.slice(1)),o=e[0],o=o,this.mergeMode==="concat"?(o[o.length-1]*=2,n=[o]):this.mergeMode==null?n=[o,o.slice()]:n=[o],this.returnState?this.mergeMode==null?n.concat(s).concat(s.slice()):[o].concat(s).concat(s.slice()):Pe(n)}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=Ey(t,o,n,this.numConstants);if(t=s.inputs,o=s.initialState,n=s.constants,Array.isArray(t)&&(o=t.slice(1),t=t[0]),(o==null||o.length===0)&&n==null)return super.apply(t,e);let i=[],a=[];if(o!=null){let c=o.length;if(c%2>0)throw new O("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");e.initialState=o,i.push(...o);let u=o.map(p=>new te({shape:p.shape}));this.forwardLayer.stateSpec=u.slice(0,c/2),this.backwardLayer.stateSpec=u.slice(c/2),a.push(...u)}if(n!=null)throw new Ct("Support for constants in Bidirectional layers is not implemented yet.");let l=i[0]instanceof sr;for(let c of i)if(c instanceof sr!==l)throw new O("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(l){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let f=super.apply(c,e);return this.inputSpec=p,f}else return super.apply(t,e)}call(t,e){return P(()=>{let o=e.initialState,n,s;if(o==null)n=this.forwardLayer.call(t,e),s=this.backwardLayer.call(t,e);else{let l=o.slice(0,o.length/2),c=o.slice(o.length/2);n=this.forwardLayer.call(t,Object.assign(e,{initialState:l})),s=this.backwardLayer.call(t,Object.assign(e,{initialState:c}))}let i;this.returnState&&(Array.isArray(n)&&(i=n.slice(1).concat(s.slice(1))),n=n[0],s=s[0]),this.returnSequences&&(s=Gs(s,1));let a;return this.mergeMode==="concat"?a=Xl([n,s]):this.mergeMode==="sum"?a=X(n,s):this.mergeMode==="ave"?a=D(.5,X(n,s)):this.mergeMode==="mul"?a=D(n,s):this.mergeMode==null&&(a=[n,s]),this.returnState?this.mergeMode==null?a.concat(i):[a].concat(i):a})}resetStates(t){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(t){ko(this.forwardLayer.name,()=>{this.forwardLayer.build(t)}),ko(this.backwardLayer.name,()=>{this.backwardLayer.build(t)}),this.built=!0}computeMask(t,e){Array.isArray(e)&&(e=e[0]);let o;if(this.returnSequences?this.mergeMode==null?o=[e,e]:o=e:this.mergeMode==null?o=[null,null]:o=null,this.returnState){let s=this.forwardLayer.states.map(i=>null);return Array.isArray(o)?o.concat(s).concat(s):[o].concat(s).concat(s)}else return o}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(t),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(t)}getConfig(){let t={mergeMode:this.mergeMode},e=super.getConfig();return Object.assign(t,e),t}static fromConfig(t,e){let o=yr(e.layer);if(delete e.layer,e.numConstants!=null)throw new Ct("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");let n=e;return n.layer=o,new t(n)}};of.className="Bidirectional";K.registerClass(of);var nf=class extends vt{constructor(t){super(t),this.scale=t.scale,t.offset?this.offset=t.offset:this.offset=0}getConfig(){let t={scale:this.scale,offset:this.offset},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return P(()=>(t=xt(t),t.dtype!=="float32"&&(t=or(t,"float32")),X(D(t,this.scale),this.offset)))}};nf.className="Rescaling";K.registerClass(nf);var{resizeBilinear:g3,cropAndResize:x3}=zr,sf=class extends vt{constructor(t){super(t),this.height=t.height,this.width=t.width}centerCrop(t,e,o,n,s,i,a,l){return P(()=>{let c,u=!1,p=e/i,f=o/a,m=(n+e)/i,d=(s+o)/a,h=[p,f,m,d],g=[];t.rank===3?(u=!0,c=pr([t])):c=t;for(let v=0;v<c.shape[0];v++)g.push(h);let x=An(g,[g.length,4]),y=_n(0,g.length,1,"int32"),w=x3(c,x,y,[n,s],"nearest");return u?or(xt(eo(w)),l):or(w,l)})}upsize(t,e,o,n){return P(()=>{let s=g3(t,[e,o]);return or(s,n)})}call(t,e){return P(()=>{let o=xt(t),n=o.dtype,s=o.shape,i=s[s.length-3],a=s[s.length-2],l=0;i!==this.height&&(l=Math.floor((i-this.height)/2));let c=0;return a!==this.width&&(c=Math.floor((a-this.width)/2),c===0&&(c=1)),l>=0&&c>=0?this.centerCrop(o,l,c,this.height,this.width,i,a,n):this.upsize(t,this.height,this.width,n)})}getConfig(){let t={height:this.height,width:this.width},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=At(t);let e=t.length-3,o=t.length-2;return t[e]=this.height,t[o]=this.width,t}};sf.className="CenterCrop";K.registerClass(sf);function Bk(r,t,e,o){let n=xt(r);if(n.dtype!=="int32"&&(n=or(n,"int32")),t==="int")return n;let s=n.shape;if(n.rank===0&&(n=Fe(n,-1)),t==="oneHot"&&n.shape[n.shape.length-1]!==1&&(n=Fe(n,-1)),n.rank>2)throw new O(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${s} which would result in output rank ${n.rank}.`);let i=["multiHot","oneHot"].includes(t),a=n,l;if(typeof o<"u"&&t==="count"?l=_m(a,o,e,i):l=_m(a,[],e,i),t!=="tfIdf")return l;if(o)return D(l,o);throw new O("When outputMode is 'tfIdf', weights must be provided.")}var af=class extends vt{constructor(t){super(t),this.numTokens=t.numTokens,t.outputMode?this.outputMode=t.outputMode:this.outputMode="multiHot"}getConfig(){let t={numTokens:this.numTokens,outputMode:this.outputMode},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){return t=At(t),t==null?[this.numTokens]:this.outputMode==="oneHot"&&t[t.length-1]!==1?(t.push(this.numTokens),t):(t[t.length-1]=this.numTokens,t)}call(t,e){return P(()=>{t=xt(t),t.dtype!=="int32"&&(t=or(t,"int32"));let o;if(typeof e.countWeights<"u"){if(this.outputMode!=="count")throw new O(`countWeights is not used when outputMode !== count.
              Received countWeights=${e.countWeights}`);o=xt(e.countWeights)}let n=rr(t),s=Nl(t),i=ke(this.numTokens,n).bufferSync().get(0),a=Pr(s,0).bufferSync().get(0);if(!(i&&a))throw new O(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return Bk(t,this.outputMode,this.numTokens,o)})}};af.className="CategoryEncoding";K.registerClass(af);var y3=["bilinear","nearest"],Vk=new Set(y3),lf=class extends vt{constructor(t){if(super(t),this.height=t.height,this.width=t.width,t.interpolation)if(Vk.has(t.interpolation))this.interpolation=t.interpolation;else throw new O(`Invalid interpolation parameter: ${t.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!t.cropToAspectRatio}computeOutputShape(t){t=At(t);let e=t[2];return[this.height,this.width,e]}getConfig(){let t={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return P(()=>{let o=[this.height,this.width];if(this.interpolation==="bilinear")return zr.resizeBilinear(t,o,!this.cropToAspectRatio);if(this.interpolation==="nearest")return zr.resizeNearestNeighbor(t,o,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...Vk]} are supported`)})}};lf.className="Resizing";K.registerClass(lf);var cf=class{constructor(t){this.seed=t}next(){if(this.seed!==void 0)return this.seed++}};cf.className="RandomSeed";var uf=class extends vt{constructor(t){super(t),this.randomGenerator=new cf(t.seed)}getConfig(){let t={seed:this.randomGenerator.seed},e=super.getConfig();return Object.assign(t,e),t}};uf.className="BaseRandomLayer";var w3=["bilinear","nearest"],Gk=new Set(w3),pf=class extends uf{constructor(t){super(t);let{factor:e,interpolation:o="bilinear"}=t;if(this.factor=e,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new O(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new O(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new O(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(o)if(Gk.has(o))this.interpolation=o;else throw new O(`Invalid interpolation parameter: ${o} is not implemented`)}getConfig(){let t={factor:this.factor,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=At(t);let e=t[2];return[this.imgHeight,-1,e]}call(t,e){return P(()=>{let o=xt(t);this.imgHeight=o.shape[o.shape.length-3];let n=o.shape[o.shape.length-2];this.widthFactor=vo([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let s=this.widthFactor.dataSync()[0]*n;s=Math.round(s);let i=[this.imgHeight,s];switch(this.interpolation){case"bilinear":return zr.resizeBilinear(t,i);case"nearest":return zr.resizeNearestNeighbor(t,i);default:throw new Error(`Interpolation is ${this.interpolation}
          but only ${[...Gk]} are supported`)}})}};pf.className="RandomWidth";K.registerClass(pf);var ua={},uh={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function Uk(r,t){ua[r]=t}function Rr(r,t){if(!(r in ua)||t!=null){let o=N3(r,t);if(o!==null)ua[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=ua[r];return e==null||e.isContextLost()?(delete ua[r],Rr(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),ua[r])}function T3(r){if(!M().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function N3(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??T3(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete ua[r]},!1),M().getBool("SOFTWARE_WEBGL_ENABLED")&&(uh.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",uh)||e.getContext("experimental-webgl",uh):e.getContext("webgl2",uh)}var Zs;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Zs||(Zs={}));var Ze;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ze||(Ze={}));var We;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(We||(We={}));function pa(r,t){return[t,r]}function Wk(r,t){return r*t}function ff(r){let t=b.sizeFromShape(r),e=Math.ceil(t/4);return b.sizeToSquarishShape(e)}function tn(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function Hk(r,t){let[e,o]=tn(r,t);return e*o*4}function mf(r,t){let e=r,o,n,s,i,a,l,c,u,p,f;return M().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,i=e.RGBA32F,a=e.RED,c=4,u=1,p=e.HALF_FLOAT,f=e.FLOAT,l=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,i=e.RGBA,a=r.RGBA,c=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,f=r.FLOAT,l=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:l,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:f}}function mt(r,t){let e=t();return M().getBool("DEBUG")&&E3(r),e}function E3(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+R3(r,t))}var $3=596e-10,A3=65504;function Kk(r){return!!(M().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||$3<Math.abs(r)&&Math.abs(r)<A3)}function R3(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function df(r,t){return Un(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function qk(r,t){let e=Un(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(mt(r,()=>r.shaderSource(e,t)),mt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function jk(r,t){let e=Un(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(mt(r,()=>r.shaderSource(e,t)),mt(r,()=>r.compileShader(e)),M().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw _y(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var D3=/ERROR: [0-9]+:([0-9]+):/g;function _y(r,t){let e=D3.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,i=n.map((p,f)=>b.rightPad((f+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let l=i.slice(0,o-1),c=i.slice(o-1,o),u=i.slice(o);console.log(l.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(c[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function Xk(r){return Un(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function Yk(r,t){if(mt(r,()=>r.linkProgram(t)),!M().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function fh(r,t){if(mt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function Zk(r,t){let e=Un(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return mt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),mt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function Jk(r,t){let e=Un(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return mt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),mt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function Qk(r){return Un(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function t1(r,t){let e=M().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function e1(r){return Un(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function Oy(r,t,e,o,n,s,i){let a=r.getAttribLocation(t,e);return a===-1?!1:(mt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),mt(r,()=>r.vertexAttribPointer(a,n,r.FLOAT,!1,s,i)),mt(r,()=>r.enableVertexAttribArray(a)),!0)}function F3(r,t,e){O3(r,e),mt(r,()=>r.activeTexture(r.TEXTURE0+e)),mt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function r1(r,t,e){return Un(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function o1(r,t,e){return r.getUniformLocation(t,e)}function n1(r,t,e,o){mt(r,()=>F3(r,t,o)),mt(r,()=>r.uniform1i(e,o))}function mh(r,t,e){mt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),mt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function My(r,t){mt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),mt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function hf(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+_3(r,t))}function _3(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Un(r,t,e){let o=mt(r,()=>t());if(o==null)throw new Error(e);return o}function O3(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Js(r,t=2){return b.sizeFromShape(r.slice(0,r.length-t))}function Qs(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function gf(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Js(r),...Qs(r)]),t}function s1(r,t=!1){let e=M().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=M().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&M().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((a,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let n=b.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||i)if(t){let a=Js(r),l=2,c=2;r.length&&([l,c]=Qs(r)),n=a*(l/2)*(c/2),s=b.sizeToSquarishShape(n).map(u=>u*2)}else s=b.sizeToSquarishShape(n);return s}function ph(r){return r%2===0}function fa(r,t){if(r=r.slice(-2),t=t.slice(-2),b.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],o=t[t.length-1];if(e===o||ph(e)&&ph(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&ph(r[0])&&ph(t[0])}var Ry,Dy;function i1(r){if(Ry==null){let t=Rr(r);Ry=t.getParameter(t.MAX_TEXTURE_SIZE)}return Ry}function a1(r){if(Dy==null){let t=Rr(r);Dy=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,Dy)}function l1(r){if(r===0)return 0;let t,e=Rr(r);return Gr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Gr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Gr(r,t){return r.getExtension(t)!=null}function Ly(r){try{if(Rr(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function c1(r){if(r===0)return!1;let t=Rr(r);if(r===1){if(!Gr(t,"OES_texture_float"))return!1}else if(!Gr(t,"EXT_color_buffer_float"))return!1;return Fy(t)}function u1(r){if(r===0)return!1;let t=Rr(r);if(r===1){if(!Gr(t,"OES_texture_float")||!Gr(t,"WEBGL_color_buffer_float"))return!1}else{if(Gr(t,"EXT_color_buffer_float"))return Fy(t);let o="EXT_color_buffer_half_float";if(Gr(t,o)){let n=t.getExtension(o);return M3(t,n)}return!1}return Fy(t)}function Fy(r){let t=mf(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),i}function M3(r,t){let e=mf(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(i),a}function p1(r){return r!==2?!1:Rr(r).fenceSync!=null}function en(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var yt=M();yt.registerFlag("HAS_WEBGL",()=>yt.getNumber("WEBGL_VERSION")>0);yt.registerFlag("WEBGL_VERSION",()=>Ly(2)?2:Ly(1)?1:0);yt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);yt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>yt.get("WEBGL_VERSION")===2);yt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);yt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);yt.registerFlag("WEBGL_PACK",()=>yt.getBool("HAS_WEBGL"));yt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_CLIP",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_REDUCE",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_LAZILY_UNPACK",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_CONV_IM2COL",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>i1(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>a1(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=yt.getNumber("WEBGL_VERSION");return r===0?0:l1(r)});yt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>yt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Ms.isMobile());yt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>c1(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>yt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:yt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));yt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>u1(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>p1(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>yt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);yt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});yt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Ms.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});yt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);yt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);yt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);yt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);yt.registerFlag("WEBGL_EXP_CONV",()=>!1);yt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>yt.getBool("IS_TEST"));yt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);yt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);yt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);yt.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function de(){let r,t,e,o,n,s,i,a,l,c;return M().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=M().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",c=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",i="",a=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,c=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:l,defineRound:c}}function Ro(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / ${n}`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${i}; ${a};`}).join("")}function ma(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function L3(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function f1(r,t,e="index"){let o=r.map((s,i)=>i),n=L3(o,t);return n.map((s,i)=>{let a=`int ${r[i]} = ${e} / ${n[i]}`,l=i===n.length-1?`int ${r[i+1]} = ${e} - ${r[i]} * ${n[i]}`:`index -= ${r[i]} * ${n[i]}`;return`${a}; ${l};`}).join("")}function wc(r){let t=b.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function Cc(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var hh=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:m1}=I;function d1(r,t,e){let o=[];if(r.forEach(m=>{let d=b.sizeFromShape(m.shapeInfo.logicalShape);if(m.shapeInfo.isUniform?o.push(`uniform float ${m.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${m.name};`),o.push(`uniform int offset${m.name};`)),e.enableShapeUniforms){let{uniformShape:h}=gh(e.packedInputs,m.shapeInfo.logicalShape,m.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${m.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${m.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${m.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${m.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${m.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(m=>{o.push(`uniform ${m.type} ${m.name}${m.arrayIndex?`[${m.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(m=>P3(m,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),i=t.texShape,a=de(),l=V3(a),c,u,p=W3(a);return t.isPacked?(c=z3(t.logicalShape,i,e.enableShapeUniforms),u=U3(a)):(c=B3(t.logicalShape,i,e.enableShapeUniforms),u=G3(a)),e.packedInputs&&(p+=j3),[p,l,u,n,c,s,e.userCode].join(`
`)}function Ic(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return iB(r,t);case 1:return lB(r,t);case 2:return uB(r,t);case 3:return fB(r,t);case 4:return dB(r,t);case 5:return hB(r);case 6:return gB(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function h1(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return sB(r);case 1:return aB(r,t);case 2:return cB(r,t);case 3:return pB(r,t);default:return mB(r,t)}}function P3(r,t,e=!1,o){let n="";e?n+=h1(r,o):n+=Ic(r,o);let s=r.shapeInfo.logicalShape,i=t.logicalShape;return s.length<=i.length&&(e?n+=xB(r,t):n+=bB(r,t)),n}function z3(r,t,e){switch(r.length){case 0:return g1();case 1:return X3(r,t,e);case 2:return oB(r,t,e);case 3:return Z3(r,t,e);default:return Q3(r,t,e)}}function B3(r,t,e){switch(r.length){case 0:return g1();case 1:return Y3(r,t,e);case 2:return nB(r,t,e);case 3:return J3(r,t,e);case 4:return tB(r,t,e);case 5:return eB(r,t);case 6:return rB(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function V3(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function G3(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function U3(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function W3(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${H3}
    ${K3}
    ${q3}
  `}var H3=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,K3=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,q3=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,j3=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function g1(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function X3(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function Y3(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function Z3(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function J3(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${ma(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Ro(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function Q3(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),i=s,a="",l="b, r, c";for(let c=2;c<r.length-1;c++)i*=r[r.length-c-1],a=`
      int b${c} = index / ${i};
      index -= b${c} * ${i};
    `+a,l=`b${c}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${a}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${l});
    }
  `}function tB(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${ma(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Ro(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function eB(r,t){let e=Ro(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function rB(r,t){let e=Ro(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function oB(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function nB(r,t,e){return b.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function da(r){return`offset${r}`}function sB(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=de();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function iB(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=da(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${i});
      return sampleTexture(${e}, uv);
    }
  `;let[a,l]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${a}, ${l}, ${i});
      return sampleTexture(${e}, uv);
    }
  `}function aB(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=de();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let i=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function lB(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Sc(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=da(e);return i===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${a});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${a});
      return sampleTexture(${e}, uv);
    }
  `}function cB(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=s[0],a=s[1],l=de();if(s!=null&&b.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${l.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${a}.0, ${i}.0);

        return ${l.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `;let c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${c[0]}, ${c[1]}, row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `}function uB(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let f=s[0],m=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${m}.0, ${f}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:i,keptDims:a}=b.squeezeShape(e),l=i;if(l.length<e.length){let f=kc(r,l),m=["row","col"];return`
      ${Ic(f,t)}
      float ${n}(int row, int col) {
        return ${n}(${Tc(m,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Sc(r)}
      }
    `;let c=s[0],u=s[1],p=da(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
      return sampleTexture(${o}, uv);
    }
  `:c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${c}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function pB(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let f=e.slice(1),m=[1,2],d=kc(r,f),h=["b","row","col"];return`
        ${h1(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Tc(h,m)});
        }
      `}let a=de();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `;let l=i[0],c=i[1],u=Math.ceil(e[2]/2),p=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${c}, ${p}, ${u}, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `}function fB(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],i=e[2],{newShape:a,keptDims:l}=b.squeezeShape(e),c=a;if(c.length<e.length){let h=kc(r,c),g=["row","col","depth"];return`
        ${Ic(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Tc(g,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${Sc(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],f=u[1],m=r.shapeInfo.flatOffset;if(f===s&&m==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(f===i&&m==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=da(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${f}, index);
        return sampleTexture(${o}, uv);
      }
  `}function mB(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=de();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,i=s.length,a=r.shapeInfo.texShape,l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=l[0],u=l[1],p=Math.ceil(s[i-1]/2),f=p*Math.ceil(s[i-2]/2),m="int b, int row, int col",d=`b * ${f} + (row / 2) * ${p} + (col / 2)`;for(let h=2;h<i-1;h++)m=`int b${h}, `+m,f*=s[i-h-1],d=`b${h} * ${f} + `+d;return`
    vec4 ${o}(${m}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${e}, uv);
    }
  `}function dB(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],i=e[2]*s,a=e[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(e);if(l.length<e.length){let y=kc(r,l),C=["row","col","depth","depth2"];return`
      ${Ic(y,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Tc(C,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${Sc(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(m===a&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(m===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=da(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${f}, ${m}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function hB(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,i=t[2]*s,a=t[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(t);if(l.length<t.length){let h=kc(r,l),g=["row","col","depth","depth2","depth3"];return`
      ${Ic(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Tc(g,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${Sc(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1];if(m===a&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(m===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=da(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${f}, ${m}, index);
      return sampleTexture(${e}, uv);
    }
  `}function gB(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(t);if(n.length<t.length){let g=kc(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Ic(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Tc(x,s)});
      }
    `}let i=t[5],a=t[4]*i,l=t[3]*a,c=t[2]*l,u=t[1]*c;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${c}, ${l}, ${a})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${Sc(r)}
      }
    `;let p=r.shapeInfo.flatOffset,f=r.shapeInfo.texShape,m=f[0],d=f[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${l}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===i&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=da(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${l} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${h};
      vec2 uv = uvFromFlat(${m}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Sc(r){let t=r.name,e=b.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function xB(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=t.logicalShape.length,a=m1(r.shapeInfo.logicalShape,t.logicalShape),l=$t(i),c=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(y=>`coords.${p[y+c]} = 0;`).join(`
`);let f="";i<2&&s>0?f="coords":f=r.shapeInfo.logicalShape.map((y,C)=>`coords.${p[C+c]}`).join(", ");let m="return outputValue;",h=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)m=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)i===1?m=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:m=`
        return vec4(outputValue.x);
      `;else if(a.length){let y=s-2,C=s-1;a.indexOf(y)>-1&&a.indexOf(C)>-1?m="return vec4(outputValue.x);":a.indexOf(y)>-1?m="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(C)>-1&&(m="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${l} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${f});
      ${m}
    }
  `}function bB(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,i=r.shapeInfo.texShape,a=r.shapeInfo.logicalShape.length,l=t.logicalShape.length;if(!r.shapeInfo.isUniform&&a===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let c=$t(l),u=m1(r.shapeInfo.logicalShape,t.logicalShape),p=l-a,f,m=["x","y","z","w","u","v"];a===0?f="":l<2&&u.length>=1?f="coords = 0;":f=u.map(h=>`coords.${m[h+p]} = 0;`).join(`
`);let d="";return l<2&&a>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${m[g+p]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${f}
      return get${o}(${d});
    }
  `}function $t(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function gh(r,t,e){let{newShape:o,keptDims:n}=b.squeezeShape(t),s=t.length,i=r&&s===3&&t[0]===1,a=i?t.slice(1):o,l=!r&&s>1&&!b.arraysEqual(t,e)&&o.length<s||i;return{useSqueezeShape:l,uniformShape:l?a:t,keptDims:n}}function kc(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Tc(r,t){return t.map(e=>r[e]).join(", ")}function b1(r,t,e,o){let n=e.map((u,p)=>{let f={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(f.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:f}}),s=n.map(u=>u.shapeInfo),i={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},a=d1(n,i,t),l=jk(r.gl,a),c=r.createProgram(l);return M().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(c),Object.assign({program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i},Py(r,t,c)))}function Py(r,t,e){let o=[],n=[],s,i,a,l=null,c=null;c=r.getUniformLocation(e,"NAN",!1),M().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(e,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let f={name:p,uniform:r.getUniformLocation(e,p,u),offset:r.getUniformLocation(e,`offset${p}`,u)};t.enableShapeUniforms&&(f.shape=r.getUniformLocation(e,`${p}Shape`,u),f.texShape=r.getUniformLocation(e,`${p}TexShape`,u)),o.push(f)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",u),a=r.getUniformLocation(e,"outShapeStrides",u),i=r.getUniformLocation(e,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(r.getUniformLocation(e,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:l,nanLoc:c,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function x1(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],i=s.shape;if(!b.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(e.isUniform&&s.isUniform)return;let a=e.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(a,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${l} must match`)})}function y1(r,t,e,o,n){t.program.enableShapeUniforms||(x1(t.inShapeInfos,e),x1([t.outShapeInfo],[o]));let s=o.texData.texture,i=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),M().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let l=0;l<e.length;++l){let c=e[l],{uniform:u,offset:p,shape:f,texShape:m}=t.variablesLocations[l];if(f){let{uniformShape:d}=gh(t.program.packedInputs,c.shape,c.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(f,new Int32Array(d));break;case 2:r.gl.uniform2iv(f,new Int32Array(d));break;case 3:r.gl.uniform3iv(f,new Int32Array(d));break;case 4:r.gl.uniform4iv(f,new Int32Array(d));break;default:break}}if(m&&r.gl.uniform2i(m,c.texData.texShape[0],c.texData.texShape[1]),u!=null){if(c.isUniform){if(b.sizeFromShape(c.shape)<2)r.gl.uniform1f(u,c.uniformValues[0]);else{let d=c.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(u,d)}continue}c.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,u,l)}}let a=t.outShapeLocation;if(a)switch(o.shape.length){case 1:r.gl.uniform1iv(a,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(a,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(a,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(a,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let l=b.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let l=0;l<t.program.customUniforms.length;++l){let c=t.program.customUniforms[l],u=t.customUniformLocations[l],p=n[l];if(c.type==="float")r.gl.uniform1fv(u,p);else if(c.type==="vec2")r.gl.uniform2fv(u,p);else if(c.type==="vec3")r.gl.uniform3fv(u,p);else if(c.type==="vec4")r.gl.uniform4fv(u,p);else if(c.type==="int")r.gl.uniform1iv(u,p);else if(c.type==="ivec2")r.gl.uniform2iv(u,p);else if(c.type==="ivec3")r.gl.uniform3iv(u,p);else if(c.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}r.executeProgram()}function w1(r,t,e){let o="";t.concat(e).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:p}=gh(r.packedInputs,i.shape,l),f="",m="",d="";if(u.length===1&&r.packedInputs){let v=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];f=`${v[0]>1}_${v[1]>1}`}else if(u.length===2&&!r.packedInputs)m=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let v=b.computeStrides(u);d=`${v[0]===l[1]}_${v[v.length-1]===l[1]}`}let h=i.shape.length,g=u.length===2&&b.arraysEqual(i.shape,l),x=b.sizeFromShape(i.shape)===1,y=I.getBroadcastDims(i.shape,e.shape),C=!r.packedInputs&&h===e.shape.length&&b.arraysEqual(l,e.texData.texShape),w=r.packedInputs||u.length>2?"":`${l[0]>1}_${l[1]>1}`;o+=`${h}_${C}_${c?p:""}_${u.length}_${x}_${y}_${g}_${f}_${m}_${d}_${w}_${a}`}else{let l=i.isUniform?"uniform":i.texData.texShape;o+=`${i.shape}_${l}_${a}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${M().getNumber("WEBGL_VERSION")}`,s}function Yt(r){return M().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var xh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Zs.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=de();this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ma(["r","c","d"],t):Ro(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var bh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Zs.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=de();this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ma(["r","c","d"],t):Ro(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var yh=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Ze.DOWNLOAD;let e=de();this.outputShape=t,this.userCode=`
      ${hh}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var wh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ze.DOWNLOAD;let e=de();this.outputShape=t,this.userCode=`
      ${hh}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var CB={R:0,G:1,B:2,A:3},xf=class{constructor(t,e=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=de();this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<o.length;a++){let l=o[a];i+=`
          if(offset == ${a}) {
            result = values[${CB[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?Cc():wc(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${i}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Ch=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=de();this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let l=i*2+a;n+=`
          localCoords = coords;
          if(localCoords[2] + ${a} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${a};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?Cc():wc(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function C1(r){let t=de(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return qk(r,e)}function v1(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return Zk(r,t)}function I1(r){let t=new Uint16Array([0,1,2,2,1,3]);return Jk(r,t)}function bf(r,t,e,o,n,s){t1(t,e);let i=Qk(r),a=r.TEXTURE_2D;return mt(r,()=>r.bindTexture(a,i)),mt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),mt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),mt(r,()=>r.texParameteri(a,r.TEXTURE_MIN_FILTER,r.NEAREST)),mt(r,()=>r.texParameteri(a,r.TEXTURE_MAG_FILTER,r.NEAREST)),M().getNumber("WEBGL_VERSION")===1?mt(r,()=>r.texImage2D(a,0,o,t,e,0,n,s,null)):mt(r,()=>r.texStorage2D(a,1,o,t,e)),mt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[e,t]}}function zy(r){return r.internalFormatFloat}function S1(r,t,e,o){let[n,s]=pa(t,e);return bf(r,n,s,zy(o),o.textureFormatFloat,r.FLOAT)}function By(r){return r.internalFormatHalfFloat}function k1(r,t,e,o){let[n,s]=pa(t,e);return bf(r,n,s,By(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function Vy(r){return r.downloadTextureFormat}function T1(r,t,e,o){let[n,s]=pa(t,e);return bf(r,n,s,Vy(o),r.RGBA,r.UNSIGNED_BYTE)}function Gy(r){return r.internalFormatPackedFloat}function N1(r,t,e,o){let[n,s]=tn(t,e);return bf(r,n,s,Gy(o),r.RGBA,r.FLOAT)}function Uy(r){return r.internalFormatPackedHalfFloat}function E1(r,t,e,o){let[n,s]=tn(t,e);return bf(r,n,s,Uy(o),r.RGBA,o.textureTypeHalfFloat)}function $1(r,t,e){return mt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),Oy(r,t,"clipSpacePos",e,3,20,0)&&Oy(r,t,"uv",e,2,20,12)}function A1(r,t,e,o,n,s){mt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let i,a,l;n instanceof Uint8Array?(i=new Uint8Array(e*o*4),a=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(e*o*4),a=r.FLOAT,l=s.internalFormatPackedFloat),i.set(n),M().getNumber("WEBGL_VERSION")===2?mt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,a,i)):mt(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,e,o,0,r.RGBA,a,i)),mt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function R1(r,t,e){mt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?M().getNumber("WEBGL_VERSION")===2?mt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):mt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):M().getNumber("WEBGL_VERSION")===2?mt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):mt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),mt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function D1(r,t,e,o){let n=r.createBuffer();mt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let a=4*4*t*e;return mt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,a,r.STREAM_READ)),mt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),mt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function F1(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function _1(r,t,e,o){let[n,s]=pa(t,e),i=4,a=new Uint8Array(Wk(t*e,i));return mt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function O1(r,t,e,o,n,s,i,a){let l=r,c=new Float32Array(Hk(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,t),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,c),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),c}function M1(r,t,e){let o=new Float32Array(t*e*4);return mt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var Nc=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=M().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,Uk(e,t)):this.gl=Rr(e),t=this.gl,M().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>mt(s,()=>s.createVertexArray()),this.bindVertexArray=i=>mt(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>mt(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>mt(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>mt(t,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>mt(t,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>mt(t,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>mt(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),M().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=df(this.gl,s),Gr(this.gl,i))this.textureHalfFloatExtension=df(this.gl,i);else if(M().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Gr(this.gl,n))this.colorBufferHalfFloatExtension=df(this.gl,n);else if(M().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Gr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Gr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=v1(this.gl),this.indexBuffer=I1(this.gl),this.framebuffer=e1(this.gl),this.textureConfig=mf(this.gl,this.textureHalfFloatExtension)}get debug(){return M().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;mt(t,()=>t.finish()),mt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),mt(t,()=>t.deleteFramebuffer(this.framebuffer)),mt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),mt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),mt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),S1(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),k1(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),T1(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),R1(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),A1(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),E1(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),N1(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(My(this.gl,this.framebuffer),this.outputTexture=null),mt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>_1(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,i){return O1(this.gl,t,e,o,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return F1(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=D1(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(M().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},e=s}else M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>M1(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=C1(e));let o=Xk(e);mt(e,()=>e.attachShader(o,this.vertexShader)),mt(e,()=>e.attachShader(o,t)),Yk(e,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&fh(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;mt(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),$1(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(mt(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&fh(this.gl,this.program),mt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?r1(this.gl,t,e):o1(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),mt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),n1(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=tn(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&fh(this.gl,this.program),hf(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}mt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),mt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=df(this.gl,M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=IB(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in M().platform&&(o=M().platform.setTimeoutCustom.bind(M().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),mh(this.gl,t,this.framebuffer),this.debug&&hf(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(mh(this.gl,this.outputTexture,this.framebuffer),this.debug&&hf(this.gl)):My(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;mh(n,t,this.framebuffer),this.debug&&hf(n),this.outputTexture=t,mt(n,()=>n.viewport(0,0,e,o)),mt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),mt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function IB(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var ww={};Wr(ww,{addImpl:()=>Ky,bincountImpl:()=>Ac,bincountReduceImpl:()=>vh,bitwiseAndImpl:()=>qy,castImpl:()=>Hy,ceilImpl:()=>jy,concatImpl:()=>Ih,equalImpl:()=>Xy,expImpl:()=>Zy,expm1Impl:()=>Qy,floorDivImpl:()=>ew,floorImpl:()=>tw,gatherNdImpl:()=>Sh,gatherV2Impl:()=>kh,greaterEqualImpl:()=>ow,greaterImpl:()=>rw,lessEqualImpl:()=>sw,lessImpl:()=>nw,linSpaceImpl:()=>Th,logImpl:()=>iw,maxImpl:()=>Nh,maximumImpl:()=>aw,minimumImpl:()=>lw,multiplyImpl:()=>yf,negImpl:()=>cw,notEqualImpl:()=>uw,prodImpl:()=>pw,raggedGatherImpl:()=>Eh,raggedRangeImpl:()=>$h,raggedTensorToTensorImpl:()=>Ah,rangeImpl:()=>Rh,rsqrtImpl:()=>mw,scatterImpl:()=>Do,sigmoidImpl:()=>mT,simpleAbsImpl:()=>Wy,sliceImpl:()=>hw,sparseFillEmptyRowsImpl:()=>Dh,sparseReshapeImpl:()=>Fh,sparseSegmentReductionImpl:()=>Dc,sqrtImpl:()=>gT,squaredDifferenceImpl:()=>gw,staticRegexReplaceImpl:()=>xw,stridedSliceImpl:()=>_h,stringNGramsImpl:()=>Oh,stringSplitImpl:()=>Mh,stringToHashBucketFastImpl:()=>Lh,subImpl:()=>yw,tileImpl:()=>Ph,topKImpl:()=>zh,transposeImpl:()=>Rc,uniqueImpl:()=>Bh});function Z(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function Wy(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var SB=r=>{let{x:t}=r.inputs,e=r.backend;Z(t,"abs");let o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=Wy(n),e.makeOutput(o,t.shape,t.dtype)},L1={kernelName:"Abs",backendName:"cpu",kernelFunc:SB};function Ot(r){return(t,e,o,n,s)=>{let i=I.assertAndGetBroadcastShape(t,e),a=i.length,l=b.computeStrides(i),c=b.sizeFromShape(i),u=b.getTypedArrayFromDType(s,c),p=t.length,f=e.length,m=b.computeStrides(t),d=b.computeStrides(e),h=I.getBroadcastDims(t,i),g=I.getBroadcastDims(e,i);if(h.length+g.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let y=b.indexToLoc(x,a,l),C=y.slice(-p);h.forEach(E=>C[E]=0);let w=b.locToIndex(C,p,m),v=y.slice(-f);g.forEach(E=>v[E]=0);let S=b.locToIndex(v,f,d);u[x]=r(o[w],n[S])}return[u,i]}}function Oe(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=e.makeTensorInfo(o.shape,"complex64"),l=e.data.get(a.dataId);return l.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",i)},a}var P1={kernelName:_a,backendName:"cpu",kernelFunc:Oe};function Ec(r,t,e="float32"){if(e==="complex64"){let n=Ec(r,t,"float32"),s=Ec(r,t,"float32");return Oe({inputs:{real:n,imag:s},backend:r})}let o=b.makeZerosTypedArray(b.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function Je(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var z1={kernelName:Po,backendName:"cpu",kernelFunc:Je};function po(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var B1={kernelName:nl,backendName:"cpu",kernelFunc:po};function Hy(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=b.toTypedArray([0],e),[s,i]=Ot((a,l)=>a!==l?1:0)(t,[],r,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function fo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Je({inputs:{x:n},backend:e});let u=Ec(e,n.shape,n.dtype),p=fo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),f=Oe({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),f}if(n.dtype==="complex64"){let u=po({inputs:{input:n},backend:e}),p=fo({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!b.hasEncodingLoss(n.dtype,s)){let u=Je({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=e.data.get(n.dataId).values,[a,l,c]=Hy(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}var V1={kernelName:Lo,backendName:"cpu",kernelFunc:fo};function Pt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;Z([i,a],r);let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=i.dtype==="string"?I.fromUint8ToStringArray(c):c,f=i.dtype==="string"?I.fromUint8ToStringArray(u):u,m=o||i.dtype,[d,h]=t(i.shape,a.shape,p,f,m);return l.makeTensorInfo(h,m,d)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let c=fo({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),u=l.data.get(c.dataId),p=u.complexTensorInfos.real,f=u.complexTensorInfos.imag,m=l.data.get(p.dataId).values,d=l.data.get(f.dataId).values,h=fo({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),g=l.data.get(h.dataId),x=g.complexTensorInfos.real,y=g.complexTensorInfos.imag,C=l.data.get(x.dataId).values,w=l.data.get(y.dataId).values,[v,S,E]=e(i.shape,a.shape,m,d,C,w),A=l.makeTensorInfo(E,"float32",v),F=l.makeTensorInfo(E,"float32",S),_=Oe({inputs:{real:A,imag:F},backend:l});return l.disposeIntermediateTensorInfo(c),l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(A),l.disposeIntermediateTensorInfo(F),_}else{let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=o||i.dtype,[f,m]=t(i.shape,a.shape,c,u,p);return l.makeTensorInfo(m,p,f)}}}function $c(r){return(t,e,o,n,s,i)=>{let a=I.assertAndGetBroadcastShape(t,e),l=b.sizeFromShape(a),c=a.length,u=b.computeStrides(a),p=b.getTypedArrayFromDType("float32",l),f=b.getTypedArrayFromDType("float32",l),m=I.getBroadcastDims(t,a),d=I.getBroadcastDims(e,a),h=I.mergeRealAndImagArrays(o,n),g=I.mergeRealAndImagArrays(s,i),x=t.length,y=b.computeStrides(t),C=e.length,w=b.computeStrides(e);if(m.length+d.length===0)for(let v=0;v<p.length;v++){let S=v%h.length,E=v%g.length,A=r(h[S*2],h[S*2+1],g[E*2],g[E*2+1]);p[v]=A.real,f[v]=A.imag}else for(let v=0;v<p.length;v++){let S=b.indexToLoc(v,c,u),E=S.slice(-x);m.forEach(B=>E[B]=0);let A=b.locToIndex(E,x,y),F=S.slice(-C);d.forEach(B=>F[B]=0);let _=b.locToIndex(F,C,w),z=r(h[A*2],h[A*2+1],g[_*2],g[_*2+1]);p[v]=z.real,f[v]=z.imag}return[p,f,a]}}var Ky=Ot(((r,t)=>r+t)),kB=$c(((r,t,e,o)=>({real:r+e,imag:t+o}))),rn=Pt("Add",Ky,kB),G1={kernelName:"Add",backendName:"cpu",kernelFunc:rn};function Ac(r,t,e,o,n){let s=b.sizeFromShape(o),i=b.makeZerosTypedArray(n,e);for(let a=0;a<r.length;a++){let l=r[a];if(l<0)throw new Error("Input x must be non-negative!");l>=n||(s>0?i[l]+=t[a]:i[l]+=1)}return i}function vh(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],i=gt([n,e],t.dtype);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=r.get(a,l);if(c<0)throw new Error("Input x must be non-negative!");c>=e||(o?i.set(1,a,c):t.size>0?i.set(i.get(a,c)+t.get(a,l),a,c):i.set(i.get(a,c)+1,a,c))}return i}var qy=Ot(((r,t)=>r&t)),TB=Pt(jc,qy),U1={kernelName:jc,backendName:"cpu",kernelFunc:TB};function Be(r){return(t,e,o)=>{let n=b.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function St(r,t,e){let o=Be(t);return Cr(r,o,e)}function Cr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:i}=o;Z(i,r);let a=s,l=a.data.get(i.dataId).values,c;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");c=I.fromUint8ToStringArray(l)}else c=l;let u=e||i.dtype,p=t(c,u,n);return a.makeTensorInfo(i.shape,u,p)}}var jy=Be(r=>Math.ceil(r)),NB=Cr(xi,jy),W1={kernelName:xi,backendName:"cpu",kernelFunc:NB};function Ih(r,t,e,o){let n=b.getArrayFromDType(e,b.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(i=>{let a=b.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;r.forEach(i=>{let a=e==="string"?I.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let c=0;c<i.shape[0];++c){let u=c*t[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[l++]}s+=i.shape[1]})}return n}var Xy=Ot((r,t)=>r===t?1:0),Yy=Pt(bi,Xy,null,"bool"),H1={kernelName:bi,backendName:"cpu",kernelFunc:Yy};var Zy=Be(r=>Math.exp(r)),Jy=Cr("Exp",Zy,"float32"),K1={kernelName:"Exp",backendName:"cpu",kernelFunc:Jy};var Qy=Be(r=>Math.expm1(r)),EB=Cr(yi,Qy),q1={kernelName:yi,backendName:"cpu",kernelFunc:EB};var tw=Be(r=>Math.floor(r)),$B=Cr(un,tw),j1={kernelName:un,backendName:"cpu",kernelFunc:$B};var ew=Ot((r,t)=>Math.floor(r/t)),AB=Pt(pn,ew,null,"int32"),X1={kernelName:pn,backendName:"cpu",kernelFunc:AB};function Sh(r,t,e,o,n,s,i,a,l){let c=gt([o,s],e);for(let u=0;u<o;u++){let p=[],f=0;for(let m=0;m<n;m++){let d=r[u*n+m];f+=d*i[m],p.push(d)}if(f<0||f>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let m=0;m<s;m++)c.values[u*s+m]=t.get(...t.indexToLoc(f*s+m))}return c}function kh(r,t,e){let o=gt(e,r.dtype);for(let n=0;n<o.size;++n){let i=o.indexToLoc(n).slice(),a=i[0],l=i[2],c=t.locToIndex([a,l]);i[2]=t.values[c];let u=r.locToIndex(i);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var rw=Ot((r,t)=>r>t?1:0),RB=Pt(wi,rw,null,"bool"),Y1={kernelName:wi,backendName:"cpu",kernelFunc:RB};var ow=Ot((r,t)=>r>=t?1:0),DB=Pt(fn,ow,null,"bool"),Z1={kernelName:fn,backendName:"cpu",kernelFunc:DB};var nw=Ot((r,t)=>r<t?1:0),FB=Pt(Si,nw,null,"bool"),J1={kernelName:Si,backendName:"cpu",kernelFunc:FB};var sw=Ot((r,t)=>r<=t?1:0),_B=Pt(ki,sw,null,"bool"),Q1={kernelName:ki,backendName:"cpu",kernelFunc:_B};function Th(r,t,e){let o=(t-r)/(e-1),n=b.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var iw=Be(r=>Math.log(r)),OB=Cr("Log",iw),tT={kernelName:"Log",backendName:"cpu",kernelFunc:OB};function Nh(r,t,e,o){let n=b.getTypedArrayFromDType(o,b.sizeFromShape(e));for(let s=0;s<n.length;++s){let i=s*t,a=r[i];for(let l=0;l<t;++l){let c=r[i+l];(Number.isNaN(c)||c>a)&&(a=c)}n[s]=a}return n}var aw=Ot(((r,t)=>Math.max(r,t))),MB=Pt(dn,aw),eT={kernelName:dn,backendName:"cpu",kernelFunc:MB};var lw=Ot(((r,t)=>Math.min(r,t))),LB=Pt(hn,lw),rT={kernelName:hn,backendName:"cpu",kernelFunc:LB};var yf=Ot(((r,t)=>r*t)),PB=$c(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),ha=Pt(gn,yf,PB),oT={kernelName:gn,backendName:"cpu",kernelFunc:ha};function cw(r,t,e){let o=b.createScalarValue(-1,e);return yf([],t,o,r,e)}function zB(r){let{inputs:t,backend:e}=r,{x:o}=t;Z(o,"neg");let n=e.data.get(o.dataId).values,[s,i]=cw(n,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,s)}var nT={kernelName:"Neg",backendName:"cpu",kernelFunc:zB};var uw=Ot(((r,t)=>r!==t?1:0)),BB=Pt(Ei,uw,null,"bool"),sT={kernelName:Ei,backendName:"cpu",kernelFunc:BB};function Rc(r,t,e,o,n){let s=t.length,i=b.sizeFromShape(t),a=b.computeStrides(t),l=b.computeStrides(n),c=b.getTypedArrayFromDType(e,b.sizeFromShape(n));for(let u=0;u<i;++u){let p=b.indexToLoc(u,s,a),f=new Array(p.length);for(let d=0;d<f.length;d++)f[d]=p[o[d]];let m=b.locToIndex(f,s,l);c[m]=r[u]}return c}function he(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;Z(n,"transpose");let i=n.shape.length,a=new Array(i);for(let p=0;p<a.length;p++)a[p]=n.shape[s[p]];let l=o.data.get(n.dataId).values,c=Rc(l,n.shape,n.dtype,s,a);return{dataId:o.write(c,a,n.dtype),shape:a,dtype:n.dtype}}var iT={kernelName:Bo,backendName:"cpu",kernelFunc:he};function pw(r,t,e,o){let[n,s]=I.computeOutAndReduceShapes(r,o),i=Te(t,"int32"),a=b.makeZerosTypedArray(b.sizeFromShape(n),i),l=b.sizeFromShape(s);for(let c=0;c<a.length;++c){let u=c*l,p=1;for(let f=0;f<l;++f)p*=e[u+f];a[c]=p}return{outVals:a,outShape:n,outDtype:i}}function VB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;Z(n,"prod");let a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=I.getAxesPermutation(l,a),u=l,p=n,f=[];c!=null&&(p=he({inputs:{x:n},backend:e,attrs:{perm:c}}),f.push(p),u=I.getInnerMostAxes(u.length,a));let m=e.data.get(p.dataId).values,{outVals:d,outShape:h,outDtype:g}=pw(p.shape,p.dtype,m,u),x=h;return i&&(x=I.expandShapeToKeepDim(h,l)),f.forEach(y=>e.disposeIntermediateTensorInfo(y)),e.makeTensorInfo(x,g,d)}var aT={kernelName:rl,backendName:"cpu",kernelFunc:VB};function GB(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=b.indexToLoc(n,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function UB(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function WB(r,t,e,o){let n=[],s=0,i=t.length-1+e.length,a=new Array(i).fill(null).map(()=>[0]);UB(e,o);let l=1;for(let c=0;c<t.length-1;++c){l*=t[c];let u=t[c+1];for(let p=1;p<l+1;++p)a[c].push(p*u)}for(let c=0;c<r.length;++c){let u=r[c],p=r[c]+1;for(let f=0;f<e.length;++f){let m=e[f],d=f+t.length-1;if(d>=0){let h=a[d],g=h[h.length-1]-m[u];for(let x=u;x<p;++x)a[d].push(m[x+1]+g)}u=m[u],p=m[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function HB(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=b.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,i)=>n[i]=s)}return t}function lT(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function KB(r,t,e,o,n,s){let i=lT(t,2)[1],a=lT(s,2)[1],l=0;for(let c of e)for(let u=c[0];u<c[1];++u){for(let p=0;p<o;++p)n[l*a+p]=r[u*i+p];++l}}function qB(r,t,e,o,n){let s=t.slice();s[0]=n;let i=b.getArrayFromDType(e,b.sizeFromShape(s)),a=r.length,l=a===0?0:a/t[0];return KB(r,t,o,l,i,s),[i,s]}function Eh(r,t,e,o,n,s,i,a){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let l=t[0][0]-1;if(GB(s,i,l),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:p,numValues:f}=WB(s,i,r,c),m=HB(u),d=qB(e,o,n,p,f);return[m,d[0],d[1]]}var cT=2147483647;function $h(r,t,e,o,n,s,i){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=t.length===0,l=n.length===0,c=i.length===0,u=[];a||u.push(t[0]),l||u.push(n[0]),c||u.push(i[0]);for(let g=1;g<u.length;++g)if(u[g]!==u[g-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],f=b.getArrayFromDType("int32",p+1);f[0]=0;for(let g=0;g<p;++g){let x=a?r[0]:r[g],y=l?o[0]:o[g],C=c?s[0]:s[g];if(C===0)throw new Error("Requires delta != 0");let w;if(C>0&&y<x||C<0&&y>x)w=0;else if(w=Math.ceil(Math.abs((y-x)/C)),w>cT)throw new Error(`Requires ((limit - start) / delta) <= ${cT}`);f[g+1]=f[g]+w}let m=f[p],d=b.getArrayFromDType(e,m),h=0;for(let g=0;g<p;++g){let x=f[g+1]-f[g],y=a?r[0]:r[g],C=c?s[0]:s[g];for(let w=0;w<x;++w)d[h++]=y,y+=C}return[f,d]}var mo=I.RowPartitionType,fw=class r{constructor(t,e,o,n,s,i,a,l,c,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=l,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=I.getRowPartitionTypesHelper(u),this.raggedRank=I.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===mo.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===mo.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case mo.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case mo.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${mo[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let i=1;i<e;++i){let a=t[i];a!==n&&(n=a,s=Math.max(i-o,s),o=i)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return pT(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;I.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=I.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);i[0]<0&&(i[0]=t);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],i=0;for(let a=0;a<n;++a,i+=e)s.push(i);for(let a=n;a<t;++a)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,i=[];for(let a=0;a<s-1;++a){let l=t[a+1]-t[a],c=Math.min(n,l),u=e[a];u===-1&&(c=0);for(let p=0;p<c;++p)i.push(u),u+=o;for(let p=0;p<l-c;++p)i.push(-1)}if(s>0&&i.length!==t[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,i=[];if(s===0)return[];let a=0,l=t[0];if(l>=e.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${e.length}`);let c=e[l];i.push(c);for(let u=1;u<s;++u){let p=t[u];if(p===l)c>=0&&(++a,a<n?c+=o:c=-1);else{if(a=0,l=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);c=e[p]}i.push(c)}if(i.length!==t.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),i=this.getRowPartitionTypeByDimension(t);switch(i){case mo.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case mo.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${mo[i]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case mo.FIRST_DIM_SIZE:return t[0];case mo.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case mo.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${mo[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let l=n.length-2;l>=0;--l)n[l]=n[l+1]*o[l+1];let s=pT(o,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*o[0]>0){let l=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)l=this.calculateOutputIndex(c-1,l,n[c],o[c]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,i=o,a=n.slice();a=a.slice(t+1);let l=b.sizeFromShape(a),c=e.length,u=this.defaultValue;if(u.length!==l&&u.length!==1){let d=this.defaultValueShape;P(()=>{let h=L(u,d);u=Wi(h,a).dataSync()})}let p=0,f=0,m=0;for(let d=0;d<=c;++d){let h=d<c?e[d]:-1;if(h===m){++m;continue}if(f<m){let g=s.subarray(p*l),x=i.subarray(f*l),y=(m-f)*l;uT(x,g,y)}if(d>=c){let g=o.length;h=Math.floor(g/l)}if(h>m)if(this.defaultValue.length===1)i.subarray(m*l,h*l).fill(this.defaultValue[0]),m=h;else for(;h>m;){let g=i.slice(m*l);uT(g,u,l),++m}h<0?(p=d+1,f=m):(p=d,f=m,m=f+1)}}};function uT(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function pT(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function Ah(r,t,e,o,n,s,i,a,l,c){return new fw(r,t,e,o,n,s,i,a,l,c).compute()}function Rh(r,t,e,o){let n=r===t,s=r<t&&e<0,i=t<r&&e>1;if(n||s||i)return b.makeZerosTypedArray(0,o);let a=Math.abs(Math.ceil((t-r)/e)),l=b.makeZerosTypedArray(a,o);t<r&&e===1&&(e=-1),l[0]=r;for(let c=1;c<l.length;c++)l[c]=l[c-1]+e;return l}var mw=Be(r=>1/Math.sqrt(r)),jB=Cr(wn,mw),fT={kernelName:wn,backendName:"cpu",kernelFunc:jB};function Do(r,t,e,o,n,s,i,a,l,c){let u=[o/n,n],p=r.values,f=t.values;if(o===0)return gt(e,t.dtype);let m=l instanceof jt?l:gt(u,t.dtype);typeof l=="string"||typeof l=="number"?m.values.fill(l):typeof l=="boolean"&&m.values.fill(+l);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<i;x++){let y=p[d*i+x];h.push(y),g+=y*a[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)c?m.values[g*n+x]+=f[d*n+x]:m.values[g*n+x]=t.rank===0?f[0]:f[d*n+x]}return m}var mT=Be(r=>1/(1+Math.exp(-r))),dw=St(In,r=>1/(1+Math.exp(-r))),dT={kernelName:In,backendName:"cpu",kernelFunc:dw};function hw(r,t,e,o,n){let s=Le.isSliceContinous(o,t,e),i=b.sizeFromShape(e),a=b.computeStrides(o);if(s){let p=Le.computeFlatOffset(t,a);return n==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=n==="string"?I.fromUint8ToStringArray(r):r,c=gt(o,n,l),u=gt(e,n);for(let p=0;p<u.size;++p){let f=u.indexToLoc(p),m=f.map((d,h)=>d+t[h]);u.set(c.get(...m),...f)}return n==="string"?I.fromStringArrayToUint8(u.values):u.values}function ho(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o;Z(n,"slice");let[a,l]=Le.parseSliceParams(n,s,i);Le.assertParamsValid(n,a,l);let c=e.data.get(n.dataId).values,u=hw(c,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,u)}var hT={kernelName:Ts,backendName:"cpu",kernelFunc:ho};function Dh(r,t,e,o,n,s,i){let a=t[0],l=s[0],c=new Array(l),u=new Array(a),p=t[1];if(l===0){if(a!==0)throw new Error(I.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let g=b.getArrayFromDType(e,0),x=b.getArrayFromDType(n,0);return[g,[0,p],x,c,u]}let f=!0,m=0,d=new Array(l).fill(0);for(let g=0;g<a;++g){let x=r[g*p];if(x<0)throw new Error(I.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=l)throw new Error(I.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,l));++d[x],f=f&&x>=m,m=x}let h=!0;for(let g=0;g<l;++g){let x=d[g]===0;c[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&f){let g=r,x=o;for(let y=0;y<a;++y)u[y]=y;return[g,[a,p],x,c,u]}else{let g=d[l-1],x=b.getArrayFromDType(e,g*p),y=b.getArrayFromDType(n,g),C=new Array(l).fill(0);for(let w=0;w<a;++w){let v=r[w*p],S=C[v],E=(v===0?0:d[v-1])+S;C[v]++;for(let A=0;A<p;++A)x[E*p+A]=r[w*p+A];y[E]=o[w],u[w]=E}for(let w=0;w<l;++w)if(C[w]===0){let S=w===0?0:d[w-1];x[S*p+0]=w;for(let E=1;E<p;++E)x[S*p+E]=0;y[S]=i}return[x,[g,p],y,c,u]}}function Fh(r,t,e,o,n){let s=b.sizeFromShape(o),i=t[0],a=n.length,l=[],c=1,u=-1;for(let g=0;g<a;++g){let x=n[g];if(x===-1){if(u!==-1)throw new Error(I.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,g));u=g,l.push(1)}else{if(x<0)throw new Error(I.getSparseReshapeNegativeOutputDimErrorMessage(g,x));c*=x,l.push(x)}}if(u!==-1){if(c<=0)throw new Error(I.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/c);if(c*g!==s)throw new Error(I.getSparseReshapeInputOutputMultipleErrorMessage(o,l));l[u]=g}if(b.sizeFromShape(l)!==s)throw new Error(I.getSparseReshapeInputOutputMismatchErrorMessage(o,l));let f=o.length,m=[];if(f>0){m[f-1]=1;for(let g=f-2;g>=0;--g)m[g]=m[g+1]*o[g+1]}let d=[];if(a>0){d[a-1]=1;for(let g=a-2;g>=0;--g)d[g]=d[g+1]*l[g+1]}let h=b.getArrayFromDType(e,i*a);for(let g=0;g<i;++g){let x=0;for(let y=0;y<f;++y)x+=r[g*f+y]*m[y];for(let y=0;y<a;++y)h[g*a+y]=Math.trunc(x/d[y]),x%=d[y]}return[h,[i,a],l]}function Dc(r,t,e,o,n,s=!1,i=0){let a=o.length,l=[t[0],r.length/t[0]],c=l[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let f=t.slice();f[0]=p;let m=f.reduce((C,w)=>C*w,1),d=b.getArrayFromDType(e,m);if(a===0)return p>0&&d.fill(i),[d,f];if(p<=0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,y=n[h];for(;;){let C=0;if(g<a){if(C=n[g],y===C){++g;continue}if(y>=C)throw new Error(I.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(y<0||y>=p)throw new Error(I.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(y,p));y>x&&d.fill(i,x*c,y*c);for(let w=h;w<g;++w){let v=o[w];if(v<0||v>=l[0])throw new Error(I.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w,o[w],l[0]));for(let S=0;S<c;S++)d[y*c+S]+=r[v*c+S]}if(s)for(let w=0;w<c;w++)d[y*c+w]/=g-h;if(h=g,++g,x=y+1,y=C,g>a)break}return x<p&&d.fill(i,x*c,p*c),[d,f]}var gT=Be(r=>Math.sqrt(r)),XB=St(kn,r=>Math.sqrt(r)),xT={kernelName:kn,backendName:"cpu",kernelFunc:XB};var gw=Ot(((r,t)=>{let e=r-t;return e*e})),YB=Pt(Ri,gw),bT={kernelName:Ri,backendName:"cpu",kernelFunc:YB};var xw=Be((r,t)=>{let{pattern:e,replaceGlobal:o,rewrite:n}=t;return r.replace(new RegExp(e,o?"g":""),n)}),ZB=Cr(Qc,xw),yT={kernelName:Qc,backendName:"cpu",kernelFunc:ZB};function _h(r,t,e,o){let n=gt(r,t.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let l=0;l<a.length;l++)a[l]=i[l]*e[l]+o[l];n.set(t.get(...a),...i)}return n}var bw=class{constructor(t,e,o,n,s,i){this.separator=b.encodeString(t),this.nGramWidths=e,this.leftPad=b.encodeString(o),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,i){for(let a=0;a<s;++a){let l=this.getPadWidth(i),c=Math.max(0,l-a),u=Math.max(0,l-(s-(a+1))),p=i-(c+u),f=e+(c>0?0:a-l),m=0;m+=c*this.leftPad.length;for(let y=0;y<p;++y)m+=t[f+y].length;m+=u*this.rightPad.length;let d=c+u+p-1;m+=d*this.separator.length,o[n+a]=new Uint8Array(m);let h=o[n+a],g=0,x=y=>y.forEach(C=>h[g++]=C);for(let y=0;y<c;++y)x(this.leftPad),x(this.separator);for(let y=0;y<p-1;++y)x(t[f+y]),x(this.separator);if(p>0){x(t[f+p-1]);for(let y=0;y<u;++y)x(this.separator),x(this.rightPad)}else{for(let y=0;y<u-1;++y)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let l=e[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let c=1;c<n;++c){let u=e[c]>=l;if(u=u&&e[c]<=o,!u)throw new Error(`Invalid split value ${e[c]}, must be in [${l}, ${o}]`);l=e[c]}if(l!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${l}`)}let s=n-1,i=b.getArrayFromDType("int32",n);if(o===0||n===0){let l=new Array(o);for(let c=0;c<=s;++c)i[c]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let c=e[l]-e[l-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(c,p)}),this.preserveShort&&c>0&&u===0&&(u=1),i[l]=i[l-1]+u}let a=new Array(i[s]);for(let l=0;l<s;++l){let c=e[l],u=i[l];if(this.nGramWidths.forEach(p=>{let f=e[l+1]-e[l],m=this.getNumNGrams(f,p);this.createNGrams(t,c,a,u,m,p),u+=m}),this.preserveShort&&u===i[l]){let p=e[l+1]-e[l];if(p===0)continue;let f=p+2*this.padWidth;this.createNGrams(t,c,a,u,1,f)}}return[a,i]}};function Oh(r,t,e,o,n,s,i,a){return new bw(e,o,n,s,i,a).compute(r,t)}function JB(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],i=r.indexOf(s);for(;i!==-1;){let a=r.subarray(0,i);(!e||a.length!==0)&&o.push(a),r=r.subarray(i+1),i=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let i=r.subarray(n,s);(!e||i.length!==0)&&o.push(i),n=s+1}}function Mh(r,t,e){let o=r.length,n=[],s=0,i=0,a=new Array(o);for(let f=0;f<o;++f){let m=n.length;JB(r[f],t,e,n);let d=n.length-m;a[f]=d,s+=d,i=Math.max(i,d)}let l=b.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,i],p=0;for(let f=0;f<o;++f)for(let m=0;m<a[f];++m)l[p*2]=f,l[p*2+1]=m,c[p]=n[p],++p;return[l,c,u]}function Lh(r,t){let e=b.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=b.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var yw=Ot(((r,t)=>r-t)),QB=$c(((r,t,e,o)=>({real:r-e,imag:t-o}))),wf=Pt("Sub",yw,QB),wT={kernelName:"Sub",backendName:"cpu",kernelFunc:wf};function Ph(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=gt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let a=r.locToIndex(i);o.values[n]=r.values[a]}return o}var Cf=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function CT(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let a=o-e+1,l=t-e+1,c=Math.log(a),u=.5*Math.exp(2*c/3),p=.5*Math.sqrt(c*u*(a-u)/a)*Math.sign(l-a/2),f=Math.max(e,Math.floor(t-l*u/a+p)),m=Math.min(o,Math.floor(t+(a-l)*u/a+p));CT(r,t,f,m)}let n=r[t],s=e,i=o;for(b.swap(r,e,t),Cf(r[o],n)>0&&b.swap(r,e,o);s<i;){for(b.swap(r,s,i),s++,i--;Cf(r[s],n)<0;)s=s+1;for(;Cf(r[i],n)>0;)i=i-1}Cf(r[e],n)===0?b.swap(r,e,i):(i=i+1,b.swap(r,i,o)),i<=t&&(e=i+1),t<=i&&(o=i-1)}}function zh(r,t,e,o,n){let s=t[t.length-1],[i,a]=[r.length/s,s],l=b.getTypedArrayFromDType(e,i*o),c=b.getTypedArrayFromDType("int32",i*o);for(let p=0;p<i;p++){let f=p*a,m=r.subarray(f,f+a),d=new Array(m.length);m.forEach((y,C)=>d[C]={value:y,index:C}),o<d.length&&(CT(d,o),d=d.slice(0,o)),n&&d.sort(Cf);let h=p*o,g=l.subarray(h,h+o),x=c.subarray(h,h+o);for(let y=0;y<o;y++)g[y]=d[y].value,x[y]=d[y].index}let u=t.slice();return u[u.length-1]=o,[gt(u,e,l),gt(u,"int32",c)]}function Bh(r,t,e,o){let n=b.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let i=new Map,a=new Int32Array(e[n]),l=new jt(s,o,r),c=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(u)h=r[d].toString();else{let x=[];for(let y=0;y<s[0];y++)for(let C=0;C<s[2];C++)x.push(l.get(y,d,C));h=x.join(",")}let g=i.get(h);if(g!=null)a[d]=g;else{let x=i.size;i.set(h,x),a[d]=x,c.push(d)}}let p=s.slice();p[1]=i.size;let f=new jt(p,o);c.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)f.set(l.get(g,d,x),g,h,x)});let m=e.slice();return m[n]=p[1],{outputValues:f.values,outputShape:m,indices:a}}var{addImpl:vT,bincountImpl:Vh,bincountReduceImpl:IT,bitwiseAndImpl:ST,castImpl:kT,ceilImpl:TT,concatImpl:NT,equalImpl:ET,expImpl:$T,expm1Impl:AT,floorImpl:RT,gatherNdImpl:DT,gatherV2Impl:FT,greaterImpl:_T,greaterEqualImpl:OT,lessImpl:MT,lessEqualImpl:LT,linSpaceImpl:PT,logImpl:zT,maxImpl:BT,maximumImpl:VT,minimumImpl:GT,multiplyImpl:UT,negImpl:WT,notEqualImpl:HT,prodImpl:KT,raggedGatherImpl:qT,raggedRangeImpl:jT,raggedTensorToTensorImpl:XT,rangeImpl:YT,rsqrtImpl:ZT,scatterImpl:JT,sigmoidImpl:QT,simpleAbsImpl:Gh,sliceImpl:tN,sparseFillEmptyRowsImpl:eN,sparseReshapeImpl:rN,sparseSegmentReductionImpl:Uh,sqrtImpl:oN,staticRegexReplaceImpl:nN,stridedSliceImpl:sN,stringNGramsImpl:iN,stringSplitImpl:aN,stringToHashBucketFastImpl:lN,subImpl:cN,tileImpl:uN,topKImpl:pN,transposeImpl:ga,uniqueImpl:fN}=ww;function Cw(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function ve(r,t){return t===1?[r]:Cw(r,t)}function mN(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Wh=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Yt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=ve("rc",this.rank),o=$t(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),i=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${t[t.length-1-i]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var Fc=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${tV(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?Cc():wc(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function tV(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?f1(["r","c","d"],"inputShape"):Ro(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Hh=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,o){let n=hN(e,o),s=gN(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=dN(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let a;return n===We.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===We.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===We.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===We.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===We.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=hN(o,n),i=gN(e,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=dN(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),l=M().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(t),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let c=this.usedTextures[i],u=c&&c.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c[u]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function eV(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function dN(r,t,e,o,n){let s=rV(t,o),i;if(n){let[l,c]=tn(r[0],r[1]);i=l*c}else{let[l,c]=pa(r[0],r[1]);i=l*c}let a=eV(e,s);return i*a}function rV(r,t){switch(r){case We.PACKED_2X2_FLOAT32:return Gy(t);case We.PACKED_2X2_FLOAT16:return Uy(t);case We.UNPACKED_FLOAT32:return zy(t);case We.UNPACKED_FLOAT16:return By(t);case We.PACKED_4X1_UNSIGNED_BYTE:return Vy(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function oV(r){return M().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?We.PACKED_2X2_FLOAT32:We.UNPACKED_FLOAT32:r?We.PACKED_2X2_FLOAT16:We.UNPACKED_FLOAT16}function hN(r,t){if(r===Ze.UPLOAD)return We.PACKED_2X2_FLOAT32;if(r===Ze.RENDER||r==null)return oV(t);if(r===Ze.DOWNLOAD||r===Ze.PIXELS)return We.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function gN(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var He=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},Ae="if (isnan(x)) return x;",xN="return x;",vw="return abs(x);";var bN="return (x >= 0.0) ? x : (exp(x) - 1.0);",yN=Ae+`
  return (x < 0.0) ? 0.0 : x;
`,wN=Ae+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,on="return x;",CN="return 1.0 / (1.0 + exp(-1.0 * x));";var IN="return x;",SN=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,kN=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,TN=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,NN="return 1.0 / (1.0 + exp(-1.0 * x));",vr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Kh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length);let e=t.length,o=ve("rc",e),n=$t(e),s=mN(e,o),i=o.slice(-2),a=e<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var sV=Ye.whereImpl,iV=1e-7,aV=1e-4,qh={};function lV(r){return r in qh||(qh[r]={}),qh[r]}var cV=M().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),uV=600;function pV(){return M().global.screen==null?1024:M().global.screen.height*M().global.screen.width*window.devicePixelRatio*uV/1024/1024}var vf=class r extends sn{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!M().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof Nc)e=t;else{let o=Rr(M().getNumber("WEBGL_VERSION"),t);e=new Nc(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Rr(M().getNumber("WEBGL_VERSION"));e=new Nc(o),this.binaryCache=lV(M().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Hh(this.gpgpu),this.numMBBeforeWarning=pV(),this.texData=new ni(this,jr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,o,n,s,i){let a=this.makeTensorInfo(e,o),l=this.texData.get(a.dataId);l.isPacked=!1,l.texture={texture:t,texShape:[n,s]},l.texShape=[n,s];let c=gf(e),u=new xf(c,!1,i),p=this.runWebGLProgram(u,[a],o,[[n,s]]);return p.shape=e,l.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(t,e,o){if((M().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||M().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Ze.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(M().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Ze.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:l}=e;if(i!=null){let f;l?f=new vr(a,on):f=new He(a,on);let m=this.runWebGLProgram(f,[{dataId:t,shape:a,dtype:n}],n),d=this.readSync(m.dataId);return this.disposeIntermediateTensorInfo(m),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=b.now());let p;if(n==="complex64"){let f=this.readSync(s.real.dataId),m=this.readSync(s.imag.dataId);p=I.mergeRealAndImagArrays(f,m)}else p=this.getValuesFromTexture(t);return c&&(this.downloadWaitMs+=b.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:l}=e;if(s!=null){let d;l?d=new vr(n,on):d=new He(n,on);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:i}],i),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(M().getBool("DEBUG")&&!M().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&M().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(i!=="complex64"&&M().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(d.texture.texture,...ff(n))}this.pendingRead.set(t,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let d=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),h=d[0],g=d[1];p=I.mergeRealAndImagArrays(h,g)}else if(c==null)p=this.getValuesFromTexture(t);else{let d=b.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(c,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let d=this.gpgpu.gl;mt(d,()=>d.deleteBuffer(c))}let f=this.convertAndCacheOnCPU(t,p),m=this.pendingRead.get(t);return this.pendingRead.delete(t),m.forEach(d=>d(f)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&jr().removeDataId(t,this),this.pendingDeletes--),f}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:i,dtype:a,isPacked:l,texture:c}=o;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let m;l?m=new vr(s,on):m=new He(s,on);let d=this.runWebGLProgram(m,[{dataId:t,shape:s,dtype:a}],a),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=jr().makeTensorFromTensorInfo(u),f=this.texData.get(u.dataId);return Object.assign({tensorRef:p},f.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return gt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return gt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!Kk(o))throw M().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=b.sizeFromShape(e);if(M().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let f=this.decode(t),m=this.texData.get(f.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(m.texture.texture,...ff(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(f),d}let i=M().getBool("WEBGL_PACK")&&n===!0,a=i?gf(e):e,l=i?new wh(a):new yh(a),c=this.runWebGLProgram(l,[{shape:a,dtype:o,dataId:t}],"float32"),u=this.texData.get(c.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),p}timerAvailable(){return M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);a.kernelMs=b.sum(l),a.getExtraProfileInfo=()=>l.map((c,u)=>({name:i[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(M().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(t),l=a&&a.origDataId||t,c=this.dataRefCount.get(l);c>1?this.dataRefCount.set(l,c-1):(this.dataRefCount.delete(l),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,i)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=cV){return M().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&b.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){I.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return sV(t.shape,e)}packedUnaryOp(t,e,o){let n=new vr(t.shape,e),s=this.compileAndRun(n,[t],o);return jr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Gh(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(M().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,vw,t.dtype);let e=new He(t.shape,vw),o=this.compileAndRun(e,[t]);return jr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return jr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new Kh(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Wh(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Js(t.shape),...Qs(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Js(e),...Qs(e)],i=new Fc(s,o),a=!0,l=[o],c=this.runWebGLProgram(i,[n],t.dtype,l,a);return{dataId:c.dataId,shape:e,dtype:c.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:i}=o;if(e!=null){let f=b.sizeFromShape(s),m=e[0]*e[1]*4;b.assert(f<=m,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=gf(s),l;n?l=new bh(a):l=new xh(a);let c=!0,u=[e??ff(a)],p=this.runWebGLProgram(l,[{shape:a,dtype:i,dataId:t}],i,u,c,e);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,i){let a=this.makeTensorInfo(t.outputShape,o),l=this.texData.get(a.dataId);if(t.packedOutput&&(l.isPacked=!0),t.outPackingScheme===Zs.DENSE){let x=i??ff(t.outputShape);l.texShape=x.map(y=>y*2)}if(t.outTexUsage!=null&&(l.usage=t.outTexUsage),b.sizeFromShape(a.shape)===0)return l.values=b.getTypedArrayFromDType(a.dtype,0),a;let c=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let y=this.texData.get(x.dataId);if(y.texture==null){if(!t.packedInputs&&b.sizeFromShape(x.shape)<=M().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:y.values};t.packedInputs&&(y.isPacked=!0,y.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!y.isPacked!=!!t.packedInputs)x=y.isPacked?this.unpackTensor(x):this.packTensor(x),c.push(x),y=this.texData.get(x.dataId);else if(y.isPacked&&!fa(y.shape,x.shape)){let C=x,w=x.shape;x.shape=y.shape,x=this.packedReshape(x,w),c.push(x),y=this.texData.get(x.dataId),C.shape=w}return{shape:x.shape,texData:y,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:l,isUniform:!1},f=w1(t,u,p),m=this.getAndSaveBinary(f,()=>b1(this.gpgpu,t,u,p)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),M().get("ENGINE_COMPILE_ONLY")||y1(this.gpgpu,m,u,p,n),c.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=M().getNumber("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=b.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!M().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),x}return a}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(M().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=P(()=>{if(!M().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=M().getBool("DEBUG");M().set("DEBUG",!1);let e=this.abs(Nt(1e-8)).dataSync()[0];if(M().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?iV:aV}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:i,usage:a,isPacked:l}=e;if(i!=null)return;let c=this.activeTimers!=null,u;c&&(u=b.now());let p=e.texShape;if(p==null&&(p=s1(o,l),e.texShape=p),s!=null){let f=gf(o),m,d=p[1],h=p[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!g)&&([d,h]=tn(p[0],p[1])),l?m=new Ch(f,g):m=new xf(f,g);let x=g?[h,d]:p,y=this.makeTensorInfo(x,n),C=this.texData.get(y.dataId);g?C.usage=Ze.PIXELS:C.usage=Ze.UPLOAD,C.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(y.dataId),d,h,s);let w=[[h,d]],S=this.runWebGLProgram(m,[y],n,w,!0),E=this.texData.get(S.dataId);e.texShape=E.texShape,e.isPacked=E.isPacked,e.usage=E.usage,M().get("ENGINE_COMPILE_ONLY")?this.disposeData(S.dataId):(e.texture=E.texture,e.values=null,this.texData.delete(S.dataId)),this.disposeIntermediateTensorInfo(y),c&&(this.uploadWaitMs+=b.now()-u)}else{let f=this.acquireTexture(p,a,n,l);e.texture=f}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return e!=null&&(o.values=fV(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*b.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await $u(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(_y(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:l}=Py(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=i,t.outShapeStridesLocation=a,t.outTexShapeLocation=l}}createTensorFromGPUData(t,e,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=t,l=jr().backend;if(!l.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let c=l.writeTexture(n,e,o,s,i,a);return jr().makeTensorFromDataId(c,e,o,l)}};vf.nextDataId=0;function fV(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}Ms.isBrowser()&&vm("webgl",()=>new vf,2);var _c=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var Ir=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Yt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Fr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Dr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=I.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Yt(s);let i="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${$t(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=ve("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function Ie(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var EN={kernelName:Po,backendName:"webgl",kernelFunc:Ie};function Sr(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),i=e.texData.get(s.dataId),a=Ie({inputs:{x:o},backend:e}),l=Ie({inputs:{x:n},backend:e});return i.complexTensorInfos={real:a,imag:l},s}var $N={kernelName:_a,backendName:"webgl",kernelFunc:Sr};var Iw="return (a < 0.) ? b * a : a;",Sw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function mV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,i=e.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),a=M().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dr(Sw,n.shape,i.shape):new Ir(Iw,n.shape,i.shape),l=e.runWebGLProgram(a,[n,i],"float32");return e.disposeIntermediateTensorInfo(i),l}var AN={kernelName:fs,backendName:"webgl",kernelFunc:mV};var kw="return (a < 0.) ? b * a : a;",Tw=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function dV(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=M().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dr(Tw,o.shape,n.shape):new Ir(kw,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var RN={kernelName:ws,backendName:"webgl",kernelFunc:dV};var go="if (isnan(x)) return x;";function ht({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,l=o||i.dtype;if(a.shouldExecuteOnCPU([i])&&e!=null){let p=a.texData.get(i.dataId),f=e(p.values,l);return a.makeTensorInfo(i.shape,l,f)}let c=M().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return c?u=new vr(i.shape,t):u=new He(i.shape,r),a.runWebGLProgram(u,[i],l)}}function Gt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:l,b:c}=i,u=a;if(o&&l.dtype==="complex64"){let d=u.texData.get(l.dataId),h=u.texData.get(c.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(C=>{let[w,v]=C,S={dataId:w.dataId,dtype:w.dtype,shape:l.shape},E={dataId:v.dataId,dtype:v.dtype,shape:c.shape},A=new Ir(r,l.shape,c.shape);return u.runWebGLProgram(A,[S,E],Te(w.dtype,v.dtype))}),y=Sr({inputs:{real:g,imag:x},backend:u});return u.disposeIntermediateTensorInfo(g),u.disposeIntermediateTensorInfo(x),y}let p=s||Te(l.dtype,c.dtype);if((l.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([l,c]))&&n!=null){let d=u.texData.get(l.dataId).values,h=u.texData.get(c.dataId).values,g=l.dtype==="string"?I.fromUint8ToStringArray(d):d,x=l.dtype==="string"?I.fromUint8ToStringArray(h):h,[y,C]=n(l.shape,c.shape,g,x,p),w=u.makeTensorInfo(C,p),v=u.texData.get(w.dataId);return v.values=y,w}let f=M().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,m;return f?m=new Dr(t,l.shape,c.shape,e):m=new Ir(r,l.shape,c.shape),u.runWebGLProgram(m,[l,c],p)}}function Wn(r,t=!1){if(r==="linear")return t?IN:xN;if(r==="relu")return t?kN:yN;if(r==="elu")return t?SN:bN;if(r==="relu6")return t?TN:wN;if(r==="prelu")return t?Tw:kw;if(r==="leakyrelu")return t?Sw:Iw;if(r==="sigmoid")return t?NN:CN;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var Oc=class{constructor(t,e,o,n=!1,s=!1,i=!1,a=null,l=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Yt(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),f=n?"i * 2, rc.y":"rc.y, i * 2",m=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";a&&(l?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:c?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:g=`vec4 activation(vec4 x) {
          ${a}
        }`,x="result = activation(result);");let y=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let C="rc.x",w="rc.x";t[0]<e[0]?C=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(w=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${C};
        int batchB = ${w};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${f});
          vec4 b = getMatrixB(batchB, ${m});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${y}

        ${x}

        setOutput(result);
      }
    `}};var Nw={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},If=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var DN="return a * b;";function Sf(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=I.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),c=new If(Nw.REAL,o.shape,n.shape),u=new If(Nw.IMAG,o.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:o.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:n.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:n.shape}],f=e.runWebGLProgram(c,p,"float32"),m=e.runWebGLProgram(u,p,"float32"),d=Sr({inputs:{real:f,imag:m},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),d}if(e.shouldExecuteOnCPU([o,n])){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),[c,u]=UT(o.shape,n.shape,a.values,l.values,s),p=e.makeTensorInfo(u,s),f=e.texData.get(p.dataId);return f.values=c,p}let i;return M().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Dr(DN,o.shape,n.shape):i=new Ir(DN,o.shape,n.shape),e.runWebGLProgram(i,[o,n],s)}var FN={kernelName:gn,backendName:"webgl",kernelFunc:Sf};function _N(r,t,e){let o=[Js(r.shape),...Qs(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Js(t),...Qs(t)],i=new Fc(s,o),a=!0,l=[o],c=e.runWebGLProgram(i,[n],r.dtype,l,a);return{dataId:c.dataId,shape:t,dtype:c.dtype}}function et(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=e,a=b.sizeFromShape(n.shape),l=b.inferFromImplicitShape(s,a),c=b.sizeFromShape(l);b.assert(a===c,()=>`The new shape (${l}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!fa(n.shape,l)&&!(u.texture!==null&&fa(u.shape,l))?_N(n,l,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:l,dtype:n.dtype})}var ON={kernelName:Cs,backendName:"webgl",kernelFunc:et};var kf=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a=Math.floor(o/4)*4,l=o%4,c="sumValue += dot(values, ones);";if(e!=null){let p=1/e;c=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${a}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${a};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}};var jh=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a="0.0",l="";e==="prod"?a="1.0":e==="min"?(a="1.0 / 1e-20",l="min"):e==="max"&&(a="-1.0 / 1e-20",l="max");let c=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?c="sumValue":e==="prod"?c="prodValue":e==="all"?c="allValue":e==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,p=o%4,f=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,m="vec4";e==="all"?(a="1.0",f=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,m="bvec4"):e==="any"&&(a="0.0",f=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,m="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${a});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===2}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===3}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function gV(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=I.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function _r(r,t,e,o){let n=gV(r.shape),s=r;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:l,outSize:c}=n[i],u,p;e==="mean"?u=i===0?new kf({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},a):new kf({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c}):u=new jh({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},e),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var Xh=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[e[i]];this.outputShape=o,this.rank=o.length;let n=$t(this.rank),s=xV(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function xV(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Yh=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=$t(this.rank),s=Cw("rc",this.rank),i=new Array(this.rank);for(let u=0;u<e.length;u++)i[e[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${l}) {
        result[1] = ${c};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${c};
        if(${l}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function ti(r,t,e){let o=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Yh(r.shape,t):new Xh(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function MN(r,t,e,o){let n=t,s=r.shape.length,i=b.parseAxisParam(n,r.shape),a=i,l=I.getAxesPermutation(a,s),c=l!=null,u=r;c&&(u=ti(r,l,o),a=I.getInnerMostAxes(a.length,s)),I.assertAxesAreInnerMostDims("sum",a,s);let[p,f]=I.computeOutAndReduceShapes(u.shape,a),m=p;e&&(m=I.expandShapeToKeepDim(p,i));let d=b.sizeFromShape(f),g=b.sizeFromShape(r.shape)/d,x=et({inputs:{x:u},attrs:{shape:[g,d]},backend:o}),y=Bi(r.dtype),C=_r(x,y,"sum",o),w=et({inputs:{x:C},attrs:{shape:m},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(C),c&&o.disposeIntermediateTensorInfo(u),w}function xa(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;return MN(n,s,i,e)}var LN={kernelName:"Sum",backendName:"webgl",kernelFunc:xa};function ce(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,i=e,a=n.shape.length,l=new Array(a);for(let u=0;u<l.length;u++)l[u]=n.shape[s[u]];let c;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,f=ga(p,n.shape,n.dtype,s,l);c=i.makeTensorInfo(l,n.dtype);let m=i.texData.get(c.dataId);m.values=f}else c=ti(n,s,i);return c}var PN={kernelName:Bo,backendName:"webgl",kernelFunc:ce};var Ew=1e3;function ba({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:l=null}){let c=r.shape.length,u=t.shape.length,p=e?r.shape[c-2]:r.shape[c-1],f=o?t.shape[u-1]:t.shape[u-2],m=e?r.shape[c-1]:r.shape[c-2],d=o?t.shape[u-2]:t.shape[u-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=b.sizeFromShape(h),y=b.sizeFromShape(g),w=$r.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([m,d]);b.assert(p===f,()=>`Error in matMul: inner shapes (${p}) and (${f}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let v=e?[x,p,m]:[x,m,p],S=o?[y,d,f]:[y,f,d],E=et({inputs:{x:r},backend:n,attrs:{shape:v}}),A=et({inputs:{x:t},backend:n,attrs:{shape:S}}),F=[E,A],_=Math.max(x,y),z=e?E.shape[1]:E.shape[2],B=s!=null,V=i!=null,W=l==="leakyrelu",G=l!=null?Wn(l,!0):null,q=B||V||W||G!=null,Y;if((m===1||d===1)&&z>Ew&&q===!1){let J=E,nt=A;e&&(J=ce({inputs:{x:E},backend:n,attrs:{perm:[0,2,1]}}),F.push(J)),o&&(nt=ce({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),F.push(nt));let rt=d!==1,lt=d===1,st=J;rt&&(st=et({inputs:{x:J},backend:n,attrs:{shape:[_,z,1]}}),F.push(st));let ct=d===1?2:1,it=nt;lt&&(it=et({inputs:{x:nt},backend:n,attrs:{shape:[_,1,z]}}),F.push(it));let dt=Sf({inputs:{a:st,b:it},backend:n});Y=xa({inputs:{x:dt},backend:n,attrs:{axis:ct,keepDims:!0}}),F.push(dt)}else{let J=Te(r.dtype,t.dtype),nt=new Oc(v,S,[_,m,d],e,o,B,G,V,W),rt=[E,A];if(s!=null&&rt.push(s),V&&rt.push(i),W){let lt=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));rt.push(lt),F.push(lt)}Y=n.runWebGLProgram(nt,rt,J)}let H=et({inputs:{x:Y},backend:n,attrs:{shape:w}});F.push(Y);for(let J of F)n.disposeIntermediateTensorInfo(J);return H}function bV(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o;return ba({a:n,b:s,transposeA:l,transposeB:c,backend:e,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var zN={kernelName:Di,backendName:"webgl",kernelFunc:bV};var BN="return abs(x);";function yV(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),i=Gh(s.values);return e.makeTensorInfo(o.shape,o.dtype,i)}let n;return M().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new vr(o.shape,BN):n=new He(o.shape,BN),e.runWebGLProgram(n,[o],o.dtype)}var VN={kernelName:"Abs",backendName:"webgl",kernelFunc:yV};var wV=Ae+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,CV=ht({opSnippet:wV}),GN={kernelName:ui,backendName:"webgl",kernelFunc:CV};var vV=Ae+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,IV=ht({opSnippet:vV}),UN={kernelName:pi,backendName:"webgl",kernelFunc:IV};var WN="return a + b;",SV=Gt({opSnippet:WN,packedOpSnippet:WN,supportsComplex:!0,cpuKernelImpl:vT}),HN={kernelName:"Add",backendName:"webgl",kernelFunc:SV};var Zh=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Jh=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Qh(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return Ie({inputs:{x:o[0]},backend:e});if(o.length>M().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(o.length/2),c=Qh({inputs:o.slice(0,l),backend:e}),u=Qh({inputs:o.slice(l),backend:e});return Qh({inputs:[c,u],backend:e})}let n=o.map(l=>l.dtype).reduce((l,c)=>Te(l,c)),s=o.map(l=>l.shape),a=M().getBool("WEBGL_PACK")?new Jh(o[0].shape,s):new Zh(o[0].shape,s);return e.runWebGLProgram(a,o,n)}var KN={kernelName:$a,backendName:"webgl",kernelFunc:Qh};function kV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=ce({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,a)),I.assertAxesAreInnerMostDims("all",c,a);let[f,m]=I.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=et({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=_r(h,h.dtype,"all",e),x;if(i){let y=I.expandShapeToKeepDim(f,l);x=et({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=et({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var qN={kernelName:"All",backendName:"webgl",kernelFunc:kV};function TV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=ce({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,a)),I.assertAxesAreInnerMostDims("any",c,a);let[f,m]=I.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=et({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=_r(h,h.dtype,"any",e),x;if(i){let y=I.expandShapeToKeepDim(f,l);x=et({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=et({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var jN={kernelName:"Any",backendName:"webgl",kernelFunc:TV};var tg=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=e==="max"?">":"<",l=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${a} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var eg=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],i=Math.ceil(s/e);this.outputShape=t.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,l=a.length,c=$t(l),u=ve("coords",l),p,f;if(i===1){f=l+1;let A=$t(f);p=`
        ${A} sourceLocR = ${A}(${u.join()}, 0);
        ++${u[l-1]};
        ${A} sourceLocG = ${A}(${u.join()}, 0);
        ++${u[l-2]};
        ${A} sourceLocA = ${A}(${u.join()}, 0);
        --${u[l-1]};
        ${A} sourceLocB = ${A}(${u.join()}, 0);
        --${u[l-2]};`}else f=l,p=`
        ${c} sourceLocR = coords;
        ++${u[l-1]};
        ${c} sourceLocG = coords;
        ++${u[l-2]};
        ${c} sourceLocA = coords;
        --${u[l-1]};
        ${c} sourceLocB = coords;
        --${u[l-2]};`;let m=["x","y","z","w","u","v"].slice(0,f),d="."+m[f-1],h=m.map(A=>"int "+A),g=ve("sourceLocR",f-1).concat("inIdx.r"),x=ve("sourceLocG",f-1).concat("inIdx.g"),y=ve("sourceLocB",f-1).concat("inIdx.b"),C=ve("sourceLocA",f-1).concat("inIdx.a"),w=o==="max"?"greaterThan":"lessThan",v=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()}),
                             getBestIndicesAChannel(${C.join()})));`,S=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${y.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${C.join()}) : 0.)`,E=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${m.join()}),
                                          vec2(${m.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${m.join()}),
                               vec2(${m.slice(-2).join()}));
      }
      ${E}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[l-1]} < ${a[l-1]-1};
        bool hasNextRow = ${u[l-2]} < ${a[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${S};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${v}
          vec4 candidate = ${S};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${w}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function XN(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let i=I.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},l=new tg(a,e,o==null),c=[t];o!=null&&c.push(o);let u=r.runWebGLProgram(l,c,"int32");if(u.shape[1]===1)return u;let p=XN(r,t,e,u);return r.disposeIntermediateTensorInfo(u),p}function YN(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],i=I.computeOptimalWindowSize(s),a=new eg(n,i,e,o==null),l=o==null?[t]:[t,o],c=r.runWebGLProgram(a,l,"int32");if(c.shape.length===t.shape.length){let u=YN(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}return c}function rg(r,t,e,o){let n=[e];if(I.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!M().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],i=r.texData.get(t.dataId),a=i!==null&&i.isPacked,l=t;a&&(l=r.unpackTensor(t),s.push(l));let[c,u]=I.computeOutAndReduceShapes(l.shape,n),p=b.sizeFromShape(u),f=et({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(f);let m=XN(r,f,o);s.push(m);let d=et({inputs:{x:m},backend:r,attrs:{shape:c}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return YN(r,t,o)}function NV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=ce({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),I.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let u=rg(e,l,i[0],"max");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var ZN={kernelName:Zn,backendName:"webgl",kernelFunc:NV};function EV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=ce({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),I.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let u=rg(e,l,i[0],"min");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var JN={kernelName:Aa,backendName:"webgl",kernelFunc:EV};var $V=Ae+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,AV=ht({opSnippet:$V}),QN={kernelName:fi,backendName:"webgl",kernelFunc:AV};var RV=Ae+"return log(x + sqrt(x * x + 1.0));",DV=ht({opSnippet:RV}),tE={kernelName:mi,backendName:"webgl",kernelFunc:DV};var FV=Ae+`
  return atan(x);
`,_V=ht({opSnippet:FV}),eE={kernelName:di,backendName:"webgl",kernelFunc:_V};var OV=_c+`
  return atan(a, b);
`,MV=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Fr+`
  return result;
`,LV=Gt({opSnippet:OV,packedOpSnippet:MV}),rE={kernelName:gi,backendName:"webgl",kernelFunc:LV};var PV=Ae+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,zV=ht({opSnippet:PV}),oE={kernelName:hi,backendName:"webgl",kernelFunc:zV};var Fo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,f=t.effectiveFilterWidth,m=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,y="0.0";if(h||(y="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${l});
        const ivec2 pads = ivec2(${m}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${f} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let C="max",w=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(w="avgValue / max(count, 1.0)");let v=Math.floor(i/4)*4,S=i%4,E=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${C}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${l});
      const ivec2 pads = ivec2(${m}, ${d});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${v}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${E}
          }

          int xC = xCCorner + ${v};
          if (${S===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${S===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${S===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${E}
          }
        }
        setOutput(${w});
      }
    `}},ei=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideDepth,l=t.strideHeight,c=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,f=t.dilationWidth,m=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,y=t.padInfo.left;this.outputShape=t.outShape;let C=e==="avg",w="0.0";if(C||(w="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${l}, ${c});
        const ivec3 pads = ivec3(${g}, ${x}, ${y});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${m};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${f}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let v="max",S=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(S="avgValue / max(count, 1.0)");let E=Math.floor(i/4)*4,A=i%4,F=`
      if (${C}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${v}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${l}, ${c});
      const ivec3 pads = ivec3(${g}, ${x}, ${y});
      const float initializationValue = ${w};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${w});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${m};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${E}; wC += 4) {
              int xC = xCCorner + wC * ${f};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                getValue(batch, xD, xR, xC + 3 * ${f}, ch)
              );

              ${F}
            }

            int xC = xCCorner + ${E};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                initializationValue,
                initializationValue
              );

              ${F}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                initializationValue
              );

              ${F}
            }
          }
        }
        setOutput(${S});
      }
    `}};function BV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;en(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return Ie({inputs:{x:n},backend:e});let p=new Fo(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var nE={kernelName:Jn,backendName:"webgl",kernelFunc:BV};function VV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,i,u,a,l,c),f=new ei(p,"avg",!1);return e.runWebGLProgram(f,[n],"float32")}var sE={kernelName:Qn,backendName:"webgl",kernelFunc:VV};var og=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=l-1-t.padInfo.top,p=c-1-t.padInfo.left,f=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${f});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${a}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},ng=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,f=t.effectiveFilterHeight,m=t.effectiveFilterWidth,d=p-1-t.padInfo.front,h=f-1-t.padInfo.top,g=m-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${f};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function GV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=I.computePool3DInfo(i.shape,a,l,p,c,u),m=new ng(f);return e.runWebGLProgram(m,[n],i.dtype)}var iE={kernelName:Da,backendName:"webgl",kernelFunc:GV};function UV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;en([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=I.computePool2DInfo(i.shape,a,l,1,c),p=new og(u);return e.runWebGLProgram(p,[n],i.dtype)}var aE={kernelName:Ra,backendName:"webgl",kernelFunc:UV};function WV(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;return ba({a:n,b:s,transposeA:i,transposeB:a,backend:e})}var lE={kernelName:ts,backendName:"webgl",kernelFunc:WV};var sg=class{constructor(t,e,o,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let a="0.0";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="1.0";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var ig=class{constructor(t,e,o,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let a="vec4(0.0)";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var HV=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:i,scale:a}=r;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=e;l==null&&(l=.001);let c=[o,n,s],u=null;i!=null&&(u=i.shape,c.push(i));let p=null;a!=null&&(p=a.shape,c.push(a));let f=M().getBool("WEBGL_PACK_NORMALIZATION")?new ig(o.shape,n.shape,s.shape,u,p,l):new sg(o.shape,n.shape,s.shape,u,p,l);return t.runWebGLProgram(f,c,c[0].dtype)},cE={kernelName:us,backendName:"webgl",kernelFunc:HV};var ag=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=$t(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=KV(this.rank),n,s=t.map((i,a)=>`sourceLoc.${$w[a]} = start[${a}] + coords.${$w[a]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},$w=["x","y","z","w","u","v"];function KV(r){if(r===1)return"sourceLoc";if(r<=6)return $w.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var lg=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=$t(this.rank),o=ve("coords",this.rank),n=ve("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
      result.x = ${i};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${i};
        --${n[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${i};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${i};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${a}
        ${l}
        setOutput(result);
      }
    `}};function qV(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),i=o.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=e,i.dtype=r.dtype;let a=Le.computeFlatOffset(t,b.computeStrides(r.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||r.dataId};let l=o.dataRefCount.get(i.slice.origDataId)||1;return o.dataRefCount.set(i.slice.origDataId,l+1),s}function _o(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o,[a,l]=Le.parseSliceParams(n,s,i);if(Le.assertParamsValid(n,a,l),b.sizeFromShape(l)===0)return e.makeTensorInfo(l,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),f=tN(p.values,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,f)}let{isPacked:c}=e.texData.get(n.dataId),u=Le.isSliceContinous(n.shape,a,l);if(c||!u){let p=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new lg(l):new ag(l),f=[a];return e.runWebGLProgram(p,[n],n.dtype,f)}return e.uploadToGPU(n.dataId),qV(n,a,l,e)}var uE={kernelName:Ts,backendName:"webgl",kernelFunc:_o};var jV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((y,C)=>y*C),l=I.getReshaped(n.shape,s,a),c=I.getPermuted(l.length,s.length),u=I.getReshapedPermuted(n.shape,s,a),p=I.getSliceBeginCoords(i,s.length),f=I.getSliceSize(u,i,s.length),m=[],d=et({inputs:{x:n},backend:e,attrs:{shape:l}}),h=ce({inputs:{x:d},backend:e,attrs:{perm:c}}),g=et({inputs:{x:h},backend:e,attrs:{shape:u}}),x=_o({inputs:{x:g},backend:e,attrs:{begin:p,size:f}});return m.push(d),m.push(h),m.push(g),m.forEach(y=>e.disposeIntermediateTensorInfo(y)),x},pE={kernelName:es,backendName:"webgl",kernelFunc:jV};function XV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.readSync(n.dataId),l=e.readSync(s.dataId),c=Vh(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var fE={kernelName:Fa,backendName:"webgl",kernelFunc:XV};var YV=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,ZV=`
  return float(int(a.r) & int(b.r));
`;function JV(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=M().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=M().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([o,n])||i===1){let l=e.texData.get(o.dataId).values,c=e.texData.get(n.dataId).values,[u,p]=ST(o.shape,n.shape,l,c,o.dtype),f=e.makeTensorInfo(p,o.dtype),m=e.texData.get(f.dataId);return m.values=u,f}let a;return s?a=new Dr(YV,o.shape,n.shape,!1):a=new Ir(ZV,o.shape,n.shape),e.runWebGLProgram(a,[o,n],o.dtype)}var mE={kernelName:jc,backendName:"webgl",kernelFunc:JV};function QV(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),i=e.readSync(n.dataId),a=I.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var dE={kernelName:zf,backendName:"webgl",kernelFunc:QV};var tG="return float(a != b);",Aw=Gt({opSnippet:tG,cpuKernelImpl:HT,dtype:"bool"}),hE={kernelName:Ei,backendName:"webgl",kernelFunc:Aw};function Hn(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Ie({inputs:{x:n.complexTensorInfos.real},backend:e})}var gE={kernelName:nl,backendName:"webgl",kernelFunc:Hn};var eG="return float(int(x));";function xE(r,t){let e=new He(r.shape,eG),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function Rw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return Ie({inputs:{x:n},backend:e});let i=ae(n.shape),a=Rw({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),l=Sr({inputs:{real:a,imag:i},backend:e});return i.dispose(),e.disposeIntermediateTensorInfo(a),l}if(n.dtype==="complex64"){let i=Hn({inputs:{input:n},backend:e}),a=Rw({inputs:{x:i},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(i),a}if(!b.hasEncodingLoss(n.dtype,s)){let i=Ie({inputs:{x:n},backend:e});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let i=e.texData.get(n.dataId).values,[a,l,c]=kT(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}if(s==="int32")return xE(n,e);if(s==="bool"){let i=e.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=Aw({inputs:{a:n,b:i},backend:e});return e.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var bE={kernelName:Lo,backendName:"webgl",kernelFunc:Rw};var yE="return ceil(x);",rG=ht({opSnippet:yE,packedOpSnippet:yE,cpuKernelImpl:TT}),wE={kernelName:xi,backendName:"webgl",kernelFunc:rG};var cg=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var ug=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function oG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:i}=o,a;M().getBool("WEBGL_PACK_CLIP")?a=new ug(n.shape):a=new cg(n.shape);let l=[[s],[i]];return e.runWebGLProgram(a,[n],n.dtype,l)}var CE={kernelName:an,backendName:"webgl",kernelFunc:oG};var pg=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function vE(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function nG(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new pg(o.shape),i=[vE(o,n.complexTensorInfos.real),vE(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,i,i[0].dtype)}var IE={kernelName:rs,backendName:"webgl",kernelFunc:nG};var fg=class{constructor(t){this.outputShape=[],this.outputShape=I.computeOutShape(t,1),this.variableNames=t.map((i,a)=>`T${a}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let i=1;i<e.length;i++)e[i]=e[i-1]+t[i][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<e.length;i++){let a=e[i-1];o.push(`else if (yC < ${e[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var dg=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=I.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=$t(n),i=ve("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let l=new Array(t.length-1);l[0]=t[0][e];for(let h=1;h<l.length;h++)l[h]=l[h-1]+t[h][e];let c=a[e],u=a.slice(-2),p=a.join(),f=`if (${c} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let h=1;h<l.length;h++){let g=l[h-1];f+=`
        if (${c} < ${l[h]}  && ${c} >= ${l[h-1]}) {
          return getChannel(
            getT${h}(${mg(a,c,g)}),
            vec2(${mg(u,c,g)}));
        }`}let m=l.length,d=l[l.length-1];f+=`
        return getChannel(
          getT${m}(${mg(a,c,d)}),
          vec2(${mg(u,c,d)}));`,this.userCode=`
      float getValue(${a.map(h=>"int "+h)}) {
        ${f}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[n-1]} = ${i[n-1]} + 1;
        if (${i[n-1]} < ${o[n-1]}) {
          result.g = getValue(${i});
        }

        ${i[n-2]} = ${i[n-2]} + 1;
        if (${i[n-2]} < ${o[n-2]}) {
          result.a = getValue(${i});
        }

        ${i[n-1]} = ${i[n-1]} - 1;
        if (${i[n-2]} < ${o[n-2]} &&
            ${i[n-1]} < ${o[n-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function mg(r,t,e){let o=r.indexOf(t);return r.map((s,i)=>i===o?`${s} - ${e}`:s).join()}function ya(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return Ie({inputs:{x:n.complexTensorInfos.imag},backend:e})}var SE={kernelName:ja,backendName:"webgl",kernelFunc:ya};function Mc(r,t,e){let o=r[0].dtype;if(o==="complex64"){let m=r.map(y=>Hn({inputs:{input:y},backend:e})),d=r.map(y=>ya({inputs:{input:y},backend:e})),h=Mc(m,t,e),g=Mc(d,t,e),x=Sr({inputs:{real:h,imag:g},backend:e});return m.forEach(y=>e.disposeIntermediateTensorInfo(y)),d.forEach(y=>e.disposeIntermediateTensorInfo(y)),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),x}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let m=r.map(w=>{let S=[-1,b.sizeFromShape(w.shape.slice(t))];return et({inputs:{x:w},backend:e,attrs:{shape:S}})}),d=m.map(w=>({vals:e.readSync(w.dataId),shape:w.shape})),h=I.computeOutShape(m.map(w=>w.shape),1),g=m[0].shape[0]===1,x=NT(d,h,o,g),y=I.computeOutShape(r.map(w=>w.shape),t),C=e.makeTensorInfo(y,o,x);return m.forEach(w=>e.disposeIntermediateTensorInfo(w)),C}let s=r.filter(m=>b.sizeFromShape(m.shape)>0),i=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let m=i?new He(r[0].shape,on):new vr(r[0].shape,on);return e.runWebGLProgram(m,r,o)}let a=M().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let m=[];for(let h=0;h<s.length;h+=a){let g=s.slice(h,h+a);m.push(Mc(g,t,e))}let d=Mc(m,t,e);for(let h of m)e.disposeIntermediateTensorInfo(h);return d}if(i){let m=new dg(s.map(d=>d.shape),t);return e.runWebGLProgram(m,s,o)}let{tensors2D:l,outShape:c}=sG(s,t,e),u=new fg(l.map(m=>m.shape)),p=e.runWebGLProgram(u,l,o);l.forEach(m=>e.disposeIntermediateTensorInfo(m));let f=et({inputs:{x:p},attrs:{shape:c},backend:e});return e.disposeIntermediateTensorInfo(p),f}function sG(r,t,e){let o=I.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>et({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function Dw(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(c=>c.shape);I.assertParamsConsistent(i,s);let a=I.computeOutShape(t.map(c=>c.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(c=>b.sizeFromShape(c.shape)>0);return l.length===1?Ie({inputs:{x:l[0]},backend:e}):Mc(l,s,e)}var kE={kernelName:os,backendName:"webgl",kernelFunc:Dw};var Lc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let i=t.padInfo.top,a=t.padInfo.left,l=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,f=t.filterHeight,m=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,y=g?2:3,C=g?3:1,w="",v="";o&&(n?w=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?w=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:w=`
          float activation(float x) {
            ${o}
          }
        `,v="result = activation(result);");let S=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${w}

      const ivec2 strides = ivec2(${l}, ${c});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${C}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${y}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${f}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${m}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${S}
        ${v}
        setOutput(result);
      }
    `}},hg=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,f=t.filterHeight,m=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${a});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Pc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Yt(this.outputShape.length);let i=t.padInfo.left,a=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,p=u,f=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<u;g++)f+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;f+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<u;g++)f+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;f+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(p+1)/2;g++){let x=g*2;if(f+=`
           xC = xCCorner + ${x*l};
           `,a===1){if(x<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?f+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:f+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):f+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let y=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                   xCOffset = xC + imod(pads[1], 2) + ${y};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?f+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:f+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):y===1?f+=`
                     xC${x+1} = xTexelC${x};
                     `:f+=`
                     xCOffset = xC + ${y};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(f+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(f+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(f+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(f+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(f+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}f+=`
     }
   `,f+=`
     }
   `,f+=`
     }
   `;let m="",d="";o&&(n?m=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?m=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:m=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${m}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${f}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var gg=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Yt(this.outputShape.length);let{dataFormat:o}=e,n=de(),s=o==="channelsLast",i=s?1:2,a=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,c="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)c+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${a}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${n.output} = result;
      }
    `}};function xg(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function bg({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let l=r.shape,c=o.texData.get(r.dataId),u=e.inChannels,p=l[0]*l[1]*l[2],f=e.outChannels,m=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let w=xg(s.shape,m);w!=null&&(s=et({inputs:{x:s},backend:o,attrs:{shape:w}}),x.push(s))}if(n!=null){let w=xg(n.shape,m);w!=null&&(n=et({inputs:{x:n},backend:o,attrs:{shape:w}}),x.push(n))}if(!((p===1||f===1)&&u>Ew)&&c.isPacked&&m&&c.texture!=null&&l[2]%2!==0&&b.arraysEqual(c.shape.slice(-3),l.slice(-3))){let w=l[0]*l[1]*(l[2]+1),v={dataId:r.dataId,shape:[1,w,e.inChannels],dtype:r.dtype},S=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,b.assert(fa(c.shape,v.shape),()=>`packed reshape ${c.shape} to ${v.shape} isn't free`);let E=et({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(E);let A=ba({a:v,b:E,backend:o,transposeA:d,transposeB:h,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),F=o.texData.get(A.dataId);b.assert(F.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=S,F.shape=e.outShape,g=Ie({inputs:{x:A},backend:o}),g.shape=e.outShape,x.push(A)}else{let w=e.outHeight*e.outWidth,v=et({inputs:{x:r},backend:o,attrs:{shape:m?[e.batchSize,w,e.inChannels]:[e.batchSize,e.inChannels,w]}}),S=et({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),E=ba({a:m?v:S,b:m?S:v,transposeA:!m,transposeB:h,backend:o,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});g=et({inputs:{x:E},backend:o,attrs:{shape:e.outShape}}),x.push(v),x.push(S),x.push(E)}for(let w of x)o.disposeIntermediateTensorInfo(w);return g}function yg({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:l,filterHeight:c,inChannels:u,outWidth:p,outHeight:f,dataFormat:m}=e,d=m==="channelsLast",h=l*c*u,g=f*p,x=[e.batchSize,h,g],y=!0,C=!1,w=[];if(s!=null){let H=xg(s.shape,d);H!=null&&(s=et({inputs:{x:s},backend:o,attrs:{shape:H}}),w.push(s))}if(n!=null){let H=xg(n.shape,d);H!=null&&(n=et({inputs:{x:n},backend:o,attrs:{shape:H}}),w.push(n))}let v=et({inputs:{x:t},backend:o,attrs:{shape:[1,h,b.sizeFromShape(t.shape)/h]}});w.push(v);let S=new gg(x,e),E=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],A=o.runWebGLProgram(S,[r],"float32",E),F=et({inputs:{x:A},backend:o,attrs:{shape:x}});w.push(A),w.push(F);let _=n!=null,z=s!=null,B=a==="leakyrelu",V=a?Wn(a,!0):null,W=new Oc(d?F.shape:v.shape,d?v.shape:F.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],y,C,_,V,z,B),G=d?[F,v]:[v,F];if(n&&G.push(n),z&&G.push(s),B){let H=o.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));G.push(H),w.push(H)}let q=o.runWebGLProgram(W,G,"float32"),Y=et({inputs:{x:q},backend:o,attrs:{shape:e.outShape}});w.push(q);for(let H of w)o.disposeIntermediateTensorInfo(H);return Y}function iG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(l),f=I.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),m;if(f.filterHeight===1&&f.filterWidth===1&&f.dilationHeight===1&&f.dilationWidth===1&&f.strideHeight===1&&f.strideWidth===1&&(f.padInfo.type==="SAME"||f.padInfo.type==="VALID"))m=bg({x:n,filter:s,convInfo:f,backend:e});else if(f.strideWidth<=2&&p==="channelsLast"&&M().getBool("WEBGL_EXP_CONV")){let h=new Pc(f),g=[[f.padInfo.top,f.padInfo.left],[f.strideHeight,f.strideWidth],[f.dilationHeight,f.dilationWidth],[f.inHeight,f.inWidth]];m=e.runWebGLProgram(h,[n,s],"float32",g)}else if(M().getBool("WEBGL_CONV_IM2COL"))m=yg({x:n,filter:s,convInfo:f,backend:e});else{let h=new Lc(f);m=e.runWebGLProgram(h,[n,s],"float32")}let d=et({inputs:{x:m},backend:e,attrs:{shape:f.outShape}});return e.disposeIntermediateTensorInfo(m),d}var TE={kernelName:ns,backendName:"webgl",kernelFunc:iG};var wg=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Cg=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dataFormat==="channelsLast",a=e-1-t.padInfo.top,l=o-1-t.padInfo.left,c=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},vg=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,i=t.padInfo.top,a=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${i};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${a};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Ig=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=e-1-t.padInfo.front,c=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${c}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function aG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o,p=I.convertConv2DDataFormat(l),f=I.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),m=new wg(f);return e.runWebGLProgram(m,[n,s],"float32")}var NE={kernelName:Oa,backendName:"webgl",kernelFunc:aG};var Sg=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Yt(this.outputShape.length);let e=t.filterHeight,o=t.filterWidth,n=e-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function lG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(c),f=I.computeConv2DInfo(i,s.shape,a,1,l,u,!1,p);if(M().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let m=[[f.strideHeight,f.strideWidth]],d=new Sg(f);return e.runWebGLProgram(d,[n,s],"float32",m)}else{let m=new Cg(f);return e.runWebGLProgram(m,[n,s],"float32")}}var EE={kernelName:ss,backendName:"webgl",kernelFunc:lG};function cG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=I.computeConv3DInfo(n.shape,s.shape,i,l,a),u=new hg(c);return e.runWebGLProgram(u,[n,s],"float32")}var $E={kernelName:is,backendName:"webgl",kernelFunc:cG};function uG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o,c=I.computeConv3DInfo(n.shape,l,i,1,a),u=new vg(c);return e.runWebGLProgram(u,[n,s],"float32")}var AE={kernelName:Ma,backendName:"webgl",kernelFunc:uG};function pG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o,c=I.computeConv3DInfo(l,s.shape,a,1,i),u=new Ig(c);return e.runWebGLProgram(u,[n,s],"float32")}var RE={kernelName:La,backendName:"webgl",kernelFunc:pG};var fG=go+`
  return cos(x);
`,mG=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Fr}
  return result;
`,dG=ht({opSnippet:fG,packedOpSnippet:mG}),DE={kernelName:"Cos",backendName:"webgl",kernelFunc:dG};var hG=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,gG=ht({opSnippet:hG}),FE={kernelName:ln,backendName:"webgl",kernelFunc:gG};var kg=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,l,c]=t,[u]=e,[p,f]=o;this.outputShape=[u,p,f,c];let m=n==="bilinear"?1:0,[d,h]=[`${a-1}.0`,`${l-1}.0`],[g,x,y]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[C,w,v]=f>1?[`${(l-1)/(f-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${C});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${w};

        float in_y = ${y};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${v};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${m} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var xG=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,u=new kg(n.shape,s.shape,a,l,c);return e.runWebGLProgram(u,[n,s,i],"float32")},_E={kernelName:za,backendName:"webgl",kernelFunc:xG};var wa;(function(r){r.Prod="*",r.Sum="+"})(wa||(wa={}));var Tf=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===wa.Prod?"1.0":"0.0",a=o?i:`getX(${OE(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${l-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${l}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${$t(s)} coords = getOutputCoords();
        int end = ${ME(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${ME(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${OE(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function OE(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function ME(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function Tg(r,t,e,o,n,s){let i=t.shape.length,a=I.getAxesPermutation([o],i),l=t;a!=null&&(l=ce({inputs:{x:t},backend:e,attrs:{perm:a}}));let c=I.getInnerMostAxes(1,i)[0];if(c!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=l.shape[c],p=Ie({inputs:{x:l},backend:e});for(let f=0;f<=Math.ceil(Math.log2(u))-1;f++){let m=new Tf(r,l.shape,!1,s),d=[[f]],h=p;p=e.runWebGLProgram(m,[p],p.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let f=new Tf(r,l.shape,n,s),m=p;p=e.runWebGLProgram(f,[p],p.dtype),e.disposeIntermediateTensorInfo(m)}if(a!=null){let f=I.getUndoAxesPermutation(a),m=ce({inputs:{x:p},backend:e,attrs:{perm:f}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(l),m}return p}function bG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return Tg(wa.Prod,n,e,s,i,a)}var LE={kernelName:Pa,backendName:"webgl",kernelFunc:bG};function yG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return Tg(wa.Sum,n,e,s,i,a)}var PE={kernelName:as,backendName:"webgl",kernelFunc:yG};function wG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=Vh(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=IT(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var zE={kernelName:Ba,backendName:"webgl",kernelFunc:wG};var Ng=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function CG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o,a=n.shape[0],l=i==="NHWC"?n.shape[1]:n.shape[2],c=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=l*s,f=c*s,m=u/(s*s),d=i==="NHWC"?[a,p,f,m]:[a,m,p,f],h=new Ng(d,s,i);return e.runWebGLProgram(h,[n],n.dtype)}var BE={kernelName:Bf,backendName:"webgl",kernelFunc:CG};var zc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Yt(this.outputShape.length);let i=t.filterHeight,a=t.filterWidth,l=t.outChannels/t.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?c=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:c=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${a}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var Bc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Yt(this.outputShape.length);let i=t.outChannels/t.inChannels,a=t.padInfo.left,l=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,f=p,m=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)m+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;m+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)m+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;m+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(f+1)/2;x++){let y=x*2;if(m+=`
          xC = xCCorner + ${y*c};
          `,l===1){if(y<p&&(a%2===1?(m+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }
              `,c===1&&y>0?m+=`
                xC${y} = vec4(xTexelC${y-2}.zw, xTexelC${y}.xy);
                `:m+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${y} = vec4(previous.zw, xTexelC${y}.xy);
                  } else {
                    xC${y} = vec4(0.0, 0.0, xTexelC${y}.xy);
                  }
                  `):m+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xC${y} = xTexelC${y};
                `,y+1<p)){let C=a%2===0?b.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                  xCOffset = xC + imod(pads[1], 2) + ${C};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                    xTexelC${y+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${y+1}.zw = vec2(0.0);
                    }
                    xTexelC${y+1}Ready = 1;
                  }
                  `,c>1?m+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${y+1} = vec4(previous.zw, xTexelC${y+1}.xy);
                    } else {
                     xC${y+1} = vec4(0.0, 0.0, xTexelC${y+1}.xy);
                    }
                    `:m+=`
                    xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.xy);
                    `):C===1?m+=`
                    xC${y+1} = xTexelC${y};
                    `:m+=`
                    xCOffset = xC + ${C};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                      xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${y+1}.zw = vec2(0.0);
                      }
                      xTexelC${y+1}Ready = 1;
                    }

                    xC${y+1} = xTexelC${y+1};
                    `}}else y<p&&(a%2===1?(m+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.0);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
              `,y+1<p&&(m+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${y+1} = vec4(xTexelC${y+1}.xy, final.xy);
                `)):(m+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(
                  xTexelC${y}.xy, xTexelC${y+1}.xy);
              `,y+1<p&&(m+=`
                  xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
                `)));y<p&&(m+=`
            wTexel = getW(r, ${y}, d1, q);
            dotProd += xC${y} * vec4(wTexel.xz, wTexel.xz);
          `,y+1<p&&(m+=`
              wTexel = getW(r, ${y+1}, d1, q);
              dotProd += xC${y+1} * vec4(wTexel.xz, wTexel.xz);
            `))}m+=`
    }
  `,m+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${m}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function vG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o,u=l;u==null&&(u=[1,1]),b.assert(I.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=I.computeConv2DInfo(n.shape,s.shape,i,u,a,c,!0),f;M().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?f=new Bc(p):f=new zc(p);let m=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(f,[n,s],"float32",m)}var VE={kernelName:ls,backendName:"webgl",kernelFunc:vG};var Eg=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},$g=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=e-1-t.padInfo.top,a=o-1-t.padInfo.left,l=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function IG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o,p=I.computeConv2DInfo(n.shape,u,i,a,l,c,!0),f=new Eg(p);return e.runWebGLProgram(f,[n,s],"float32")}var GE={kernelName:Va,backendName:"webgl",kernelFunc:IG};function SG(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o,p=I.computeConv2DInfo(u,s.shape,i,a,l,c,!0),f=new $g(p);return e.runWebGLProgram(f,[n,s],"float32")}var UE={kernelName:Ga,backendName:"webgl",kernelFunc:SG};var Ag=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function kG(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=b.sizeFromShape(o.shape),i=et({inputs:{x:o},backend:e,attrs:{shape:[s]}}),a=new Ag(s),l=e.runWebGLProgram(a,[i],i.dtype),c=et({inputs:{x:l},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),c}var WE={kernelName:Vf,backendName:"webgl",kernelFunc:kG};var Rg=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:l,dilationHeight:c,dilationWidth:u}=t,{top:p,left:f}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${f});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${a}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function TG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=I.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",l),u,p=new Rg(c);u=e.runWebGLProgram(p,[n,s],"float32");let f=et({inputs:{x:u},backend:e,attrs:{shape:c.outShape}});return e.disposeIntermediateTensorInfo(u),f}var HE={kernelName:Ua,backendName:"webgl",kernelFunc:TG};function NG(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=I.getEinsumComputePath(a,l),p=u.length,f=null,m=i.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:y}=I.getEinsumPermutation(m,l[g]),C;I.isIdentityPermutation(x)?C=s[g]:(C=ce({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(C));let w=C.shape.slice();for(let v=0;v<y.length;++v)w.splice(y[v],0,1);b.arraysEqual(C.shape,w)||(C=et({inputs:{x:C},backend:e,attrs:{shape:w}}),d.push(C)),f===null?f=C:(f=Sf({inputs:{a:C,b:f},backend:e}),d.push(f))}h<p-1&&(c[h]>=0&&(f=xa({inputs:{x:f},backend:e,attrs:{axis:c[h]-(i.length-m),keepDims:!1}}),d.push(f)),m--)}for(let h of d)h!==f&&e.disposeIntermediateTensorInfo(h);return f}var KE={kernelName:Wa,backendName:"webgl",kernelFunc:NG};var EG="return (x >= 0.0) ? x : (exp(x) - 1.0);",$G=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,AG=ht({opSnippet:EG,packedOpSnippet:$G}),qE={kernelName:"Elu",backendName:"webgl",kernelFunc:AG};var RG="return (b >= 0.0) ? a : a * (b + 1.0);",DG=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,FG=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=M().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Dr(DG,o.shape,n.shape):new Ir(RG,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},jE={kernelName:Ha,backendName:"webgl",kernelFunc:FG};var _G=`
  return vec4(equal(a, b));
`,OG="return float(a == b);",MG=Gt({opSnippet:OG,packedOpSnippet:_G,dtype:"bool",cpuKernelImpl:ET}),XE={kernelName:bi,backendName:"webgl",kernelFunc:MG};var LG=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${I.ERF_P};
  float a1 = ${I.ERF_A1};
  float a2 = ${I.ERF_A2};
  float a3 = ${I.ERF_A3};
  float a4 = ${I.ERF_A4};
  float a5 = ${I.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,PG=ht({opSnippet:LG}),YE={kernelName:"Erf",backendName:"webgl",kernelFunc:PG};var zG=go+`
  return exp(x);
`,BG=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Fw=ht({opSnippet:zG,packedOpSnippet:BG,cpuKernelImpl:$T,dtype:"float32"}),ZE={kernelName:"Exp",backendName:"webgl",kernelFunc:Fw};function Dg(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,i=s.shape.length,a=s.shape.slice(),l=n;return n<0&&(b.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+n+1),a.splice(l,0,1),et({inputs:{x:s},backend:o,attrs:{shape:a}})}var JE={kernelName:cs,backendName:"webgl",kernelFunc:Dg};var QE="return exp(x) - 1.0;",VG=ht({opSnippet:QE,packedOpSnippet:QE,cpuKernelImpl:AT}),t2={kernelName:yi,backendName:"webgl",kernelFunc:VG};var Nf=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=o?`${n}.0`:"1.0",a;if(t==="real")a="return real * expR - imag * expI;";else if(t==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${a}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Fg(r,t,e){let o=e.texData.get(r.dataId),n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=et({inputs:{x:r},backend:e,attrs:{shape:[i,s]}}),l=a.shape,c=new Nf("real",l,t),u=new Nf("imag",l,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:l},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:l}],f=e.runWebGLProgram(c,p,"float32"),m=e.runWebGLProgram(u,p,"float32"),d=Sr({inputs:{real:f,imag:m},backend:e});e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m);let h=et({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(d),h}function GG(r){let{inputs:t,backend:e}=r,{input:o}=t;return Fg(o,!1,e)}var e2={kernelName:"FFT",backendName:"webgl",kernelFunc:GG};var _g=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Kn(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||b.inferDtype(n),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(o));return i.fill(n),t.makeTensorInfo(o,s,i)}else{let i=new _g(o,n),a=[[n]];return t.runWebGLProgram(i,[],s,a)}}var r2={kernelName:Ka,backendName:"webgl",kernelFunc:Kn};var Og=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var o2={kernelName:qa,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Og(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var n2="return floor(x);",UG=ht({opSnippet:n2,packedOpSnippet:n2,cpuKernelImpl:RT}),s2={kernelName:un,backendName:"webgl",kernelFunc:UG};var WG=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,HG=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,KG=Gt({opSnippet:WG,packedOpSnippet:HG,dtype:"int32"}),i2={kernelName:pn,backendName:"webgl",kernelFunc:KG};var Mg=class{constructor(t){this.variableNames=["A"];let e=de(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Lg=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=de(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var a2={kernelName:tu,backendName:"webgl",kernelFunc:qG},Vc,Ow=M().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function qG(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,i=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[l,c]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,l],p=[c,l,s];if(a||i){let h=M().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Vc==null||h!==Ow)&&(Ow=h,Vc=document.createElement("canvas").getContext("2d",{willReadFrequently:Ow})),Vc.canvas.width=l,Vc.canvas.height=c,Vc.drawImage(n,0,0,l,c),n=Vc.canvas}let f=e.makeTensorInfo(u,"int32");e.texData.get(f.dataId).usage=Ze.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(f.dataId),n);let m=M().getBool("WEBGL_PACK")?new Lg(p):new Mg(p),d=e.runWebGLProgram(m,[f],"int32");return e.disposeData(f.dataId),d}function jG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=I.convertConv2DDataFormat(u),g=I.computeConv2DInfo(n.shape,s.shape,l,p,c,f,!1,h),x,y=[],C=i!=null,w=a!=null,v=m==="leakyrelu",S=()=>{let A=[n,s],F=(_,z)=>{if(z==="NCHW"&&_.shape.length===1&&_.shape[0]!==1){let B=et({inputs:{x:_},backend:e,attrs:{shape:[_.shape[0],1,1]}});return y.push(B),B}return _};if(C&&A.push(F(i,u)),w&&A.push(F(a,u)),v){let _=e.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));A.push(_),y.push(_)}return A};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=bg({x:n,filter:s,convInfo:g,backend:e,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&M().getBool("WEBGL_EXP_CONV")){let A=m?Wn(m,!0):null,F=new Pc(g,C,A,w,v),_=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],z=S();x=e.runWebGLProgram(F,z,"float32",_)}else if(M().getBool("WEBGL_CONV_IM2COL"))x=yg({x:n,filter:s,convInfo:g,backend:e,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else{let A=m?Wn(m,!1):null,F=new Lc(g,C,A,w,v),_=S();x=e.runWebGLProgram(F,_,"float32")}let E=et({inputs:{x},backend:e,attrs:{shape:g.outShape}});return y.push(x),y.forEach(A=>e.disposeIntermediateTensorInfo(A)),E}var l2={kernelName:Fi,backendName:"webgl",kernelFunc:jG};function XG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dilations:u,dimRoundingMode:p,activation:f,leakyreluAlpha:m}=o,d=[],h=u;h==null&&(h=[1,1]),b.assert(I.eitherStridesOrDilationsAreOne(l,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${h}'`);let g=I.computeConv2DInfo(n.shape,s.shape,l,h,c,p,!0),x=M().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,y=f?Wn(f,x):null,C=[n,s],w=i!=null,v=a!=null,S=f==="leakyrelu";if(w&&C.push(i),v&&C.push(a),S){let _=e.makeTensorInfo([],"float32",b.createScalarValue(m,"float32"));C.push(_),d.push(_)}let E;x?E=new Bc(g,w,y,v,S):E=new zc(g,w,y,v,S);let A=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],F=e.runWebGLProgram(E,C,"float32",A);return d.forEach(_=>e.disposeIntermediateTensorInfo(_)),F}var c2={kernelName:_i,backendName:"webgl",kernelFunc:XG};var Pg=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=$t(o.length),i=`
    int index;`;for(let a=0;a<this.sliceDim;a++)i+=`
          index = round(getIndices(coords[0], ${a}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[a]};
          flattenIndex += index * ${this.strides[a]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function YG(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,i=s[s.length-1],a=b.sizeFromShape(o.shape),[l,c,u,p]=I.prepareAndValidate(o,n),f=et({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),m=et({inputs:{x:o},backend:e,attrs:{shape:[b.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),y=e.bufferSync(o),C=DT(x,y,o.dtype,c,i,u,p,o.shape,a);return e.makeTensorInfo(l,o.dtype,C.values)}let d=new Pg(i,p,[c,u],o.shape),h=e.runWebGLProgram(d,[m,f],m.dtype),g=et({inputs:{x:h},backend:e,attrs:{shape:l}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(h),g}var u2={kernelName:Gf,backendName:"webgl",kernelFunc:YG};var zg=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=$t(this.rank),n=ZG(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function ZG(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function Mw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o,l=b.parseAxisParam(i,n.shape)[0];if(M().get("DEBUG")){let y=e.readSync(s.dataId),C=n.shape[l];for(let w=0;w<y.length;++w){let v=y[w];b.assert(v<=C-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${C-1}]`)}}let c=I.segment_util.collectGatherOpShapeInfo(n,s,l,a),u=b.sizeFromShape(s.shape),p=[],f=et({inputs:{x:n},backend:e,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),m=et({inputs:{x:s},backend:e,attrs:{shape:[c.batchSize,u/c.batchSize]}});p.push(f),p.push(m);let d=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let y=e.bufferSync(m),C=e.bufferSync(f),w=FT(C,y,d);return p.forEach(v=>e.disposeIntermediateTensorInfo(v)),e.makeTensorInfo(c.outputShape,w.dtype,w.values)}let h=new zg(f.shape,d),g=e.runWebGLProgram(h,[f,m],f.dtype);p.push(g);let x=et({inputs:{x:g},backend:e,attrs:{shape:c.outputShape}});return p.forEach(y=>e.disposeIntermediateTensorInfo(y)),x}var p2={kernelName:ps,backendName:"webgl",kernelFunc:Mw};var JG="return float(a > b);",QG=`
  return vec4(greaterThan(a, b));
`,tU=Gt({opSnippet:JG,packedOpSnippet:QG,cpuKernelImpl:_T,dtype:"bool"}),f2={kernelName:wi,backendName:"webgl",kernelFunc:tU};var eU="return float(a >= b);",rU=`
  return vec4(greaterThanEqual(a, b));
`,oU=Gt({opSnippet:eU,packedOpSnippet:rU,dtype:"bool",cpuKernelImpl:OT}),m2={kernelName:fn,backendName:"webgl",kernelFunc:oU};function nU(r){let{inputs:t,backend:e}=r,{input:o}=t;return Fg(o,!0,e)}var d2={kernelName:Uf,backendName:"webgl",kernelFunc:nU};var sU="return float(!isnan(x) && !isinf(x));",iU=ht({opSnippet:sU,dtype:"bool"}),h2={kernelName:Ci,backendName:"webgl",kernelFunc:iU};var aU="return float(isinf(x));",lU=ht({opSnippet:aU,dtype:"bool"}),g2={kernelName:vi,backendName:"webgl",kernelFunc:lU};var cU="return float(isnan(x));",uU=ht({opSnippet:cU,dtype:"bool"}),x2={kernelName:Ii,backendName:"webgl",kernelFunc:uU};var pU="return float(a < b);",fU=`
  return vec4(lessThan(a, b));
`,mU=Gt({opSnippet:pU,packedOpSnippet:fU,cpuKernelImpl:MT,dtype:"bool"}),b2={kernelName:Si,backendName:"webgl",kernelFunc:mU};var dU="return float(a <= b);",hU=`
  return vec4(lessThanEqual(a, b));
`,gU=Gt({opSnippet:dU,packedOpSnippet:hU,cpuKernelImpl:LT,dtype:"bool"}),y2={kernelName:ki,backendName:"webgl",kernelFunc:gU};function xU(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=PT(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var w2={kernelName:Wf,backendName:"webgl",kernelFunc:xU};var bU=go+`
  return x < 0.0 ? 0./0. : log(x);
`,yU=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,wU=ht({opSnippet:bU,packedOpSnippet:yU,cpuKernelImpl:zT}),C2={kernelName:"Log",backendName:"webgl",kernelFunc:wU};var CU=go+`
  return log(1.0 + x);
`,vU=ht({opSnippet:CU}),v2={kernelName:mn,backendName:"webgl",kernelFunc:vU};var IU="return float(a >= 1.0 && b >= 1.0);",SU=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,kU=Gt({opSnippet:IU,packedOpSnippet:SU,dtype:"bool"}),I2={kernelName:Ti,backendName:"webgl",kernelFunc:kU};var TU="return float(!(x >= 1.0));",NU=ht({opSnippet:TU}),S2={kernelName:Ni,backendName:"webgl",kernelFunc:NU};var EU="return float(a >= 1.0 || b >= 1.0);",$U=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,AU=Gt({opSnippet:EU,packedOpSnippet:$U,dtype:"bool"}),k2={kernelName:Jc,backendName:"webgl",kernelFunc:AU};var Bg=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var Vg=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var RU=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o,c=M().getBool("WEBGL_PACK_NORMALIZATION")?new Vg(n.shape,s,i,a,l):new Bg(n.shape,s,i,a,l);return e.runWebGLProgram(c,[n],n.dtype)},T2={kernelName:"LRN",backendName:"webgl",kernelFunc:RU};var Gg=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var DU=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o,p=new Gg(n.shape,a,l,c,u);return e.runWebGLProgram(p,[n,s,i],n.dtype)},N2={kernelName:Xa,backendName:"webgl",kernelFunc:DU};function E2(r,t,e,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(r.shape)/n,a=et({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=_r(a,r.dtype,"max",o),c=et({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}function Lw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=u!=null,f=e.shouldExecuteOnCPU([n]),m=n;if(p){if(f){let C=e.texData.get(m.dataId).values,w=new Array(a);for(let E=0;E<w.length;E++)w[E]=n.shape[u[E]];let v=ga(C,n.shape,n.dtype,u,w);m=e.makeTensorInfo(w,n.dtype);let S=e.texData.get(m.dataId);S.values=v}else m=ti(n,u,e);c=I.getInnerMostAxes(c.length,a)}I.assertAxesAreInnerMostDims("max",c,a);let[d,h]=I.computeOutAndReduceShapes(m.shape,c),g=d;i&&(g=I.expandShapeToKeepDim(d,l));let x;if(f){let C=e.texData.get(m.dataId).values,w=BT(C,b.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let v=e.texData.get(x.dataId);v.values=w}else x=E2(m,h,g,e);return p&&e.disposeIntermediateTensorInfo(m),x}var $2={kernelName:"Max",backendName:"webgl",kernelFunc:Lw};var FU=_c+`
  return max(a, b);
`,_U=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Fr+`
  return result;
`,OU=Gt({opSnippet:FU,packedOpSnippet:_U,cpuKernelImpl:VT}),A2={kernelName:dn,backendName:"webgl",kernelFunc:OU};function MU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;en(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return Ie({inputs:{x:n},backend:e});let p=new Fo(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var R2={kernelName:ms,backendName:"webgl",kernelFunc:MU};function LU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dataFormat:l,dimRoundingMode:c}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,i,u,a,c,l),f=new ei(p,"max",!1);return e.runWebGLProgram(f,[n],n.dtype)}var D2={kernelName:ds,backendName:"webgl",kernelFunc:LU};var Ug=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,i=t.effectiveFilterWidth,a=s-1-t.padInfo.top,l=i-1-t.padInfo.left,c=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Wg=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=l-1-t.padInfo.front,f=c-1-t.padInfo.top,m=u-1-t.padInfo.left,d=l*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${f}, ${m});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${a}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function PU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=I.computePool3DInfo(i.shape,a,l,p,c,u),m=new ei(f,"max",!0),d=e.runWebGLProgram(m,[i],i.dtype),h=new Wg(f),g=e.runWebGLProgram(h,[n,d],i.dtype);return e.disposeIntermediateTensorInfo(d),g}var F2={kernelName:Za,backendName:"webgl",kernelFunc:PU};function zU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;en([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,f=I.computePool2DInfo(a.shape,l,c,1,u,p),m=!0,d=new Fo(f,"max",m),h=e.runWebGLProgram(d,[a],a.dtype),g=new Ug(f),x=e.runWebGLProgram(g,[n,h],a.dtype);return e.disposeIntermediateTensorInfo(h),x}var _2={kernelName:Ya,backendName:"webgl",kernelFunc:zU};function O2(r,t,e,o){let n=new Fo(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Fo(e,"max",!0,!0,t);let i=o.runWebGLProgram(n,[r],"float32");return[s,i]}var M2={kernelName:Hf,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];b.assert(I.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=I.computePool2DInfo(o.shape,n,s,c,i),[p,f]=O2(o,a,u,l);return[p,f]}};function L2(r,t,e,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(r.shape)/n,a=et({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=_r(a,"float32","mean",o),c=et({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}var P2={kernelName:hs,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,i=e,a=o.shape.length,l=b.parseAxisParam(s,o.shape),c=l,u=I.getAxesPermutation(c,a),p=u!=null,f=i.shouldExecuteOnCPU([o]),m=[],d=o;if(p){if(f){let w=i.texData.get(d.dataId).values,v=new Array(a);for(let A=0;A<v.length;A++)v[A]=o.shape[u[A]];let S=ga(w,o.shape,o.dtype,u,v);d=i.makeTensorInfo(v,o.dtype);let E=i.texData.get(d.dataId);E.values=S}else d=ti(o,u,i);m.push(d),c=I.getInnerMostAxes(c.length,a)}I.assertAxesAreInnerMostDims("sum",c,a);let[h,g]=I.computeOutAndReduceShapes(d.shape,c),x=h;n&&(x=I.expandShapeToKeepDim(h,l));let y=L2(d,g,x,i);for(let C of m)i.disposeIntermediateTensorInfo(C);return y}};function BU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=ce({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",c,a);let[f,m]=I.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=et({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=_r(h,h.dtype,"min",e),x;if(i){let y=I.expandShapeToKeepDim(f,l);x=et({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=et({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var z2={kernelName:"Min",backendName:"webgl",kernelFunc:BU};var VU=_c+`
  return min(a, b);
`,GU=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Fr+`
  return result;
`,UU=Gt({opSnippet:VU,packedOpSnippet:GU,cpuKernelImpl:GT}),B2={kernelName:hn,backendName:"webgl",kernelFunc:UU};var Hg=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=$t(n),i=e.map(u=>u[0]).join(","),a=e.map((u,p)=>u[0]+t[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var Kg=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=$t(n),i=e.map(d=>d[0]).join(","),a=e.map((d,h)=>d[0]+t[h]).join(","),l=ve("rc",n),c=ve("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=o==="reflect"?0:1,m="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${f};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${f};
        }
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${f}) +
                gte * ((end - 1) * 2 - source + ${f});
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
        rc = outputLoc;
        ${l[n-2]} += 1;
        if(${l[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${c.join()}), ${p});
          ${l[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${c.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${m}
        setOutput(result);
      }
    `}};var WU=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,i=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Kg(o.shape,n,s):new Hg(o.shape,n,s);return t.runWebGLProgram(i,[o],o.dtype)},V2={kernelName:Ja,backendName:"webgl",kernelFunc:WU};var HU=`if (b == 0.0) return NAN;
  return mod(a, b);`,KU=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Fr+`
  return result;
`,qU=Gt({opSnippet:HU,packedOpSnippet:KU}),G2={kernelName:"Mod",backendName:"webgl",kernelFunc:qU};var qg=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var jU=`
if (a == b) {
  return 1.0;
};
return a / b;`,XU=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,Pw=Gt({opSnippet:jU,packedOpSnippet:XU,checkOutOfBounds:!0}),U2={kernelName:cn,backendName:"webgl",kernelFunc:Pw};var W2="return a - b;",zw=Gt({opSnippet:W2,packedOpSnippet:W2,supportsComplex:!0,cpuKernelImpl:cN}),H2={kernelName:"Sub",backendName:"webgl",kernelFunc:zw};function Bw(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=b.parseAxisParam([s],n.shape),a=Lw({inputs:{x:n},backend:e,attrs:{reductionIndices:i,keepDims:!1}}),l=I.expandShapeToKeepDim(a.shape,i),c=et({inputs:{x:a},backend:e,attrs:{shape:l}}),u=zw({inputs:{a:n,b:c},backend:e}),p=Fw({inputs:{x:u},backend:e}),f=xa({inputs:{x:p},backend:e,attrs:{axis:i,keepDims:!1}}),m=et({inputs:{x:f},backend:e,attrs:{shape:l}}),d=Pw({inputs:{a:p,b:m},backend:e});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),d}var K2={kernelName:$s,backendName:"webgl",kernelFunc:Bw};function YU(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o,l=a?n:Bw({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),c=l.shape[0],u=l.shape[1],p=new qg(c,u,s),f=[[i]],m=e.runWebGLProgram(p,[l],"int32",f);return a||e.disposeIntermediateTensorInfo(l),m}var q2={kernelName:Kf,backendName:"webgl",kernelFunc:YU};var ZU=Ae+`
  return -x;
`,JU=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function QU(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[i,a]=WT(s.values,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,i)}let n;return M().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new vr(o.shape,JU):n=new He(o.shape,ZU),e.runWebGLProgram(n,[o],o.dtype)}var j2={kernelName:"Neg",backendName:"webgl",kernelFunc:QU};var tW=Ye.nonMaxSuppressionV3Impl;function eW(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=tW(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var X2={kernelName:Qa,backendName:"webgl",kernelFunc:eW};var rW=Ye.nonMaxSuppressionV4Impl;function oW(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:f,validOutputs:m}=rW(u,p,i,a,l,c);return[e.makeTensorInfo([f.length],"int32",new Int32Array(f)),e.makeTensorInfo([],"int32",new Int32Array([m]))]}var Y2={kernelName:tl,backendName:"webgl",kernelFunc:oW};var nW=Ye.nonMaxSuppressionV5Impl;function sW(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),f=i,m=a,d=l,h=c,{selectedIndices:g,selectedScores:x}=nW(u,p,f,m,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var Z2={kernelName:el,backendName:"webgl",kernelFunc:sW};var jg=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var iW=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o,c=b.sizeFromShape(n.shape),u=new jg(c,i,a,l),p=et({inputs:{x:n},backend:e,attrs:{shape:[c]}}),f=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let m=[...n.shape,i],d=et({inputs:{x:f},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(f),d},J2={kernelName:xs,backendName:"webgl",kernelFunc:iW};function Ef(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=Hn({inputs:{input:o},backend:e}),s=Ef({inputs:{x:n},backend:e}),i=ya({inputs:{input:o},backend:e}),a=Ef({inputs:{x:i},backend:e}),l=Sr({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Kn({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var Q2={kernelName:Ds,backendName:"webgl",kernelFunc:Ef};function t$(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Hn({inputs:{input:o},backend:e}),s=t$({inputs:{x:n},backend:e}),i=ya({inputs:{input:o},backend:e}),a=Ef({inputs:{x:i},backend:e}),l=Sr({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Kn({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var e$={kernelName:gs,backendName:"webgl",kernelFunc:t$};function aW(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Dg({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=Dg({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=Dw({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var r$={kernelName:bs,backendName:"webgl",kernelFunc:aW};var Xg=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=$t(n),i=e.map(c=>c[0]).join(","),a=e.map((c,u)=>c[0]+t[u]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Yg=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=$t(n),i=e.map(h=>h[0]).join(","),a=e.map((h,g)=>h[0]+t[g]).join(","),l=ve("rc",n),c=ve("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=[`${s} rc = outputLoc;`,`${l[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${l[n-2]} += 1;
       if(${l[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${l[n-1]} += 1;
         if(${u}) {`],m=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${f[h]}
        if (${m}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${c.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var Vw=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;if(b.sizeFromShape(n.shape)===0){let c=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return Kn({backend:e,attrs:{shape:c,value:i,dtype:n.dtype}})}let a=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Yg(n.shape,s,i):new Xg(n.shape,s,i),l=[[i]];return e.runWebGLProgram(a,[n],n.dtype,l)},o$={kernelName:ys,backendName:"webgl",kernelFunc:Vw};var lW=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,cW=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Fr+`
  return result;
`,uW=Gt({opSnippet:lW,packedOpSnippet:cW}),n$={kernelName:"Pow",backendName:"webgl",kernelFunc:uW};function pW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=[],c=b.parseAxisParam(s,n.shape),u=c,p=I.getAxesPermutation(u,a),f=n;p!=null&&(f=ce({inputs:{x:n},backend:e,attrs:{perm:p}}),u=I.getInnerMostAxes(u.length,a),l.push(f)),I.assertAxesAreInnerMostDims("prod",u,a);let m;if(e.shouldExecuteOnCPU([f])){let d=e.texData.get(f.dataId).values,{outVals:h,outShape:g,outDtype:x}=KT(f.shape,f.dtype,d,u);m=e.makeTensorInfo(g,x,h)}else{let[d,h]=I.computeOutAndReduceShapes(f.shape,u),g=b.sizeFromShape(h),x=et({inputs:{x:f},backend:e,attrs:{shape:[-1,g]}}),y=Bi(n.dtype),C=_r(x,y,"prod",e);m=et({inputs:{x:C},backend:e,attrs:{shape:d}}),l.push(x),l.push(C)}if(i){l.push(m);let d=I.expandShapeToKeepDim(m.shape,c);m=et({inputs:{x:m},backend:e,attrs:{shape:d}})}return l.forEach(d=>e.disposeIntermediateTensorInfo(d)),m}var s$={kernelName:rl,backendName:"webgl",kernelFunc:pW};function fW(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.readSync(x.dataId)),c=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(i.dataId),[f,m,d]=qT(l,c,u,s.shape,s.dtype,p,i.shape,a),h=f.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,m);return h.concat([g])}var i$={kernelName:qf,backendName:"webgl",kernelFunc:fW};function mW(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=jT(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),f=e.makeTensorInfo([u.length],o.dtype,u);return[p,f]}var a$={kernelName:jf,backendName:"webgl",kernelFunc:mW};function dW(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(i.dataId),f=a.map(g=>e.readSync(g.dataId)),m=a.map(g=>g.shape),[d,h]=XT(c,n.shape,u,s.shape,s.dtype,p,i.shape,f,m,l);return e.makeTensorInfo(d,s.dtype,h)}var l$={kernelName:Xf,backendName:"webgl",kernelFunc:dW};var Gw=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:i}=e,a=YT(o,n,s,i);return t.makeTensorInfo([a.length],i,a)},c$={kernelName:ol,backendName:"webgl",kernelFunc:Gw};var hW="return 1.0 / x;",gW=ht({opSnippet:hW}),u$={kernelName:$i,backendName:"webgl",kernelFunc:gW};var xW=Ae+`
  return (x < 0.0) ? 0.0 : x;
`,bW=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,yW=ht({opSnippet:xW,packedOpSnippet:bW}),p$={kernelName:xn,backendName:"webgl",kernelFunc:yW};var wW=Ae+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,CW=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,vW=ht({opSnippet:wW,packedOpSnippet:CW}),f$={kernelName:bn,backendName:"webgl",kernelFunc:vW};var Zg=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f;s?f="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Jg=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f;s?f="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function IW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=M().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Jg(n.shape,l,c,s,i):new Zg(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],"float32")}var m$={kernelName:Is,backendName:"webgl",kernelFunc:IW};var Qg=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,h=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function SW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new Qg(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var d$={kernelName:il,backendName:"webgl",kernelFunc:SW};var tx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var ex=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function kW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=M().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new ex(n.shape,l,c,s,i):new tx(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],n.dtype)}var h$={kernelName:vs,backendName:"webgl",kernelFunc:kW};var rx=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,h=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function TW(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new rx(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var g$={kernelName:sl,backendName:"webgl",kernelFunc:TW};var ox=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=a=>e.indexOf(a)!==-1&&t[a]!==1?`${t[a]} - coords[${a}] - 1`:`coords[${a}]`,s=t.map((a,l)=>n(l)).join(","),i=$t(o);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var nx=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=ve("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,i=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,a=$t(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${a} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(n.slice())};
          if(${s}){
            result.g = ${c(n.slice())};
          }
          if(${i}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(d){return f(d)}function c(d){return d[o-1]="("+d[o-1]+" + 1)",f(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",f(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",f(d)}function f(d){let h=t.map((y,C)=>m(C,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function m(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function NW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return Ie({inputs:{x:n},backend:e});let l=M().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new nx(n.shape,a):new ox(n.shape,a);return e.runWebGLProgram(l,[n],n.dtype)}var x$={kernelName:Ss,backendName:"webgl",kernelFunc:NW};var sx=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var b$={kernelName:cl,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=new sx(o.shape,s),[c,u]=I.getImageCenter(i,o.shape[1],o.shape[2]),p=[[c,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(l,[o],o.dtype,p)}};var EW=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,$W=ht({opSnippet:EW}),y$={kernelName:yn,backendName:"webgl",kernelFunc:$W};var AW="return inversesqrt(x);",RW=ht({opSnippet:AW,cpuKernelImpl:ZT}),w$={kernelName:wn,backendName:"webgl",kernelFunc:RW};var ri=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let c=$t(s.length),u=$t(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${f});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${g}, sum, float(found)));
        }
      `}};var ix=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let c=$t(s.length),u=$t(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides",y=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${f});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${y};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${g}, sum, found));
        }
      `}};function DW(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(s,n,i),f=[p/c,c];if(p===0)return e.makeTensorInfo(i,n.dtype);let m=et({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),d=et({inputs:{x:s},backend:e,attrs:{shape:[l,c]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g;M().getBool("WEBGL_PACK")?g=new ix(l,a,m.shape.length,d.shape.length,u,f):g=new ri(l,a,m.shape.length,d.shape.length,u,f);let x=e.runWebGLProgram(g,[d,m,h],d.dtype),y=et({inputs:{x},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),y}var C$={kernelName:Yf,backendName:"webgl",kernelFunc:DW};var ax=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,a=M().getNumber("WEBGL_VERSION")===2?s:i,l=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function FW(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=new ax(n.shape[0],n.shape[1],s.shape[1],i),l=[[n.shape[1]]];return e.runWebGLProgram(a,[n,s],"int32",l)}var v$={kernelName:Jf,backendName:"webgl",kernelFunc:FW};var lx=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],c=[];for(let u=0;u<e.length;u++)c.push(`${a[u]}`),u<t&&l.push(`${a[u]}`);n=l.join(),s=c.join()}let i=$t(o);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function _W(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,i=new lx(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(i,[o,n,s],Te(n.dtype,s.dtype))}var I$={kernelName:ks,backendName:"webgl",kernelFunc:_W};var OW=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${I.SELU_SCALEALPHA};
  float scale = ${I.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,MW=ht({opSnippet:OW}),S$={kernelName:Cn,backendName:"webgl",kernelFunc:MW};var LW=go+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,PW=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,zW=ht({opSnippet:LW,packedOpSnippet:PW,cpuKernelImpl:QT}),k$={kernelName:In,backendName:"webgl",kernelFunc:zW};var BW=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,VW=ht({opSnippet:BW}),T$={kernelName:Ai,backendName:"webgl",kernelFunc:VW};var GW=go+`
  return sin(x);
`,UW=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Fr}
  return result;
`,WW=ht({opSnippet:GW,packedOpSnippet:UW}),N$={kernelName:"Sin",backendName:"webgl",kernelFunc:WW};var HW=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,KW=ht({opSnippet:HW}),E$={kernelName:vn,backendName:"webgl",kernelFunc:KW};var qW=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,jW=ht({opSnippet:qW}),$$={kernelName:Sn,backendName:"webgl",kernelFunc:jW};var XW=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((x,y)=>x*y),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<n.shape.length;++x)l.push([0,0]);let c=[],u=Vw({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),p=I.getReshaped(u.shape,s,a,!1),f=I.getPermuted(p.length,s.length,!1),m=I.getReshapedPermuted(u.shape,s,a,!1),d=et({inputs:{x:u},backend:e,attrs:{shape:p}}),h=ce({inputs:{x:d},backend:e,attrs:{perm:f}}),g=et({inputs:{x:h},backend:e,attrs:{shape:m}});return c.push(u),c.push(d),c.push(h),c.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},A$={kernelName:Ns,backendName:"webgl",kernelFunc:XW};function YW(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.readSync(o.dataId),l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(i.dataId)[0],[p,f,m,d,h]=eN(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(f,o.dtype,p),e.makeTensorInfo([f[0]],n.dtype,m),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var R$={kernelName:Qf,backendName:"webgl",kernelFunc:YW};function ZW(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.readSync(n.dataId)),a=e.readSync(o.dataId),l=Array.from(e.readSync(s.dataId)),[c,u,p]=rN(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var D$={kernelName:tm,backendName:"webgl",kernelFunc:ZW};function JW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=Uh(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var F$={kernelName:em,backendName:"webgl",kernelFunc:JW};function QW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=Uh(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var _$={kernelName:rm,backendName:"webgl",kernelFunc:QW};function t4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:f}=I.calculateShapes(s,n,a),m=!1;if(s.dtype==="string"){let x=e.bufferSync(n),y=e.bufferSync(s),C=b.decodeString(e.readSync(i.dataId)[0]),w=JT(x,y,a,f,u,c,l,p,C,m);return e.makeTensorInfo(a,w.dtype,w.values)}let d=new ri(c,l,n.shape.length,s.shape.length,p,[f,1],m),h=e.runWebGLProgram(d,[s,n,i],s.dtype),g=et({inputs:{x:h},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(h),g}var O$={kernelName:om,backendName:"webgl",kernelFunc:t4};function e4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=I.prepareSplitSize(n,s,a),c=n.shape.length,u=new Array(c).fill(0),p=n.shape.slice();return l.map(f=>{let m=[...p];m[a]=f;let d=_o({inputs:{x:n},backend:e,attrs:{begin:u,size:m}});return u[a]+=f,d})}var M$={kernelName:Es,backendName:"webgl",kernelFunc:e4};var L$="return sqrt(x);",r4=ht({opSnippet:L$,packedOpSnippet:L$,cpuKernelImpl:oN}),P$={kernelName:kn,backendName:"webgl",kernelFunc:r4};var o4="return x * x;",n4=ht({opSnippet:o4}),z$={kernelName:al,backendName:"webgl",kernelFunc:n4};var B$="return (a - b) * (a - b);",s4=Gt({opSnippet:B$,packedOpSnippet:B$}),V$={kernelName:Ri,backendName:"webgl",kernelFunc:s4};function i4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),i=I.fromUint8ToStringArray(s),a=nN(i,"string",o);return e.makeTensorInfo(n.shape,"string",a)}var G$={kernelName:Qc,backendName:"webgl",kernelFunc:i4};function a4({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=Ae+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new He(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var U$={kernelName:Nn,backendName:"webgl",kernelFunc:a4};var cx=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=$t(o.length),i=$t(o.length),a="";if(n===1)a="coords * strides + begin";else{let l=0;a=o.map((c,u)=>(l++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${l-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function l4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:f}=o,{finalShapeSparse:m,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:C,strides:w}=Le.sliceInfo(n.shape,s,i,a,l,c,u,p,f),v;if(h)v=et({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=Le.computeOutShape(y,C,w),A=_o({inputs:{x:n},backend:e,attrs:{begin:y,size:E}});v=et({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else if(e.shouldExecuteOnCPU([n])){let A=e.readSync(n.dataId),F=gt(n.shape,n.dtype,A),_=sN(m,F,w,y);v=e.makeTensorInfo(d,n.dtype,_.values)}else{let A=new cx(y,w,m);v=e.runWebGLProgram(A,[n],n.dtype)}let S=et({inputs:{x:v},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(v),S}var W$={kernelName:nm,backendName:"webgl",kernelFunc:l4};function c4(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,f=e.readSync(u.dataId),m=e.readSync(p.dataId),[d,h]=iN(f,m,n,s,i,a,l,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var H$={kernelName:sm,backendName:"webgl",kernelFunc:c4};function u4(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.readSync(s.dataId),l=e.readSync(i.dataId)[0],[c,u,p]=aN(a,l,n),f=u.length;return[e.makeTensorInfo([f,2],"int32",c),e.makeTensorInfo([f],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var K$={kernelName:im,backendName:"webgl",kernelFunc:u4};function p4(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.readSync(s.dataId),a=lN(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var q$={kernelName:am,backendName:"webgl",kernelFunc:p4};var f4="return tan(x);",m4=ht({opSnippet:f4}),j$={kernelName:"Tan",backendName:"webgl",kernelFunc:m4};var d4=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,h4=ht({opSnippet:d4}),X$={kernelName:Tn,backendName:"webgl",kernelFunc:h4};function g4(r){let{inputs:t,backend:e,attrs:o}=r,{tensor:n,indices:s,updates:i}=t,{}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(i,s,n.shape),f=[p/c,c];if(p===0)return e.makeTensorInfo(n.shape,s.dtype);let m=et({inputs:{x:s},backend:e,attrs:{shape:[l,a]}}),d=et({inputs:{x:i},backend:e,attrs:{shape:[l,c]}}),h=et({inputs:{x:n},backend:e,attrs:{shape:f}}),g=new ri(l,a,m.shape.length,d.shape.length,u,f,!1,!0),x=e.runWebGLProgram(g,[d,m,h],h.dtype),y=et({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(x),y}var Y$={kernelName:Zf,backendName:"webgl",kernelFunc:g4};var ux=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[i]*e[i];this.outputShape=o,this.rank=o.length;let n=$t(this.rank),s=x4(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function x4(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function Uw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let l=e.readSync(n.dataId),c=n.dtype==="string"?l.map(f=>b.decodeString(f)):l,u=gt(n.shape,n.dtype,c),p=uN(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new ux(n.shape,s);return e.runWebGLProgram(i,[n],n.dtype)}var Z$={kernelName:zo,backendName:"webgl",kernelFunc:Uw};var px=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},fx=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function Ca(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function J$(r){let t=1;for(;t<r;)t*=2;return t}function b4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o,a=M().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=M().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(e.shouldExecuteOnCPU([n])||u<a||s>l){let _=e.readSync(n.dataId),[z,B]=pN(_,c,n.dtype,s,i);return[e.makeTensorInfo(z.shape,z.dtype,z.values),e.makeTensorInfo(B.shape,B.dtype,B.values)]}if(s===0)return c[c.length-1]=0,[e.makeTensorInfo(c,n.dtype,[]),e.makeTensorInfo(c,"int32",[])];if(u===1)return[n,Kn({attrs:{shape:c,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),f=p!==null&&p.isPacked,m=f?e.unpackTensor(n):n,h=b.sizeFromShape(c)/u,g=et({inputs:{x:m},attrs:{shape:[h,u]},backend:e});f&&Ca(e,m);let x=J$(s),y=J$(u),C=null,w=()=>C===null?[g,g]:[g,C],v=(_,z,B)=>{let V=w(),W=new px(B),q=[[u],[C===null?1:0],[Number.NEGATIVE_INFINITY],[_],[z]],Y=C;C=e.runWebGLProgram(W,V,"int32",q),Ca(e,Y)};for(let _=1;_<x;_*=2){let z=_*2;for(let B=_;B>=1;B/=2)v(z,B,[h,y])}for(let _=y;_>x;_/=2){let z=w(),B=new fx([h,_/2]),W=[[u],[C===null?1:0],[x]],G=C;C=e.runWebGLProgram(B,z,"int32",W),Ca(e,G);let q=x/2,Y=q*2;for(let H=q;H>=1;H/=2)v(Y,H,C.shape)}let S=C;C=_o({inputs:{x:C},backend:e,attrs:{begin:0,size:[h,s]}}),Ca(e,S);let E=Mw({inputs:{x:g,indices:C},backend:e,attrs:{axis:1,batchDims:1}});Ca(e,g);let A=c.slice(0,-1);A.push(s),S=C,C=et({inputs:{x:C},attrs:{shape:A},backend:e}),Ca(e,S);let F=E;return E=et({inputs:{x:E},attrs:{shape:A},backend:e}),Ca(e,F),[E,C]}var Q$={kernelName:lm,backendName:"webgl",kernelFunc:b4};var mx=class{constructor(t,e,o,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=o==="nearest"?1:2,l;switch(n){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${a} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function y4(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=o,[u,p,f,m]=n.shape,[d,h]=c??[p,f],g=[u,d,h,m],x=new mx(p,f,i,a,l,g);return e.runWebGLProgram(x,[n,s],"float32")}var tA={kernelName:ll,backendName:"webgl",kernelFunc:y4};function w4(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;en(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=o.readSync(s.dataId),{outputValues:a,outputShape:l,indices:c}=fN(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var eA={kernelName:cm,backendName:"webgl",kernelFunc:w4};function C4(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,l=n.shape[s],c=new Array(a-1),u=0;for(let h=0;h<a;h++)h!==s&&(c[u++]=i.shape[h]);let p=[],f=new Array(a).fill(0),m=i.shape.slice();m[s]=1;let d=new Array(l);for(let h=0;h<d.length;h++){f[s]=h;let g=_o({inputs:{x:i},backend:e,attrs:{begin:f,size:m}}),x=et({inputs:{x:g},backend:e,attrs:{shape:c}});d[h]=x,p.push(g)}return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var rA={kernelName:As,backendName:"webgl",kernelFunc:C4};var dx=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,i=t.numSegments,a=i*Math.ceil(s/o);this.outputShape=[n,a];let l="0.0",c="sumValue",u=Math.floor(o/4)*4,p=o%4,f=`
        sumValue += dot(values, segFilter);
    `,m="";s%o>0&&(m=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${m}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${f}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${f}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function v4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o,a=n.shape.length,l=[],c=0,u=I.getAxesPermutation([c],a),p=n;u!=null&&(p=ce({inputs:{x:n},backend:e,attrs:{perm:u}}),l.push(p),c=I.getInnerMostAxes(1,a)[0]);let f=I.segment_util.computeOutShape(p.shape,c,i),m=b.sizeFromShape([p.shape[c]]),d=et({inputs:{x:p},backend:e,attrs:{shape:[-1,m]}});l.push(d);let h=Bi(n.dtype),g=(w,v,S,E,A)=>{let F=w.shape[0],_=w.shape[1],z=I.segment_util.segOpComputeOptimalWindowSize(_,A),B={windowSize:z,inSize:_,batchSize:F,numSegments:A},V=new dx(B,v),W=e.compileAndRun(V,[w,S],E);if(l.push(W),W.shape[1]===A)return W;let G=Gw({backend:e,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),q=Uw({inputs:{x:G},backend:e,attrs:{reps:[_/z]}});return l.push(G),l.push(q),g(W,v,q,E,A)},x=g(d,"unsortedSegmentSum",s,h,i),y=et({inputs:{x},backend:e,attrs:{shape:f}}),C=y;if(u!=null){l.push(y);let w=I.getUndoAxesPermutation(u);C=ce({inputs:{x:C},backend:e,attrs:{perm:w}})}return l.forEach(w=>e.disposeIntermediateTensorInfo(w)),C}var oA={kernelName:Rs,backendName:"webgl",kernelFunc:v4};var I4=[zN,VN,GN,UN,HN,KN,qN,jN,ZN,JN,QN,tE,eE,rE,oE,nE,sE,iE,aE,lE,cE,pE,fE,mE,dE,bE,wE,CE,$N,IE,kE,TE,NE,EE,$E,AE,RE,DE,FE,_E,LE,PE,zE,BE,VE,GE,UE,WE,HE,KE,qE,jE,XE,YE,ZE,JE,t2,e2,r2,o2,s2,i2,a2,l2,c2,u2,p2,f2,m2,EN,d2,SE,h2,g2,x2,AN,b2,y2,w2,C2,v2,I2,S2,k2,T2,N2,$2,A2,R2,D2,F2,_2,M2,P2,z2,B2,V2,G2,q2,FN,j2,X2,Y2,Z2,hE,J2,e$,r$,o$,n$,RN,s$,i$,a$,l$,c$,gE,U2,u$,p$,f$,ON,m$,d$,h$,g$,x$,b$,y$,w$,C$,v$,I$,S$,k$,T$,N$,E$,uE,K2,$$,A$,R$,D$,F$,_$,O$,M$,P$,z$,V$,G$,U$,W$,H$,K$,q$,H2,LN,j$,X$,Y$,Z$,Q$,tA,PN,eA,rA,oA,Q2];for(let r of I4)pm(r);var S4=Ye.whereImpl,$f=class r extends sn{nextDataId(){return r.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new ni(this,jr())}write(t,e,o){this.firstUse&&(this.firstUse=!1,M().get("IS_NODE")&&I.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return I.mergeRealAndImagArrays(n,s)}return b.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return gt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return gt(t.shape,t.dtype,e)}makeOutput(t,e,o){return jr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=b.now();return t(),{kernelMs:b.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){Z([t],"where");let e=this.readSync(t.dataId);return S4(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};$f.nextDataId=0;vm("cpu",()=>new $f,1);var Ww=St("Elu",r=>r>=0?r:Math.exp(r)-1),nA={kernelName:"Elu",backendName:"cpu",kernelFunc:Ww};function Hw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;Z([n],"leakyRelu");let i=b.sizeFromShape(n.shape),a=e.data.get(n.dataId).values,l=b.getTypedArrayFromDType("float32",i);for(let c=0;c<a.length;c++)l[c]=a[c]<0?s*a[c]:a[c];return e.makeTensorInfo(n.shape,"float32",l)}var sA={kernelName:fs,backendName:"cpu",kernelFunc:Hw};var k4=Ot((r,t)=>r<0?t*r:r);function Kw(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;Z([o,n],"prelu");let s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,[a,l]=k4(o.shape,n.shape,s,i,"float32");return e.makeTensorInfo(l,"float32",a)}var iA={kernelName:ws,backendName:"cpu",kernelFunc:Kw};var qw=St(xn,r=>Math.max(0,r)),aA={kernelName:xn,backendName:"cpu",kernelFunc:qw};var jw=St(bn,r=>Math.min(Math.max(0,r),6)),lA={kernelName:bn,backendName:"cpu",kernelFunc:jw};function va(r,t,e,o,n){if(e==="linear")return Je({inputs:{x:t},backend:r});if(e==="relu")return qw({inputs:{x:t},backend:r});if(e==="elu")return Ww({inputs:{x:t},backend:r});if(e==="relu6")return jw({inputs:{x:t},backend:r});if(e==="prelu")return Kw({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return Hw({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return dw({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function Mt(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(s,i),l=b.sizeFromShape(a);b.assert(i===l,()=>`The new shape (${a}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let c=e.data.get(n.dataId);if(c.complexTensorInfos!=null){let u=c.complexTensorInfos.real,p=c.complexTensorInfos.imag;u.shape=a,p.shape=a}return{dataId:n.dataId,shape:a,dtype:n.dtype}}var cA={kernelName:Cs,backendName:"cpu",kernelFunc:Mt};function Xw(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;Z([n,s],"matMul");let l=n.shape.length,c=s.shape.length,u=i?n.shape[l-2]:n.shape[l-1],p=a?s.shape[c-1]:s.shape[c-2],f=i?n.shape[l-1]:n.shape[l-2],m=a?s.shape[c-2]:s.shape[c-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=b.sizeFromShape(d),x=b.sizeFromShape(h),C=$r.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([f,m]);b.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${i} and transposeB=${a} must match.`);let w=i?[g,u,f]:[g,f,u],v=a?[x,m,p]:[x,p,m],S=Mt({inputs:{x:n},backend:e,attrs:{shape:w}}),E=Mt({inputs:{x:s},backend:e,attrs:{shape:v}}),A=i?S.shape[1]:S.shape[2],F=i?S.shape[2]:S.shape[1],_=a?E.shape[1]:E.shape[2],z=Math.max(g,x),B=e.data.get(S.dataId).values,V=e.data.get(E.dataId).values,W=b.computeStrides(S.shape),G=b.computeStrides(E.shape),[q,Y,H]=i?[W[0],1,W[1]]:[W[0],W[1],1],[J,nt,rt]=a?[1,G[1],G[0]]:[G[1],1,G[0]],lt=F*_,st=gt([z,F,_],S.dtype),ct=st.values,it=e.blockSize;for(let dt=0;dt<z;dt++){let wt=dt%g,Et=dt%x;for(let kt=0;kt<F;kt+=it){let Rt=Math.min(kt+it,F);for(let Lt=0;Lt<_;Lt+=it){let qt=Math.min(Lt+it,_);for(let se=0;se<A;se+=it){let ue=Math.min(se+it,A);for(let R=kt;R<Rt;R++)for(let U=Lt;U<qt;U++){let j=0;for(let tt=se;tt<ue;tt++){let ot=B[wt*q+R*Y+tt*H],bt=V[tt*J+U*nt+Et*rt];j+=ot*bt}ct[dt*lt+(R*_+U)]+=j}}}}}return e.disposeIntermediateTensorInfo(S),e.disposeIntermediateTensorInfo(E),e.makeTensorInfo(C,st.dtype,st.values)}var uA={kernelName:ts,backendName:"cpu",kernelFunc:Xw};function T4(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o,f,m,d,h=[];f=Xw({inputs:{a:n,b:s},attrs:{transposeA:l,transposeB:c},backend:e}),i&&(m=rn({inputs:{a:f,b:i},backend:e}),h.push(f),f=m),u&&(d=va(e,f,u,a,p),h.push(f),f=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return f}var pA={kernelName:Di,backendName:"cpu",kernelFunc:T4};var N4=St(ui,r=>Math.acos(r)),fA={kernelName:ui,backendName:"cpu",kernelFunc:N4};var E4=St(pi,r=>Math.acosh(r)),mA={kernelName:pi,backendName:"cpu",kernelFunc:E4};function $4(r){let{inputs:t,backend:e}=r,o=t;Z(t,"addN");let n=o.map(a=>e.data.get(a.dataId).values),s=gt(o[0].shape,o[0].dtype),i=s.values;for(let a=0;a<o.length;a++){let l=n[a];for(let c=0;c<i.length;c++)i[c]+=l[c]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var dA={kernelName:$a,backendName:"cpu",kernelFunc:$4};function A4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;Z(n,"all");let a=b.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=he({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("all",l,u.shape.length);let[p,f]=I.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,C=h[y];for(let w=0;w<m;++w){let v=h[y+w];C=C&&v}d[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=I.expandShapeToKeepDim(p,a),y=Mt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var hA={kernelName:"All",backendName:"cpu",kernelFunc:A4};function R4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;Z(n,"any");let a=b.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=he({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("any",l,u.shape.length);let[p,f]=I.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,C=h[y];for(let w=0;w<m;++w){let v=h[y+w];C=C||v}d[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=I.expandShapeToKeepDim(p,a),y=Mt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var gA={kernelName:"Any",backendName:"cpu",kernelFunc:R4};function D4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;Z(n,"argMax");let i=b.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=he({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],I.assertAxesAreInnerMostDims("argMax",i,l.shape.length);let[u,p]=I.computeOutAndReduceShapes(l.shape,i),f=b.sizeFromShape(u),m=b.makeZerosTypedArray(f,"int32"),d=b.sizeFromShape(p),h=e.data.get(l.dataId).values;for(let g=0;g<m.length;++g){let x=g*d,y=h[x],C=0;for(let w=0;w<d;++w){let v=h[x+w];v>y&&(y=v,C=w)}m[g]=C}return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",m)}var xA={kernelName:Zn,backendName:"cpu",kernelFunc:D4};function F4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;Z(n,"argMin");let i=b.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=he({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],I.assertAxesAreInnerMostDims("argMin",i,l.shape.length);let[u,p]=I.computeOutAndReduceShapes(l.shape,i),f=b.sizeFromShape(u),m=b.makeZerosTypedArray(f,"int32"),d=b.sizeFromShape(p),h=e.data.get(l.dataId).values;for(let g=0;g<m.length;++g){let x=g*d,y=h[x],C=0;for(let w=0;w<d;++w){let v=h[x+w];v<y&&(y=v,C=w)}m[g]=C}return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",m)}var bA={kernelName:Aa,backendName:"cpu",kernelFunc:F4};var _4=St(fi,r=>Math.asin(r)),yA={kernelName:fi,backendName:"cpu",kernelFunc:_4};var O4=St(mi,r=>Math.asinh(r)),wA={kernelName:mi,backendName:"cpu",kernelFunc:O4};var M4=St(di,r=>Math.atan(r)),CA={kernelName:di,backendName:"cpu",kernelFunc:M4};var L4=Ot((r,t)=>Math.atan2(r,t)),P4=Pt(gi,L4),vA={kernelName:gi,backendName:"cpu",kernelFunc:P4};var z4=St(hi,r=>Math.atanh(r)),IA={kernelName:hi,backendName:"cpu",kernelFunc:z4};function Gc(r,t,e,o,n,s){let i=n.strideHeight,a=n.strideWidth,l=n.dilationHeight,c=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,f=n.padInfo.top,m=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=gt(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],y=n.outShape[2]*n.outShape[3],C=n.outShape[3];for(let w=0;w<n.batchSize;++w){let v=w*x,S=w*o[0];for(let E=0;E<n.inChannels;++E)for(let A=0;A<n.outHeight;++A){let F=A*i-f,_=Math.max(0,F),z=Math.min(n.inHeight,u+F),B=v+A*y;for(let V=0;V<n.outWidth;++V){let W=V*a-m,G=Math.max(0,W),q=Math.min(n.inWidth,p+W),Y=d,H=0,J=0;for(let rt=_;rt<z;rt+=l){let lt=S+rt*o[1];for(let st=G;st<q;st+=c){let ct=lt+st*o[2],it=r[ct+E];s==="max"&&it>Y?Y=it:s==="avg"&&(H+=it,J++)}if(isNaN(Y))break}let nt=B+V*C+E;g[nt]=s==="avg"?H/J:Y}}}return h}function hx(r,t,e,o,n=!1,s=!1){let i=gt(o.outShape,"int32"),a=o.strideHeight,l=o.strideWidth,c=o.dilationHeight,u=o.dilationWidth,p=o.effectiveFilterHeight,f=o.effectiveFilterWidth,m=o.padInfo.top,d=o.padInfo.left,h=gt(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let y=0;y<o.outHeight;++y){let C=y*a-m,w=C;for(;w<0;)w+=c;let v=Math.min(o.inHeight,p+C);for(let S=0;S<o.outWidth;++S){let E=S*l-d,A=E;for(;A<0;)A+=u;let F=Math.min(o.inWidth,f+E),_=Number.NEGATIVE_INFINITY,z=-1;for(let B=w;B<v;B+=c){let V=B-C;for(let W=A;W<F;W+=u){let G=W-E,q=h.get(g,B,W,x);q>_&&(_=q,n?z=s?((g*o.inHeight+B)*o.inWidth+W)*o.inChannels+x:(B*o.inWidth+W)*o.inChannels+x:z=V*f+G)}}i.set(z,g,y,S,x)}}return i}function gx(r,t,e,o,n,s){let i=n.strideDepth,a=n.strideHeight,l=n.strideWidth,c=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,f=n.effectiveFilterDepth,m=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,y=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,C=gt(n.outShape,e),w=C.values,v=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],S=n.outShape[2]*n.outShape[3]*n.outShape[4],E=n.outShape[3]*n.outShape[4],A=n.outShape[4];for(let F=0;F<n.batchSize;++F){let _=F*v,z=F*o[0];for(let B=0;B<n.inChannels;++B)for(let V=0;V<n.outDepth;++V){let W=V*i-h,G=W;for(;G<0;)G+=c;let q=Math.min(n.inDepth,f+W),Y=_+V*S;for(let H=0;H<n.outHeight;++H){let J=H*a-g,nt=J;for(;nt<0;)nt+=u;let rt=Math.min(n.inHeight,m+J),lt=Y+H*E;for(let st=0;st<n.outWidth;++st){let ct=st*l-x,it=ct;for(;it<0;)it+=p;let dt=Math.min(n.inWidth,d+ct),wt=lt+st*A,Et=y,kt=0,Rt=0;for(let qt=G;qt<q;qt+=c){let se=z+qt*o[1];for(let ue=nt;ue<rt;ue+=u){let R=se+ue*o[2];for(let U=it;U<dt;U+=p){let j=R+U*o[3],tt=r[j+B];if(s==="max"&&tt>Et?Et=tt:s==="avg"&&(kt+=tt,Rt++),isNaN(Et))break}if(isNaN(Et))break}if(isNaN(Et))break}let Lt=wt+B;w[Lt]=s==="avg"?kt/Math.max(Rt,1):Et}}}}return C}function SA(r,t){let e=gt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,i=t.dilationDepth,a=t.dilationHeight,l=t.dilationWidth,c=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,f=t.padInfo.front,m=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let y=x*o-f,C=y;for(;C<0;)C+=i;let w=Math.min(t.inDepth,c+y);for(let v=0;v<t.outHeight;++v){let S=v*n-m,E=S;for(;E<0;)E+=a;let A=Math.min(t.inHeight,u+S);for(let F=0;F<t.outWidth;++F){let _=F*s-d,z=_;for(;z<0;)z+=l;let B=Math.min(t.inWidth,p+_),V=Number.NEGATIVE_INFINITY,W=-1;for(let G=C;G<w;G+=i){let q=G-y;for(let Y=E;Y<A;Y+=a){let H=Y-S;for(let J=z;J<B;J+=l){let nt=J-_,rt=r.get(h,G,Y,J,g);rt>=V&&(V=rt,W=q*u*p+H*u+nt)}}}e.set(W,h,x,v,F,g)}}}return e}function B4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Z(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=Je({inputs:{x:n},backend:e});else{let f=e.data.get(n.dataId).values,m=b.computeStrides(n.shape),d=Gc(f,n.shape,n.dtype,m,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var kA={kernelName:Jn,backendName:"cpu",kernelFunc:B4};function V4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;Z(n,"avgPool3d");let u=I.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,f=gx(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(f.shape,"float32",f.values)}var TA={kernelName:Qn,backendName:"cpu",kernelFunc:V4};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;Z([n,s],"avgPool3DGrad");let u=I.computePool3DInfo(s.shape,i,a,1,l,c),p=u.strideDepth,f=u.strideHeight,m=u.strideWidth,d=u.filterDepth,h=u.filterHeight,g=u.filterWidth,x=u.dilationDepth,y=u.dilationHeight,C=u.dilationWidth,w=u.effectiveFilterDepth,v=u.effectiveFilterHeight,S=u.effectiveFilterWidth,E=w-1-u.padInfo.front,A=S-1-u.padInfo.left,F=v-1-u.padInfo.top,_=gt(s.shape,"float32"),z=1/(d*h*g),B=e.bufferSync(n);for(let V=0;V<u.batchSize;++V)for(let W=0;W<u.inChannels;++W)for(let G=0;G<u.inDepth;++G)for(let q=0;q<u.inHeight;++q)for(let Y=0;Y<u.inWidth;++Y){let H=G-E,J=q-F,nt=Y-A,rt=0;for(let lt=0;lt<w;lt+=x){let st=(H+lt)/p;if(!(st<0||st>=u.outDepth||Math.floor(st)!==st))for(let ct=0;ct<v;ct+=y){let it=(J+ct)/f;if(!(it<0||it>=u.outHeight||Math.floor(it)!==it))for(let dt=0;dt<S;dt+=C){let wt=(nt+dt)/m;if(wt<0||wt>=u.outWidth||Math.floor(wt)!==wt)continue;let Et=B.get(V,st,it,wt,W);rt+=Et}}}_.set(rt*z,V,G,q,Y,W)}return e.makeTensorInfo(_.shape,_.dtype,_.values)}var NA={kernelName:Da,backendName:"cpu",kernelFunc:G4};function U4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;Z([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=I.computePool2DInfo(i.shape,a,l,1,c),p=u.strideHeight,f=u.strideWidth,m=u.filterHeight,d=u.filterWidth,h=u.dilationHeight,g=u.dilationWidth,x=u.effectiveFilterHeight,y=u.effectiveFilterWidth,C=y-1-u.padInfo.left,w=x-1-u.padInfo.top,v=gt(i.shape,"float32"),S=1/(m*d),E=e.data.get(n.dataId).values,A=gt(n.shape,"float32",E);for(let F=0;F<u.batchSize;++F)for(let _=0;_<u.inChannels;++_)for(let z=0;z<u.inHeight;++z)for(let B=0;B<u.inWidth;++B){let V=z-w,W=B-C,G=0;for(let q=0;q<x;q+=h){let Y=(V+q)/p;if(!(Y<0||Y>=u.outHeight||Math.floor(Y)!==Y))for(let H=0;H<y;H+=g){let J=(W+H)/f;if(J<0||J>=u.outWidth||Math.floor(J)!==J)continue;let nt=A.get(F,Y,J,_);G+=nt}}v.set(G*S,F,z,B,_)}return e.makeTensorInfo(v.shape,v.dtype,v.values)}var EA={kernelName:Ra,backendName:"cpu",kernelFunc:U4};function W4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:i,mean:a,variance:l}=t;b.assert(a.shape.length===l.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||a.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(s==null||a.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),Z([n,a,l,s,i],"batchNorm");let{varianceEpsilon:c}=o;c==null&&(c=.001);let u=e.data.get(n.dataId).values,p=e.data.get(a.dataId).values,f=e.data.get(l.dataId).values,m=s?e.data.get(s.dataId).values:new Float32Array([1]),d=i?e.data.get(i.dataId).values:new Float32Array([0]),h=new Float32Array(u.length),g=d.length,x=m.length,y=f.length,C=p.length,w=0,v=0,S=0,E=0;for(let A=0;A<u.length;++A)h[A]=d[w++]+(u[A]-p[v++])*m[S++]/Math.sqrt(f[E++]+c),w>=g&&(w=0),v>=C&&(v=0),S>=x&&(S=0),E>=y&&(E=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var $A={kernelName:us,backendName:"cpu",kernelFunc:W4};function H4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;Z([n],"batchToSpaceND");let a=s.reduce((x,y)=>x*y),l=I.getReshaped(n.shape,s,a),c=I.getPermuted(l.length,s.length),u=I.getReshapedPermuted(n.shape,s,a),p=I.getSliceBeginCoords(i,s.length),f=I.getSliceSize(u,i,s.length),m=Mt({inputs:{x:n},backend:e,attrs:{shape:l}}),d=he({inputs:{x:m},backend:e,attrs:{perm:c}}),h=Mt({inputs:{x:d},backend:e,attrs:{shape:u}}),g=ho({inputs:{x:h},backend:e,attrs:{begin:p,size:f}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var AA={kernelName:es,backendName:"cpu",kernelFunc:H4};function K4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=Ac(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var RA={kernelName:Fa,backendName:"cpu",kernelFunc:K4};function q4(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=I.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var DA={kernelName:zf,backendName:"cpu",kernelFunc:q4};var j4=St(an,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),FA={kernelName:an,backendName:"cpu",kernelFunc:j4};var X4=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,i=n.complexTensorInfos.imag,a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values;for(let c=0;c<a.length;c++){let u=a[c],p=l[c];o[c]=Math.hypot(u,p)}return e.makeOutput(o,t.shape,"float32")},_A={kernelName:rs,backendName:"cpu",kernelFunc:X4};function nn(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var OA={kernelName:ja,backendName:"cpu",kernelFunc:nn};function oi(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(h=>h.shape);I.assertParamsConsistent(i,s);let a=I.computeOutShape(t.map(h=>h.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(h=>b.sizeFromShape(h.shape)>0);if(l.length===1)return Je({inputs:{x:l[0]},backend:e});if(l[0].dtype==="complex64"){let h=l.map(w=>po({inputs:{input:w},backend:e})),g=l.map(w=>nn({inputs:{input:w},backend:e})),x=oi({inputs:h,backend:e,attrs:{axis:s}}),y=oi({inputs:g,backend:e,attrs:{axis:s}}),C=Oe({inputs:{real:x,imag:y},backend:e});return h.forEach(w=>e.disposeIntermediateTensorInfo(w)),g.forEach(w=>e.disposeIntermediateTensorInfo(w)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(y),C}let c=l.map(h=>{let x=[-1,b.sizeFromShape(h.shape.slice(s))];return Mt({inputs:{x:h},backend:e,attrs:{shape:x}})}),u=c.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));a=I.computeOutShape(c.map(h=>h.shape),1);let p=c[0].shape[0]===1,f=Ih(u,a,t[0].dtype,p),m=I.computeOutShape(l.map(h=>h.shape),s),d=e.makeTensorInfo(m,t[0].dtype,f);return c.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var MA={kernelName:os,backendName:"cpu",kernelFunc:oi};function Yw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o;Z([n,s],"conv2d");let p=I.convertConv2DDataFormat(l),f=I.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),m=f.filterHeight,d=f.filterWidth,h=f.dilationHeight,g=f.dilationWidth,x=f.padInfo.left,y=f.padInfo.top,C=f.dataFormat==="channelsLast",w=new jt(f.outShape,n.dtype),v=b.computeStrides(n.shape),S=b.computeStrides(s.shape),E=v[0],A=C?v[1]:v[2],F=C?v[2]:1,_=C?1:v[1],z=w.strides[0],B=C?w.strides[1]:w.strides[2],V=C?w.strides[2]:1,W=C?1:w.strides[1],G=e.data.get(n.dataId).values,q=e.data.get(s.dataId).values,Y=w.values;for(let H=0;H<f.batchSize;++H){let J=H*E,nt=H*z;for(let rt=0;rt<f.outHeight;++rt){let lt=nt+rt*B,st=rt*f.strideHeight-y;for(let ct=0;ct<m;++ct){let it=st+ct*h;if(it<0||it>=f.inHeight)continue;let dt=ct*S[0],wt=J+it*A;for(let Et=0;Et<f.outWidth;++Et){let kt=lt+Et*V,Rt=Et*f.strideWidth-x;for(let Lt=0;Lt<d;++Lt){let qt=Rt+Lt*g;if(qt<0||qt>=f.inWidth)continue;let se=dt+Lt*S[1],ue=wt+qt*F,R=se;for(let U=0;U<f.inChannels;++U){let j=G[ue+U*_];for(let tt=0;tt<f.outChannels;++tt)Y[kt+tt*W]+=j*q[R+tt];R+=f.outChannels}}}}}}return e.makeTensorInfo(w.shape,w.dtype,Y)}var LA={kernelName:ns,backendName:"cpu",kernelFunc:Yw};function Y4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o;Z([n,s],"conv2dBackpropFilter");let p=I.convertConv2DDataFormat(l),f=I.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),{strideHeight:m,strideWidth:d,filterHeight:h,filterWidth:g}=f,x=f.dataFormat==="channelsLast",y=new jt(f.filterShape,"float32"),C=f.padInfo.left,w=f.padInfo.top,v=e.data.get(n.dataId).values,S=e.data.get(s.dataId).values,E=new jt(n.shape,n.dtype,v),A=new jt(s.shape,s.dtype,S);for(let F=0;F<h;++F){let _=Math.max(0,Math.ceil((w-F)/m)),z=Math.min(f.outHeight,(f.inHeight+w-F)/m);for(let B=0;B<g;++B){let V=Math.max(0,Math.ceil((C-B)/d)),W=Math.min(f.outWidth,(f.inWidth+C-B)/d);for(let G=0;G<f.inChannels;++G)for(let q=0;q<f.outChannels;++q){let Y=0;for(let H=0;H<f.batchSize;++H)for(let J=_;J<z;++J){let nt=F+J*m-w;for(let rt=V;rt<W;++rt){let lt=B+rt*d-C;x?Y+=E.get(H,nt,lt,G)*A.get(H,J,rt,q):Y+=E.get(H,G,nt,lt)*A.get(H,q,J,rt)}}y.set(Y,F,B,G,q)}}}return e.makeTensorInfo(y.shape,y.dtype,y.values)}var PA={kernelName:Oa,backendName:"cpu",kernelFunc:Y4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o;Z([n,s],"conv2dBackpropInput");let p=b.computeStrides(s.shape),f=b.computeStrides(n.shape),m=I.convertConv2DDataFormat(c),d=I.computeConv2DInfo(i,s.shape,a,1,l,u,!1,m),h=new jt(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,y=e.data.get(s.dataId).values,[C,w,v]=p,{batchSize:S,filterHeight:E,filterWidth:A,inChannels:F,inHeight:_,inWidth:z,outChannels:B,outHeight:V,outWidth:W,strideHeight:G,strideWidth:q}=d;m=d.dataFormat;let Y=E-1-d.padInfo.top,H=A-1-d.padInfo.left,J=m==="channelsLast",nt=h.strides[0],rt=J?h.strides[1]:h.strides[2],lt=J?h.strides[2]:1,st=J?1:h.strides[1],ct=f[0],it=J?f[1]:f[2],dt=J?f[2]:1,wt=J?1:f[1];for(let Et=0;Et<S;++Et)for(let kt=0;kt<F;++kt)for(let Rt=0;Rt<_;++Rt){let Lt=Rt-Y,qt=Math.max(0,Math.ceil(Lt/G)),se=Math.min(V,(E+Lt)/G);for(let ue=0;ue<z;++ue){let R=ue-H,U=Math.max(0,Math.ceil(R/q)),j=Math.min(W,(A+R)/q),tt=0;for(let bt=qt;bt<se;++bt){let Ut=bt*G-Lt;for(let Wt=U;Wt<j;++Wt){let Se=Wt*q-R,ge=ct*Et+it*bt+dt*Wt,kr=C*(E-1-Ut)+w*(A-1-Se)+v*kt;for(let xo=0;xo<B;++xo){let Oo=x[ge+wt*xo],jn=y[kr+xo];tt+=Oo*jn}}}let ot=nt*Et+rt*Rt+lt*ue+st*kt;g[ot]=tt}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var zA={kernelName:ss,backendName:"cpu",kernelFunc:Z4};function J4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o;Z([n,s],"conv3d");let c=I.computeConv3DInfo(n.shape,s.shape,i,l,a),{filterDepth:u,filterHeight:p,filterWidth:f,dilationDepth:m,dilationHeight:d,dilationWidth:h,padInfo:g}=c,x=g.front,y=g.left,C=g.top,w=new jt(c.outShape,n.dtype),v=e.data.get(n.dataId).values,S=e.data.get(s.dataId).values,E=w.values,A=b.computeStrides(n.shape),F=b.computeStrides(s.shape);for(let _=0;_<c.batchSize;++_){let z=_*A[0],B=_*w.strides[0];for(let V=0;V<c.outDepth;++V){let W=B+V*w.strides[1],G=V*c.strideDepth-x;for(let q=0;q<u;++q){let Y=G+q*m;if(Y<0||Y>=c.inDepth)continue;let H=q*F[0],J=z+Y*A[1];for(let nt=0;nt<c.outHeight;++nt){let rt=W+nt*w.strides[2],lt=nt*c.strideHeight-C;for(let st=0;st<p;++st){let ct=lt+st*d;if(ct<0||ct>=c.inHeight)continue;let it=H+st*F[1],dt=J+ct*A[2];for(let wt=0;wt<c.outWidth;++wt){let Et=rt+wt*c.outChannels,kt=wt*c.strideWidth-y;for(let Rt=0;Rt<f;++Rt){let Lt=kt+Rt*h;if(Lt<0||Lt>=c.inWidth)continue;let qt=it+Rt*F[2],se=dt+Lt*c.inChannels,ue=qt;for(let R=0;R<c.inChannels;++R){let U=v[se+R];for(let j=0;j<c.outChannels;++j)E[Et+j]+=U*S[ue+j];ue+=c.outChannels}}}}}}}}return e.makeTensorInfo(w.shape,w.dtype,w.values)}var BA={kernelName:is,backendName:"cpu",kernelFunc:J4};function Q4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o;Z([n,s],"conv3dBackpropFilterV2");let c=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=I.computeConv3DInfo(n.shape,l,i,1,a),f=p.strideDepth,m=p.strideHeight,d=p.strideWidth,h=p.filterDepth,g=p.filterHeight,x=p.filterWidth,y=new jt(p.filterShape,"float32"),C=y.values,[w,v,S,E]=y.strides,A=e.data.get(s.dataId).values,[F,_,z,B]=u,V=e.data.get(n.dataId).values,[W,G,q,Y]=c,H=p.padInfo.front,J=p.padInfo.left,nt=p.padInfo.top;for(let rt=0;rt<h;++rt){let lt=Math.max(0,Math.ceil((H-rt)/f)),st=Math.min(p.outDepth,(p.inDepth+H-rt)/f),ct=rt*w;for(let it=0;it<g;++it){let dt=Math.max(0,Math.ceil((nt-it)/m)),wt=Math.min(p.outHeight,(p.inHeight+nt-it)/m),Et=it*v+ct;for(let kt=0;kt<x;++kt){let Rt=Math.max(0,Math.ceil((J-kt)/d)),Lt=Math.min(p.outWidth,(p.inWidth+J-kt)/d),qt=kt*S+Et;for(let se=0;se<p.inChannels;++se){let ue=se*E+qt;for(let R=0;R<p.outChannels;++R){let U=0;for(let j=0;j<p.batchSize;++j){let tt=j*W,ot=j*F;for(let bt=lt;bt<st;++bt){let Wt=(rt+bt*f-H)*G+tt,Se=bt*_+ot;for(let ge=dt;ge<wt;++ge){let xo=(it+ge*m-nt)*q+Wt,Oo=ge*z+Se;for(let jn=Rt;jn<Lt;++jn){let yx=(kt+jn*d-J)*Y+xo,wx=jn*B+Oo;U+=V[yx+se]*A[wx+R]}}}}C[ue+R]=U}}}}}return e.makeTensorInfo(y.shape,y.dtype,y.values)}var VA={kernelName:Ma,backendName:"cpu",kernelFunc:Q4};function tH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o;Z([n],"conv3dBackpropInputV2");let c=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=I.computeConv3DInfo(l,s.shape,a,1,i),f=new jt(p.inShape,"float32"),m=f.values,[d,h,g,x]=f.strides,y=e.data.get(n.dataId).values,[C,w,v,S]=c,E=e.data.get(s.dataId).values,[A,F,_,z]=u,{batchSize:B,filterDepth:V,filterHeight:W,filterWidth:G,inChannels:q,inDepth:Y,inHeight:H,inWidth:J,outChannels:nt,outDepth:rt,outHeight:lt,outWidth:st,strideDepth:ct,strideHeight:it,strideWidth:dt}=p,wt=V-1-p.padInfo.front,Et=W-1-p.padInfo.top,kt=G-1-p.padInfo.left;for(let Rt=0;Rt<B;++Rt)for(let Lt=0;Lt<q;++Lt)for(let qt=0;qt<Y;++qt){let se=qt-wt,ue=Math.max(0,Math.ceil(se/ct)),R=Math.min(rt,(V+se)/ct);for(let U=0;U<H;++U){let j=U-Et,tt=Math.max(0,Math.ceil(j/it)),ot=Math.min(lt,(W+j)/it);for(let bt=0;bt<J;++bt){let Ut=bt-kt,Wt=Math.max(0,Math.ceil(Ut/dt)),Se=Math.min(st,(G+Ut)/dt),ge=0;for(let kr=ue;kr<R;++kr){let xo=kr*ct-se;for(let Oo=tt;Oo<ot;++Oo){let jn=Oo*it-j;for(let Wc=Wt;Wc<Se;++Wc){let yx=Wc*dt-Ut,wx=C*Rt+w*kr+v*Oo+S*Wc,jD=A*(V-1-xo)+F*(W-1-jn)+_*(G-1-yx)+z*Lt;for(let Of=0;Of<nt;++Of){let XD=y[wx+Of],YD=E[jD+Of];ge+=XD*YD}}}}m[d*Rt+h*qt+g*U+x*bt+Lt]=ge}}}return e.makeTensorInfo(f.shape,f.dtype,f.values)}var GA={kernelName:La,backendName:"cpu",kernelFunc:tH};var eH=St("Cos",r=>Math.cos(r)),UA={kernelName:"Cos",backendName:"cpu",kernelFunc:eH};var rH=St(ln,r=>Math.cosh(r)),WA={kernelName:ln,backendName:"cpu",kernelFunc:rH};function oH(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,[u,p,f,m]=n.shape,d=s.shape[0],[h,g]=a,x=gt([d,h,g,m],"float32"),y=e.data.get(s.dataId).values,C=e.data.get(i.dataId).values,w=e.data.get(n.dataId).values,v=b.computeStrides(n.shape),S=b.computeStrides(x.shape);for(let E=0;E<d;E++){let A=E*4,F=y[A],_=y[A+1],z=y[A+2],B=y[A+3],V=C[E];if(V>=u)continue;let W=h>1?(z-F)*(p-1)/(h-1):0,G=g>1?(B-_)*(f-1)/(g-1):0;for(let q=0;q<h;q++){let Y=h>1?F*(p-1)+q*W:.5*(F+z)*(p-1);if(Y<0||Y>p-1){for(let H=0;H<g;H++)for(let J=0;J<m;J++){let nt=J+H*S[2]+q*S[1]+E*S[0];x.values[nt]=c}continue}if(l==="bilinear"){let H=Math.floor(Y),J=Math.ceil(Y),nt=Y-H;for(let rt=0;rt<g;rt++){let lt=g>1?_*(f-1)+rt*G:.5*(_+B)*(f-1);if(lt<0||lt>f-1){for(let dt=0;dt<m;dt++){let wt=dt+rt*S[2]+q*S[1]+E*S[0];x.values[wt]=c}continue}let st=Math.floor(lt),ct=Math.ceil(lt),it=lt-st;for(let dt=0;dt<m;dt++){let wt=dt+st*v[2]+H*v[1]+V*v[0],Et=w[wt];wt=dt+ct*v[2]+H*v[1]+V*v[0];let kt=w[wt];wt=dt+st*v[2]+J*v[1]+V*v[0];let Rt=w[wt];wt=dt+ct*v[2]+J*v[1]+V*v[0];let Lt=w[wt],qt=Et+(kt-Et)*it,se=Rt+(Lt-Rt)*it;wt=dt+rt*S[2]+q*S[1]+E*S[0],x.values[wt]=qt+(se-qt)*nt}}}else for(let H=0;H<g;++H){let J=g>1?_*(f-1)+H*G:.5*(_+B)*(f-1);if(J<0||J>f-1){for(let lt=0;lt<m;lt++){let st=lt+H*S[2]+q*S[1]+E*S[0];x.values[st]=c}continue}let nt=Math.round(J),rt=Math.round(Y);for(let lt=0;lt<m;lt++){let st=lt+nt*v[2]+rt*v[1]+V*v[0],ct=lt+H*S[2]+q*S[1]+E*S[0];x.values[ct]=w[st]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var HA={kernelName:za,backendName:"cpu",kernelFunc:oH};function nH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;Z(n,"cumprod");let l=I.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=he({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Te(c.dtype,"int32"),f=b.makeOnesTypedArray(b.sizeFromShape(c.shape),p),m=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],h=a?(x,y)=>x+d-y-1:(x,y)=>x+y;for(let x=0;x<m.length;x+=d)for(let y=0;y<d;y++){let C=h(x,y);if(y===0)f[C]=i?1:m[C];else{let w=h(x,y-1);f[C]=i?m[w]*f[w]:m[C]*f[w]}}let g=e.makeTensorInfo(c.shape,p,f);if(l!=null){let x=I.getUndoAxesPermutation(l),y=he({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(c),y}return g}var KA={kernelName:Pa,backendName:"cpu",kernelFunc:nH};function sH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;Z(n,"cumsum");let l=I.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=he({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Te(c.dtype,"int32"),f=b.makeZerosTypedArray(b.sizeFromShape(c.shape),p),m=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],h=a?(x,y)=>x+d-y-1:(x,y)=>x+y;for(let x=0;x<m.length;x+=d)for(let y=0;y<d;y++){let C=h(x,y);if(y===0)f[C]=i?0:m[C];else{let w=h(x,y-1);f[C]=i?m[w]+f[w]:m[C]+f[w]}}let g=e.makeTensorInfo(c.shape,p,f);if(l!=null){let x=I.getUndoAxesPermutation(l),y=he({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(c),y}return g}var qA={kernelName:as,backendName:"cpu",kernelFunc:sH};function iH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=Ac(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=vh(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var jA={kernelName:Ba,backendName:"cpu",kernelFunc:iH};function aH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o;b.assert(i==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let a=n.shape[0],l=n.shape[1],c=n.shape[2],u=n.shape[3],p=l*s,f=c*s,m=u/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(a*p*f*m),g=0;for(let x=0;x<a;++x)for(let y=0;y<p;++y){let C=Math.floor(y/s),w=y%s;for(let v=0;v<f;++v){let S=Math.floor(v/s),E=v%s,A=(w*s+E)*m;for(let F=0;F<m;++F){let z=F+A+u*(S+c*(C+l*x));h[g++]=d[z]}}}return e.makeTensorInfo([a,p,f,m],n.dtype,h)}var XA={kernelName:Bf,backendName:"cpu",kernelFunc:aH};function Zw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o;Z([n,s],"depthwiseConv2DNative");let u=b.computeStrides(n.shape),p=b.computeStrides(s.shape),f=l;f==null&&(f=[1,1]),b.assert(I.eitherStridesOrDilationsAreOne(i,f),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${f}'`);let m=I.computeConv2DInfo(n.shape,s.shape,i,f,a,c,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:y}=m,C=y.left,w=y.top,v=m.outChannels/m.inChannels,S=new jt(m.outShape,n.dtype),E=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,F=S.values;for(let _=0;_<m.batchSize;++_){let z=_*u[0],B=_*S.strides[0];for(let V=0;V<m.outHeight;++V){let W=B+V*S.strides[1],G=V*m.strideHeight-w;for(let q=0;q<d;++q){let Y=G+q*g;if(Y<0||Y>=m.inHeight)continue;let H=q*p[0],J=z+Y*u[1];for(let nt=0;nt<m.outWidth;++nt){let rt=W+nt*S.strides[2],lt=nt*m.strideWidth-C;for(let st=0;st<h;++st){let ct=lt+st*x;if(ct<0||ct>=m.inWidth)continue;let it=H+st*p[1],dt=J+ct*m.inChannels,wt=rt,Et=it;for(let kt=0;kt<m.inChannels;++kt){let Rt=E[dt+kt];for(let Lt=0;Lt<v;++Lt)F[wt+Lt]+=Rt*A[Et+Lt];wt+=v,Et+=v}}}}}}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var YA={kernelName:ls,backendName:"cpu",kernelFunc:Zw};function lH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o;Z([n,s],"depthwiseConv2dNativeBackpropFilter");let p=I.computeConv2DInfo(n.shape,u,i,a,l,c,!0),{strideHeight:f,strideWidth:m,filterHeight:d,filterWidth:h}=p,g=new jt(p.filterShape,"float32"),x=p.padInfo.left,y=p.padInfo.top,C=p.outChannels/p.inChannels,w=e.data.get(n.dataId).values,v=new jt(n.shape,n.dtype,w),S=e.data.get(s.dataId).values,E=new jt(s.shape,s.dtype,S);for(let A=0;A<d;++A){let F=Math.max(0,Math.ceil((y-A)/f)),_=Math.min(p.outHeight,(p.inHeight+y-A)/f);for(let z=0;z<h;++z){let B=Math.max(0,Math.ceil((x-z)/m)),V=Math.min(p.outWidth,(p.inWidth+x-z)/m);for(let W=0;W<p.outChannels;++W){let G=Math.trunc(W/C),q=W%C,Y=0;for(let H=0;H<p.batchSize;++H)for(let J=F;J<_;++J){let nt=A+J*f-y;for(let rt=B;rt<V;++rt){let lt=z+rt*m-x;Y+=v.get(H,nt,lt,G)*E.get(H,J,rt,W)}}g.set(Y,A,z,G,q)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var ZA={kernelName:Va,backendName:"cpu",kernelFunc:lH};function cH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o;Z([n,s],"depthwiseConv2DNativeBackpropInput");let p=b.computeStrides(n.shape),f=b.computeStrides(s.shape),m=I.computeConv2DInfo(u,s.shape,i,a,l,c,!0),d=new jt(m.inShape,"float32"),h=d.values,[g,x,y]=d.strides,C=e.data.get(n.dataId).values,[w,v,S]=p,E=e.data.get(s.dataId).values,[A,F,_]=f,{batchSize:z,filterHeight:B,filterWidth:V,inChannels:W,inHeight:G,inWidth:q,outChannels:Y,outHeight:H,outWidth:J,strideHeight:nt,strideWidth:rt}=m,lt=B-1-m.padInfo.top,st=V-1-m.padInfo.left,ct=Y/W;for(let it=0;it<z;++it)for(let dt=0;dt<W;++dt)for(let wt=0;wt<G;++wt){let Et=wt-lt,kt=Math.max(0,Math.ceil(Et/nt)),Rt=Math.min(H,(B+Et)/nt);for(let Lt=0;Lt<q;++Lt){let qt=Lt-st,se=Math.max(0,Math.ceil(qt/rt)),ue=Math.min(J,(V+qt)/rt),R=0;for(let U=kt;U<Rt;++U){let j=U*nt-Et;for(let tt=se;tt<ue;++tt){let ot=tt*rt-qt,bt=w*it+v*U+S*tt,Ut=A*(B-1-j)+F*(V-1-ot)+_*dt;for(let Wt=0;Wt<ct;++Wt){let Se=dt*ct+Wt,ge=C[bt+Se],kr=E[Ut+Wt];R+=ge*kr}}}h[g*it+x*wt+y*Lt+dt]=R}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var JA={kernelName:Ga,backendName:"cpu",kernelFunc:cH};function uH(r){let{inputs:t,backend:e}=r,{x:o}=t,n=b.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,i=gt([n,n],o.dtype),a=i.values;for(let c=0;c<s.length;c++)a[c*n+c]=s[c];let l=[...o.shape,...o.shape];return e.makeTensorInfo(l,i.dtype,i.values)}var QA={kernelName:Vf,backendName:"cpu",kernelFunc:uH};var tR={kernelName:Ua,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:i,dilations:a}=e,l=t,c=l.data.get(o.dataId).values,u=o.shape.length,p=l.data.get(n.dataId).values,f=n.shape.length,{batchSize:m,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:y,padInfo:C,strideHeight:w,strideWidth:v,filterHeight:S,filterWidth:E,dilationHeight:A,dilationWidth:F,outShape:_}=I.computeDilation2DInfo(o.shape,n.shape,s,i,"NHWC",a),z=b.sizeFromShape(_),B=_.length,V=b.getArrayFromDType(o.dtype,z);for(let G=0;G<m;++G)for(let q=0;q<x;++q){let Y=q*w-C.top;for(let H=0;H<y;++H){let J=H*v-C.left;for(let nt=0;nt<g;++nt){let rt=Number.MIN_SAFE_INTEGER;for(let st=0;st<S;++st){let ct=Y+st*A;if(ct>=0&&ct<d)for(let it=0;it<E;++it){let dt=J+it*F;if(dt>=0&&dt<h){let wt=b.locToIndex([G,ct,dt,nt],u,b.computeStrides(o.shape)),Et=b.locToIndex([st,it,nt],f,b.computeStrides(n.shape)),kt=c[wt]+p[Et];kt>rt&&(rt=kt)}}}let lt=b.locToIndex([G,q,H,nt],B,b.computeStrides(_));V[lt]=rt}}}return{dataId:l.write(b.toTypedArray(V,o.dtype),_,o.dtype),shape:_,dtype:o.dtype}}};var eR={kernelName:Yc,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=b.toNestedArray(o.shape,c.data.get(o.dataId).values),p=b.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:f,inHeight:m,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:y,strideHeight:C,strideWidth:w,filterHeight:v,filterWidth:S,dilationHeight:E,dilationWidth:A,outShape:F}=I.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);b.assert(s.rank===F.length,()=>`Error in ${Yc}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let _=b.toNestedArray(F,c.data.get(s.dataId).values),z=b.makeZerosNestedTypedArray(n.shape,n.dtype);for(let V=0;V<f;++V)for(let W=0;W<g;++W){let G=W*C-y.top;for(let q=0;q<x;++q){let Y=q*w-y.left;for(let H=0;H<h;++H){let J=Number.MIN_SAFE_INTEGER,nt=0,rt=0;for(let lt=0;lt<v;++lt){let st=G+lt*E;if(st>=0&&st<m)for(let ct=0;ct<S;++ct){let it=Y+ct*A;if(it>=0&&it<d){let dt=u[V][st][it][H]+p[lt][ct][H];dt>J&&(J=dt,nt=lt,rt=ct)}}}z[nt][rt][H]+=_[V][W][q][H]}}}return{dataId:c.write(b.toTypedArray(z,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var rR={kernelName:Xc,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=b.toNestedArray(o.shape,c.data.get(o.dataId).values),p=b.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:f,inHeight:m,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:y,strideHeight:C,strideWidth:w,filterHeight:v,filterWidth:S,dilationHeight:E,dilationWidth:A,outShape:F}=I.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);b.assert(s.rank===F.length,()=>`Error in ${Xc}, dy must have the same rank as output ${F.length}, but got ${s.rank}`);let _=b.toNestedArray(F,c.data.get(s.dataId).values),z=b.makeZerosNestedTypedArray(o.shape,o.dtype);for(let V=0;V<f;++V)for(let W=0;W<g;++W){let G=W*C-y.top;for(let q=0;q<x;++q){let Y=q*w-y.left;for(let H=0;H<h;++H){let J=Number.MIN_SAFE_INTEGER,nt=G<0?0:G,rt=Y<0?0:Y;for(let lt=0;lt<v;++lt){let st=G+lt*E;if(st>=0&&st<m)for(let ct=0;ct<S;++ct){let it=Y+ct*A;if(it>=0&&it<d){let dt=u[V][st][it][H]+p[lt][ct][H];dt>J&&(J=dt,nt=st,rt=it)}}}z[V][nt][rt][H]+=_[V][W][q][H]}}}return{dataId:c.write(b.toTypedArray(z,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function pH(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{canvas:s,options:i}=o,{contextOptions:a,imageOptions:l}=i||{},c=l?.alpha||1,u=a?.contextType||"2d";if(u!=="2d")throw new Error(`Context type ${a.contextType} is not supported by the CPU backend.`);let p=s.getContext(u,a?.contextAttributes||{});if(p==null)throw new Error(`Could not get the context with ${u} type.`);let[f,m]=n.shape.slice(0,2),d=n.shape.length===2?1:n.shape[2],h=e.data.get(n.dataId).values,g=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(m*f*4);for(let C=0;C<f*m;++C){let w=[0,0,0,255*c];for(let S=0;S<d;S++){let E=h[C*d+S];if(n.dtype==="float32"){if(E<0||E>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${E}.`)}else if(n.dtype==="int32"&&(E<0||E>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${E}.`);d===1?(w[0]=E*g,w[1]=E*g,w[2]=E*g):w[S]=E*g}let v=C*4;x[v+0]=Math.round(w[0]),x[v+1]=Math.round(w[1]),x[v+2]=Math.round(w[2]),x[v+3]=Math.round(w[3])}s.width=m,s.height=f;let y=new ImageData(x,m,f);return p.putImageData(y,0,0),n}var oR={kernelName:Zc,backendName:"cpu",kernelFunc:pH};function qn(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;Z(n,"sum");let a;n.dtype==="bool"?a=fo({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):a=Je({inputs:{x:n},backend:e});let l=a.shape.length,c=b.parseAxisParam(s,a.shape),u=I.getAxesPermutation(c,l),p=c,f=a;u!=null&&(f=he({inputs:{x:a},backend:e,attrs:{perm:u}}),p=I.getInnerMostAxes(p.length,l)),I.assertAxesAreInnerMostDims("sum",p,f.shape.length);let[m,d]=I.computeOutAndReduceShapes(f.shape,p),h=I.upcastType(f.dtype,"int32"),g=Ec(e,m,h),x=b.sizeFromShape(d),y=e.data.get(g.dataId).values,C=e.data.get(f.dataId).values;for(let w=0;w<y.length;++w){let v=w*x,S=0;for(let E=0;E<x;++E)S+=C[v+E];y[w]=S}if(i){let w=I.expandShapeToKeepDim(g.shape,c),v=g;g=Mt({inputs:{x:g},backend:e,attrs:{shape:w}}),e.disposeIntermediateTensorInfo(v)}return e.disposeIntermediateTensorInfo(a),u!=null&&e.disposeIntermediateTensorInfo(f),g}var nR={kernelName:"Sum",backendName:"cpu",kernelFunc:qn};function fH(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=I.getEinsumComputePath(a,l),p=u.length,f=null,m=i.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:y}=I.getEinsumPermutation(m,l[g]),C;I.isIdentityPermutation(x)?C=s[g]:(C=he({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(C));let w=C.shape.slice();for(let v=0;v<y.length;++v)w.splice(y[v],0,1);b.arraysEqual(C.shape,w)||(C=Mt({inputs:{x:C},backend:e,attrs:{shape:w}}),d.push(C)),f===null?f=C:(f=ha({inputs:{a:C,b:f},backend:e}),d.push(f))}h<p-1&&(c[h]>=0&&(f=qn({inputs:{x:f},backend:e,attrs:{axis:c[h]-(i.length-m),keepDims:!1}}),d.push(f)),m--)}for(let h of d)h!==f&&e.disposeIntermediateTensorInfo(h);return f}var sR={kernelName:Wa,backendName:"cpu",kernelFunc:fH};function mH(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;Z([o,n],"eluGrad");let s=new Float32Array(b.sizeFromShape(n.shape)),i=e.data.get(n.dataId).values,a=e.data.get(o.dataId).values;for(let l=0;l<i.length;++l){let c=i[l];c>=0?s[l]=a[l]:s[l]=a[l]*(c+1)}return e.makeTensorInfo(n.shape,"float32",s)}var iR={kernelName:Ha,backendName:"cpu",kernelFunc:mH};var dH=I.ERF_P,hH=I.ERF_A1,gH=I.ERF_A2,xH=I.ERF_A3,bH=I.ERF_A4,yH=I.ERF_A5,wH=St("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+dH*e);return t*(1-((((yH*o+bH)*o+xH)*o+gH)*o+hH)*o*Math.exp(-e*e))}),aR={kernelName:"Erf",backendName:"cpu",kernelFunc:wH};function Uc(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,i=n.shape.length,a=n.shape.slice(),l=s;return s<0&&(b.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),a.splice(l,0,1),Mt({inputs:{x:n},backend:e,attrs:{shape:a}})}var lR={kernelName:cs,backendName:"cpu",kernelFunc:Uc};var CH=Ot((r,t)=>r/t),Af=Pt(cn,CH),Rf={kernelName:cn,backendName:"cpu",kernelFunc:Af};function xx(r,t,e){let o=r.shape,n=o[0],s=o[1],i=e.data.get(r.dataId),a=i.complexTensorInfos.real,l=i.complexTensorInfos.imag,c=[n,s],u=b.sizeFromShape(c),p=b.getTypedArrayFromDType("float32",u),f=b.getTypedArrayFromDType("float32",u);for(let g=0;g<n;g++){let x=ho({inputs:{x:a},backend:e,attrs:{begin:[g,0],size:[1,s]}}),y=ho({inputs:{x:l},backend:e,attrs:{begin:[g,0],size:[1,s]}}),C=Oe({inputs:{real:x,imag:y},backend:e}),{real:w,imag:v}=vH(C,t,e),S=I.mergeRealAndImagArrays(w,v);for(let E=0;E<s;E++){let A=I.getComplexWithIndex(S,E);p[g*s+E]=A.real,f[g*s+E]=A.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(y),e.disposeIntermediateTensorInfo(C)}let m=e.makeTensorInfo(c,"float32",p),d=e.makeTensorInfo(c,"float32",f),h=Oe({inputs:{real:m,imag:d},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),h}function vH(r,t,e){let o=b.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,i=e.data.get(n.complexTensorInfos.imag.dataId).values;if(IH(o)){let a=Jw(s,i,o,t,e),l=[r.shape[0],r.shape[1]];if(t){let c=e.makeTensorInfo(l,"float32",a.real),u=e.makeTensorInfo(l,"float32",a.imag),p=e.makeTensorInfo([],"float32",b.createScalarValue(o,"float32")),f=Je({inputs:{x:p},backend:e}),m=Rf.kernelFunc({inputs:{a:c,b:p},backend:e}),d=Rf.kernelFunc({inputs:{a:u,b:f},backend:e}),h=e.data.get(m.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return a}else{let a=I.mergeRealAndImagArrays(s,i),l=SH(a,o,t);return I.splitRealAndImagArrays(l)}}function IH(r){return(r&r-1)===0}function Jw(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=I.mergeRealAndImagArrays(r,t),i=e/2,a=I.complexWithEvenIndex(s),l=a.real,c=a.imag,u=[l.length],p=n.makeTensorInfo(u,"float32",l),f=n.makeTensorInfo(u,"float32",c),m=Oe({inputs:{real:p,imag:f},backend:n}),d=I.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],y=n.makeTensorInfo(x,"float32",h),C=n.makeTensorInfo(x,"float32",g),w=Oe({inputs:{real:y,imag:C},backend:n}),v=Jw(l,c,i,o,n),S=v.real,E=v.imag,A=[S.length],F=n.makeTensorInfo(A,"float32",S),_=n.makeTensorInfo(A,"float32",E),z=Oe({inputs:{real:F,imag:_},backend:n}),B=Jw(h,g,i,o,n),V=B.real,W=B.imag,G=[V.length],q=n.makeTensorInfo(G,"float32",V),Y=n.makeTensorInfo(G,"float32",W),H=Oe({inputs:{real:q,imag:Y},backend:n}),J=I.exponents(e,o),nt=[J.real.length],rt=n.makeTensorInfo(nt,"float32",J.real),lt=n.makeTensorInfo(nt,"float32",J.imag),st=Oe({inputs:{real:rt,imag:lt},backend:n}),ct=ha({inputs:{a:st,b:H},backend:n}),it=rn({inputs:{a:z,b:ct},backend:n}),dt=wf({inputs:{a:z,b:ct},backend:n}),wt=po({inputs:{input:it},backend:n}),Et=po({inputs:{input:dt},backend:n}),kt=nn({inputs:{input:it},backend:n}),Rt=nn({inputs:{input:dt},backend:n}),Lt=oi({inputs:[wt,Et],backend:n,attrs:{axis:0}}),qt=oi({inputs:[kt,Rt],backend:n,attrs:{axis:0}}),se=n.data.get(Lt.dataId).values,ue=n.data.get(qt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(y),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(F),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(z),n.disposeIntermediateTensorInfo(q),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(lt),n.disposeIntermediateTensorInfo(st),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(it),n.disposeIntermediateTensorInfo(dt),n.disposeIntermediateTensorInfo(wt),n.disposeIntermediateTensorInfo(kt),n.disposeIntermediateTensorInfo(Et),n.disposeIntermediateTensorInfo(Rt),n.disposeIntermediateTensorInfo(Lt),n.disposeIntermediateTensorInfo(qt),{real:se,imag:ue}}function SH(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,i=0;for(let a=0;a<t;a++){let l=I.exponent(n*a,t,e),c=I.getComplexWithIndex(r,a);s+=c.real*l.real-c.imag*l.imag,i+=c.real*l.imag+c.imag*l.real}e&&(s/=t,i/=t),I.assignToTypedArray(o,s,i,n)}return o}function kH(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=Mt({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=xx(a,!1,e),c=Mt({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var cR={kernelName:"FFT",backendName:"cpu",kernelFunc:kH};function Df(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,i=s||b.inferDtype(n),a=b.getArrayFromDType(i,b.sizeFromShape(o));return TH(a,n,i),t.makeTensorInfo(o,i,a)}var uR={kernelName:Ka,backendName:"cpu",kernelFunc:Df};function TH(r,t,e){r.fill(t)}var pR={kernelName:qa,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[i,a,l,c]=o.shape,u=n.data.get(o.dataId).values;for(let f=0;f<i;f++){let m=f*l*a*c;for(let d=0;d<a;d++){let h=d*(l*c);for(let g=0;g<l;g++){let x=g*c;for(let y=0;y<c;y++){let C=Math.round(l-g-1),w=m+h+x+y,v=u[w];if(C>=0&&C<l){let S=C*c,E=m+h+S+y;v=u[E]}s[w]=v}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function NH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=Yw({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f}});if(i){let g=h;if(u==="NCHW"&&i.shape.length===1&&i.shape[0]!==1){let x=Mt({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=rn({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=rn({inputs:{a:h,b:i},backend:e});e.disposeIntermediateTensorInfo(g)}if(m){let g=h;if(u==="NCHW"&&m==="prelu"&&a.shape.length===1&&a.shape[0]!==1){let x=Mt({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=va(e,h,m,x,d),e.disposeIntermediateTensorInfo(x)}else h=va(e,h,m,a,d);e.disposeIntermediateTensorInfo(g)}return h}var fR={kernelName:Fi,backendName:"cpu",kernelFunc:NH};function EH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=Zw({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f}});if(i){let g=h;h=rn({inputs:{a:h,b:i},backend:e}),e.disposeIntermediateTensorInfo(g)}if(m){let g=h;h=va(e,h,m,a,d),e.disposeIntermediateTensorInfo(g)}return h}var mR={kernelName:_i,backendName:"cpu",kernelFunc:EH};function $H(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=b.sizeFromShape(o.shape),i=n.shape,a=i[i.length-1],[l,c,u,p]=I.prepareAndValidate(o,n);if(c===0)return e.makeTensorInfo(l,o.dtype,[]);let f=e.data.get(n.dataId).values,m=e.bufferSync(o),d=Sh(f,m,o.dtype,c,a,u,p,o.shape,s);return e.makeTensorInfo(l,o.dtype,d.values)}var dR={kernelName:Gf,backendName:"cpu",kernelFunc:$H};function AH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o;Z([n,s],"gatherV2");let l=b.parseAxisParam(i,n.shape)[0],c=e.data.get(s.dataId).values,u=n.shape[l];for(let w=0;w<c.length;++w){let v=c[w];b.assert(v<=u-1&&v>=0,()=>`GatherV2: the index value ${v} is not in [0, ${u-1}]`)}let p=a;a==null&&(p=0);let f=b.sizeFromShape(s.shape),m=I.segment_util.collectGatherOpShapeInfo(n,s,l,p),d=Mt({inputs:{x:n},backend:e,attrs:{shape:[m.batchSize,m.outerSize,m.dimSize,m.sliceSize]}}),h=Mt({inputs:{x:s},backend:e,attrs:{shape:[m.batchSize,f/m.batchSize]}}),g=[m.batchSize,m.outerSize,f/m.batchSize,m.sliceSize],x=e.bufferSync(h),y=e.bufferSync(d),C=kh(y,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(m.outputShape,C.dtype,C.values)}var hR={kernelName:ps,backendName:"cpu",kernelFunc:AH};function RH(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=Mt({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=xx(a,!0,e),c=Mt({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var gR={kernelName:Uf,backendName:"cpu",kernelFunc:RH};var DH=St(Ci,r=>Number.isFinite(r)?1:0,"bool"),xR={kernelName:Ci,backendName:"cpu",kernelFunc:DH};var FH=St(vi,r=>Math.abs(r)===1/0?1:0,"bool"),bR={kernelName:vi,backendName:"cpu",kernelFunc:FH};var _H=St(Ii,r=>Number.isNaN(r)?1:0,"bool"),yR={kernelName:Ii,backendName:"cpu",kernelFunc:_H};function OH(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=Th(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var wR={kernelName:Wf,backendName:"cpu",kernelFunc:OH};var MH=St(mn,r=>Math.log1p(r)),CR={kernelName:mn,backendName:"cpu",kernelFunc:MH};var LH=Ot((r,t)=>r&&t),PH=Pt(Ti,LH,null,"bool"),vR={kernelName:Ti,backendName:"cpu",kernelFunc:PH};var zH=St(Ni,r=>r?0:1,"bool"),IR={kernelName:Ni,backendName:"cpu",kernelFunc:zH};var BH=Ot((r,t)=>r||t),VH=Pt(Jc,BH,null,"bool"),SR={kernelName:Jc,backendName:"cpu",kernelFunc:VH};function GH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o;Z(n,"LRN");let c=n.shape[3],u=c-1,p=e.data.get(n.dataId).values,f=b.sizeFromShape(n.shape),m=new Float32Array(f);function d(h){let g=h%c,x=h-g+Math.max(0,g-s),y=h-g+Math.min(g+s,u),C=0;for(;x<=y;x++){let w=p[x];C+=w*w}return C}for(let h=0;h<f;h++){let g=d(h),x=p[h]*Math.pow(i+a*g,-l);m[h]=x}return e.makeTensorInfo(n.shape,n.dtype,m)}var kR={kernelName:"LRN",backendName:"cpu",kernelFunc:GH};function UH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o;Z(i,"LRNGrad");let p=b.sizeFromShape(i.shape),f=i.shape[3],m=e.data.get(i.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(p),x=p;for(let y=0;y<x;y++){let C=y%f,w=y-C+Math.max(0,C-a),v=y-C+Math.min(f,C+a+1),S=0;for(let E=w;E<v;E++)S+=Math.pow(d[E],2);S=c*S+l;for(let E=w;E<v;E++){let A=-2*c*u*d[E]*h[y]/S;y===E&&(A+=Math.pow(S,-u)),A*=m[y],g[E]+=A}}return e.makeTensorInfo(i.shape,n.dtype,g)}var TR={kernelName:Xa,backendName:"cpu",kernelFunc:UH};function Qw(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=e,l=n.shape,c=l.length,u=b.parseAxisParam(s,l),p=u,f=I.getAxesPermutation(p,c),m=a.data.get(n.dataId).values;if(f!=null){let w=new Array(c);for(let v=0;v<w.length;v++)w[v]=l[f[v]];m=Rc(m,l,n.dtype,f,w),p=I.getInnerMostAxes(p.length,c),l=w}Z(n,"max"),I.assertAxesAreInnerMostDims("max",p,c);let[d,h]=I.computeOutAndReduceShapes(l,p),g=b.sizeFromShape(h),x=Nh(m,g,d,n.dtype),y=a.write(x,d,n.dtype),C=d;return i&&(C=I.expandShapeToKeepDim(d,u)),{dataId:y,shape:C,dtype:n.dtype}}var NR={kernelName:"Max",backendName:"cpu",kernelFunc:Qw};function WH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Z(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=Je({inputs:{x:n},backend:e});else{let f=e.data.get(n.dataId).values,m=b.computeStrides(n.shape),d=Gc(f,n.shape,n.dtype,m,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var ER={kernelName:ms,backendName:"cpu",kernelFunc:WH};function HH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;Z(n,"maxPool3d");let u=I.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,f=gx(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"max");return e.makeTensorInfo(f.shape,"float32",f.values)}var $R={kernelName:ds,backendName:"cpu",kernelFunc:HH};function KH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;Z([n,s],"maxPool3DGrad");let u=I.computePool3DInfo(s.shape,i,a,1,l,c),p=e.bufferSync(s),f=SA(p,u),m=u.strideDepth,d=u.strideHeight,h=u.strideWidth,g=u.dilationDepth,x=u.dilationHeight,y=u.dilationWidth,C=u.effectiveFilterDepth,w=u.effectiveFilterHeight,v=u.effectiveFilterWidth,S=C-1-u.padInfo.front,E=v-1-u.padInfo.left,A=w-1-u.padInfo.top,F=gt(s.shape,"float32"),_=e.bufferSync(n);for(let z=0;z<u.batchSize;++z)for(let B=0;B<u.inChannels;++B)for(let V=0;V<u.inDepth;++V)for(let W=0;W<u.inHeight;++W)for(let G=0;G<u.inWidth;++G){let q=V-S,Y=W-A,H=G-E,J=0;for(let nt=0;nt<C;nt+=g){let rt=(q+nt)/m;if(!(rt<0||rt>=u.outDepth||Math.floor(rt)!==rt))for(let lt=0;lt<w;lt+=x){let st=(Y+lt)/d;if(!(st<0||st>=u.outHeight||Math.floor(st)!==st))for(let ct=0;ct<v;ct+=y){let it=(H+ct)/h;if(it<0||it>=u.outWidth||Math.floor(it)!==it)continue;let dt=C*w*v-1-f.get(z,rt,st,it,B),wt=nt*w*v+lt*v+ct,Et=dt===wt?1:0;if(Et===0)continue;let kt=_.get(z,rt,st,it,B);J+=kt*Et}}}F.set(J,z,V,W,G,B)}return e.makeTensorInfo(F.shape,F.dtype,F.values)}var AR={kernelName:Za,backendName:"cpu",kernelFunc:KH};function qH(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;Z([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,f=I.computePool2DInfo(a.shape,l,c,1,u,p),m=e.data.get(a.dataId).values,d=gt(f.outShape,a.dtype,hx(m,a.shape,a.dtype,f).values),h=f.strideHeight,g=f.strideWidth,x=f.dilationHeight,y=f.dilationWidth,C=f.effectiveFilterHeight,w=f.effectiveFilterWidth,v=w-1-f.padInfo.left,S=C-1-f.padInfo.top,E=gt(a.shape,"float32"),A=e.data.get(n.dataId).values,F=gt(n.shape,"float32",A);for(let _=0;_<f.batchSize;++_)for(let z=0;z<f.inChannels;++z)for(let B=0;B<f.inHeight;++B)for(let V=0;V<f.inWidth;++V){let W=B-S,G=V-v,q=0;for(let Y=0;Y<C;Y+=x){let H=(W+Y)/h;if(!(H<0||H>=f.outHeight||Math.floor(H)!==H))for(let J=0;J<w;J+=y){let nt=(G+J)/g;if(nt<0||nt>=f.outWidth||Math.floor(nt)!==nt)continue;let rt=C*w-1-d.get(_,H,nt,z),lt=Y*w+J,st=rt===lt?1:0;if(st===0)continue;let ct=F.get(_,H,nt,z);q+=ct*st}}E.set(q,_,B,V,z)}return e.makeTensorInfo(E.shape,E.dtype,E.values)}var RR={kernelName:Ya,backendName:"cpu",kernelFunc:qH};function DR(r,t,e,o,n){let s=b.computeStrides(t),i=Gc(r,t,e,s,n,"max"),a=hx(r,t,e,n,!0,o);return[i.values,a.values]}var FR={kernelName:Hf,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;Z(o,"MaxPoolWithArgmax");let c=l.data.get(o.dataId).values,u=I.computePool2DInfo(o.shape,n,s,[1,1],i),[p,f]=DR(c,o.shape,o.dtype,a,u),m=l.write(p,u.outShape,o.dtype),d=l.write(f,u.outShape,o.dtype);return[{dataId:m,shape:u.outShape,dtype:o.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};function jH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=b.parseAxisParam(s,n.shape),c=I.computeOutAndReduceShapes(n.shape,a)[1],u=b.sizeFromShape(c),p=[],f=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(f);let m=fo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(m);let d=Af({inputs:{a:m,b:f},backend:e});p.push(d);let h=qn({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:i}});return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var _R={kernelName:hs,backendName:"cpu",kernelFunc:jH};function XH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;Z(n,"min");let a=b.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=he({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",l,u.shape.length);let[p,f]=I.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,C=h[y];for(let w=0;w<m;++w){let v=h[y+w];(Number.isNaN(v)||v<C)&&(C=v)}d[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=I.expandShapeToKeepDim(p,a),y=Mt({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var OR={kernelName:"Min",backendName:"cpu",kernelFunc:XH};function YH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:i}=o;Z(n,"mirrorPad");let a=s.map((C,w)=>C[0]+n.shape[w]+C[1]),l=s.map(C=>C[0]),c=s.map((C,w)=>C[0]+n.shape[w]),u=i==="reflect"?0:1,p=e.data.get(n.dataId).values,f=n.shape.length,m=b.computeStrides(n.shape),d=b.sizeFromShape(a),h=a.length,g=b.computeStrides(a),x=b.getTypedArrayFromDType(n.dtype,d);for(let C=0;C<d;C++){let w=b.indexToLoc(C,h,g);for(let S=0;S<h;S++)w[S]<l[S]?w[S]=l[S]*2-w[S]-u:w[S]>=c[S]&&(w[S]=(c[S]-1)*2-w[S]+u);w=w.map((S,E)=>S-l[E]);let v=b.locToIndex(w,f,m);x[C]=p[v]}return{dataId:e.write(x,a,n.dtype),shape:a,dtype:n.dtype}}var MR={kernelName:Ja,backendName:"cpu",kernelFunc:YH};var ZH=Ot(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),JH=Pt("Mod",ZH),LR={kernelName:"Mod",backendName:"cpu",kernelFunc:JH};var zR=vx(Pb());function tC(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=n.shape.length,a=s;if(a===-1&&(a=i-1),a!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${a}`);let l=b.parseAxisParam([a],n.shape),c=Qw({inputs:{x:n},backend:e,attrs:{reductionIndices:l,keepDims:!1}}),u=I.expandShapeToKeepDim(c.shape,l),p=Mt({inputs:{x:c},backend:e,attrs:{shape:u}}),f=wf({inputs:{a:n,b:p},backend:e}),m=Jy({inputs:{x:f},backend:e}),d=qn({inputs:{x:m},backend:e,attrs:{axis:l,keepDims:!1}}),h=Mt({inputs:{x:d},backend:e,attrs:{shape:u}}),g=Af({inputs:{a:m,b:h},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var PR={kernelName:$s,backendName:"cpu",kernelFunc:tC};function QH(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o;Z(n,"multinomial");let l=a?n:tC({inputs:{logits:n},backend:e,attrs:{dim:-1}}),c=l.shape[0],u=l.shape[1],p=e.data.get(l.dataId).values,f=[c,s],m=b.makeZerosTypedArray(b.sizeFromShape(f),"int32");for(let d=0;d<c;++d){let h=d*u,g=new Float32Array(u-1);g[0]=p[h];for(let C=1;C<g.length;++C)g[C]=g[C-1]+p[h+C];let x=zR.alea(i.toString()),y=d*s;for(let C=0;C<s;++C){let w=x();m[y+C]=g.length;for(let v=0;v<g.length;v++)if(w<g[v]){m[y+C]=v;break}}}return a||e.disposeIntermediateTensorInfo(l),e.makeTensorInfo(f,"int32",m)}var BR={kernelName:Kf,backendName:"cpu",kernelFunc:QH};var tK=Ye.nonMaxSuppressionV3Impl;function eK(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o;Z(n,"NonMaxSuppression");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=tK(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var VR={kernelName:Qa,backendName:"cpu",kernelFunc:eK};var rK=Ye.nonMaxSuppressionV4Impl;function oK(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o;Z(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:f,validOutputs:m}=rK(u,p,i,a,l,c);return[e.makeTensorInfo([f.length],"int32",new Int32Array(f)),e.makeTensorInfo([],"int32",new Int32Array([m]))]}var GR={kernelName:tl,backendName:"cpu",kernelFunc:oK};var nK=Ye.nonMaxSuppressionV5Impl;function sK(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o;Z(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,f=i,m=a,d=l,h=c,{selectedIndices:g,selectedScores:x}=nK(u,p,f,m,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var UR={kernelName:el,backendName:"cpu",kernelFunc:sK};function iK(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o;Z(n,"oneHot");let c=b.sizeFromShape(n.shape),u=new Float32Array(c*i);u.fill(l);let p=e.data.get(n.dataId).values;for(let f=0;f<c;++f)p[f]>=0&&p[f]<i&&(u[f*i+p[f]]=a);return e.makeTensorInfo([...n.shape,i],s,u)}var WR={kernelName:xs,backendName:"cpu",kernelFunc:iK};function Ff(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=po({inputs:{input:o},backend:e}),s=Ff({inputs:{x:n},backend:e}),i=nn({inputs:{input:o},backend:e}),a=Ff({inputs:{x:i},backend:e}),l=Oe({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Df({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var HR={kernelName:Ds,backendName:"cpu",kernelFunc:Ff};function KR(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=po({inputs:{input:o},backend:e}),s=KR({inputs:{x:n},backend:e}),i=nn({inputs:{input:o},backend:e}),a=Ff({inputs:{x:i},backend:e}),l=Oe({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Df({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var qR={kernelName:gs,backendName:"cpu",kernelFunc:KR};function eC(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return Uc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=Uc({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=oi({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var jR={kernelName:bs,backendName:"cpu",kernelFunc:eC};function aK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;Z(n,"pad");let a=s.map((y,C)=>y[0]+n.shape[C]+y[1]),l=s.map(y=>y[0]),c=e.data.get(n.dataId).values,u=b.sizeFromShape(n.shape),p=n.shape.length,f=b.computeStrides(n.shape),m=b.sizeFromShape(a),d=a.length,h=b.computeStrides(a),g=b.getTypedArrayFromDType(n.dtype,m);i!==0&&g.fill(i);for(let y=0;y<u;y++){let w=b.indexToLoc(y,p,f).map((S,E)=>S+l[E]),v=b.locToIndex(w,d,h);g[v]=c[y]}return{dataId:e.write(g,a,n.dtype),shape:a,dtype:n.dtype}}var bx={kernelName:ys,backendName:"cpu",kernelFunc:aK};var lK=Ot((r,t)=>Math.pow(r,t)),cK=Pt("Pow",lK),XR={kernelName:"Pow",backendName:"cpu",kernelFunc:cK};function uK(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.data.get(x.dataId).values),c=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,[f,m,d]=Eh(l,c,u,s.shape,s.dtype,p,i.shape,a),h=f.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,m);return h.concat([g])}var YR={kernelName:qf,backendName:"cpu",kernelFunc:uK};function pK(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=$h(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),f=e.makeTensorInfo([u.length],o.dtype,u);return[p,f]}var ZR={kernelName:jf,backendName:"cpu",kernelFunc:pK};function fK(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,f=a.map(g=>e.data.get(g.dataId).values),m=a.map(g=>g.shape),[d,h]=Ah(c,n.shape,u,s.shape,s.dtype,p,i.shape,f,m,l);return e.makeTensorInfo(d,s.dtype,h)}var JR={kernelName:Xf,backendName:"cpu",kernelFunc:fK};function mK(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:i}=e,a=Rh(o,n,i,s);return t.makeTensorInfo([a.length],s,a)}var QR={kernelName:ol,backendName:"cpu",kernelFunc:mK};var dK=St($i,r=>1/r),tD={kernelName:$i,backendName:"cpu",kernelFunc:dK};function hK(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;Z(n,"resizeBilinear");let l=b.computeStrides(n.shape),[c,u]=a,[p,f,m,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(b.sizeFromShape([p,c,u,d])),x=[s&&c>1?f-1:f,s&&u>1?m-1:m],y=[s&&c>1?c-1:c,s&&u>1?u-1:u],C=0,w=x[0]/y[0],v=x[1]/y[1];for(let S=0;S<p;S++)for(let E=0;E<c;E++){let A;i?A=w*(E+.5)-.5:A=w*E;let F=Math.max(0,Math.floor(A)),_=A-F,z=Math.min(f-1,Math.ceil(A)),B=S*l[0]+F*l[1],V=S*l[0]+z*l[1];for(let W=0;W<u;W++){let G;i?G=v*(W+.5)-.5:G=v*W;let q=Math.max(0,Math.floor(G)),Y=G-q,H=Math.min(m-1,Math.ceil(G)),J=B+q*l[2],nt=V+q*l[2],rt=B+H*l[2],lt=V+H*l[2];for(let st=0;st<d;st++){let ct=h[J+st],it=h[nt+st],dt=h[rt+st],wt=h[lt+st],Et=ct+(dt-ct)*Y,kt=it+(wt-it)*Y,Rt=Et+(kt-Et)*_;g[C++]=Rt}}}return e.makeTensorInfo([p,c,u,d],"float32",g)}var eD={kernelName:Is,backendName:"cpu",kernelFunc:hK};function gK(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;Z([s,n],"resizeBilinearGrad");let a=b.computeStrides(n.shape),[l,c,u,p]=n.shape,[,f,m]=s.shape,d=new Float32Array(l*c*u*p),h=[i&&f>1?c-1:c,i&&m>1?u-1:u],g=[i&&f>1?f-1:f,i&&m>1?m-1:m],x=h[0]/g[0],y=h[1]/g[1],C=e.data.get(s.dataId).values,w=0;for(let v=0;v<l;v++){let S=v*a[0];for(let E=0;E<f;E++){let A=E*x,F=Math.floor(A),_=Math.min(Math.ceil(A),c-1),z=S+F*a[1],B=S+_*a[1],V=A-F,W=1-V;for(let G=0;G<m;G++){let q=G*y,Y=Math.floor(q),H=Math.min(Math.ceil(q),u-1),J=q-Y,nt=1-J,rt=z+Y*a[2],lt=z+H*a[2],st=B+Y*a[2],ct=B+H*a[2],it=W*nt,dt=W*J,wt=V*nt,Et=V*J;for(let kt=0;kt<p;kt++){let Rt=C[w++];d[rt+kt]+=Rt*it,d[lt+kt]+=Rt*dt,d[st+kt]+=Rt*wt,d[ct+kt]+=Rt*Et}}}}return e.makeTensorInfo([l,u,c,p],"float32",d)}var rD={kernelName:il,backendName:"cpu",kernelFunc:gK};function xK(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;Z(n,"resizeNearestNeighbor");let l=b.computeStrides(n.shape),[c,u]=a,[p,f,m,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(p*c*u*d),x=[s&&c>1?f-1:f,s&&u>1?m-1:m],y=[s&&c>1?c-1:c,s&&u>1?u-1:u],C=x[0]/y[0],w=x[1]/y[1],v=0;for(let S=0;S<p;S++){let E=S*l[0];for(let A=0;A<c;A++){let F=i?C*(A+.5):C*A,_=Math.min(f-1,s?Math.round(F):Math.floor(F));i&&(_=Math.max(0,_));let z=E+_*l[1];for(let B=0;B<u;B++){let V=i?w*(B+.5):w*B,W=Math.min(m-1,s?Math.round(V):Math.floor(V));i&&(W=Math.max(0,W));let G=z+W*l[2];for(let q=0;q<d;q++){let Y=h[G+q];g[v++]=Y}}}}return e.makeTensorInfo([p,c,u,d],n.dtype,g)}var oD={kernelName:vs,backendName:"cpu",kernelFunc:xK};function bK(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;Z([s,n],"resizeNearestNeighborGrad");let a=b.computeStrides(n.shape),l=b.computeStrides(s.shape),[c,u,p,f]=n.shape,[,m,d]=s.shape,h=new Float32Array(c*u*p*f),g=e.data.get(s.dataId).values,x=[i&&m>1?u-1:u,i&&d>1?p-1:p],y=[i&&m>1?m-1:m,i&&d>1?d-1:d],C=x[0]/y[0],w=x[1]/y[1],v=1/C,S=1/w,E=Math.ceil(v)*2+2,A=Math.ceil(S)*2+2;for(let F=0;F<c;F++){let _=F*a[0];for(let z=0;z<u;z++){let B=_+z*a[1],V=Math.floor(z*v),W=Math.floor(V-E/2);for(let G=0;G<p;G++){let q=B+G*a[2],Y=Math.floor(G*S),H=Math.floor(Y-A/2);for(let J=0;J<f;J++){let nt=0;for(let rt=0;rt<E;rt++){let lt=rt+W;if(lt<0||lt>=m)continue;let st=_+lt*l[1],ct=lt*C,it=Math.min(u-1,i?Math.round(ct):Math.floor(ct));if(z===it)for(let dt=0;dt<A;dt++){let wt=dt+H;if(wt<0||wt>=d)continue;let Et=st+wt*l[2],kt=wt*w,Rt=Math.min(p-1,i?Math.round(kt):Math.floor(kt));G===Rt&&(nt+=g[Et+J])}}h[q+J]=nt}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var nD={kernelName:sl,backendName:"cpu",kernelFunc:bK};function yK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;Z(n,"reverse");let i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return Je({inputs:{x:n},backend:e});let l=new jt(n.shape,n.dtype),c=e.bufferSync(n);for(let u=0;u<l.size;u++){let p=l.indexToLoc(u),f=p.slice();a.forEach(m=>f[m]=n.shape[m]-1-f[m]),l.set(c.get(...f),...p)}return e.makeTensorInfo(l.shape,l.dtype,l.values)}var sD={kernelName:Ss,backendName:"cpu",kernelFunc:yK};var iD={kernelName:cl,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[c,u,p,f]=o.shape,[m,d]=I.getImageCenter(i,u,p),h=255,g=Math.sin(n),x=Math.cos(n),y=a.data.get(o.dataId).values;for(let w=0;w<c;w++){let v=w*p*u*f;for(let S=0;S<u;S++){let E=S*(p*f);for(let A=0;A<p;A++){let F=A*f;for(let _=0;_<f;_++){let z=[c,S,A,_],B=z[2],V=z[1],W=(B-m)*x-(V-d)*g,G=(B-m)*g+(V-d)*x;W=Math.round(W+m),G=Math.round(G+d);let q=s;if(typeof s!="number"&&(_===3?q=h:q=s[_]),W>=0&&W<p&&G>=0&&G<u){let H=G*(p*f),J=W*f,nt=v+H+J+_;q=y[nt]}let Y=v+E+F+_;l[Y]=q}}}}return{dataId:a.write(l,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var wK=St(yn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),aD={kernelName:yn,backendName:"cpu",kernelFunc:wK};function CK(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(s,n,i),f=!0,m=e.bufferSync(n),d=e.bufferSync(s),h=Do(m,d,i,p,c,l,a,u,0,f);return e.makeTensorInfo(i,h.dtype,h.values)}var lD={kernelName:Yf,backendName:"cpu",kernelFunc:CK};function vK(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function IK(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function cD(r,t,e,o,n,s){let i=b.getArrayFromDType("int32",e*n);for(let a=0;a<e;++a){let l=r.slice(a*o,(a+1)*o),c=a*n;for(let u=0;u<n;++u)i[c+u]=s==="left"?vK(l,t[u+c]):IK(l,t[u+c])}return i}function SK(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=cD(a,l,n.shape[0],n.shape[1],s.shape[1],i);return e.makeTensorInfo(s.shape,"int32",c)}var uD={kernelName:Jf,backendName:"cpu",kernelFunc:SK};function kK(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;Z([o,n,s],"select");let i=o.shape.length,a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=Te(n.dtype,s.dtype),p=b.makeZerosTypedArray(b.sizeFromShape(n.shape),u),f=0,m=i===0||i>1||n.shape.length===1?1:b.sizeFromShape(n.shape.slice(1));for(let d=0;d<a.length;d++)for(let h=0;h<m;h++)a[d]===1?p[f++]=l[d]:p[f++]=c[d];return e.makeTensorInfo(n.shape,u,p)}var pD={kernelName:ks,backendName:"cpu",kernelFunc:kK};var TK=I.SELU_SCALEALPHA,NK=I.SELU_SCALE,EK=St(Cn,r=>r>=0?NK*r:TK*(Math.exp(r)-1)),fD={kernelName:Cn,backendName:"cpu",kernelFunc:EK};var $K=St(Ai,r=>r<0?-1:r>0?1:0),mD={kernelName:Ai,backendName:"cpu",kernelFunc:$K};var AK=St("Sin",r=>Math.sin(r)),dD={kernelName:"Sin",backendName:"cpu",kernelFunc:AK};var RK=St(vn,r=>Math.sinh(r)),hD={kernelName:vn,backendName:"cpu",kernelFunc:RK};var DK=11920928955078125e-23,gD=Math.log(DK)+2,FK=St(Sn,r=>{let t=r>-gD,e=r<gD,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),xD={kernelName:Sn,backendName:"cpu",kernelFunc:FK};function _K(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;Z([n],"spaceToBatchND");let a=b.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let S=1+s.length;S<n.shape.length;++S)l.push([0,0]);let c=bx.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),u=I.getReshaped(c.shape,s,a,!1),p=I.getPermuted(u.length,s.length,!1),f=I.getReshapedPermuted(c.shape,s,a,!1),h=Mt({inputs:{x:c},backend:e,attrs:{shape:u}}),y=he({inputs:{x:h},backend:e,attrs:{perm:p}}),v=Mt({inputs:{x:y},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(y),v}var bD={kernelName:Ns,backendName:"cpu",kernelFunc:_K};function OK(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(i.dataId).values[0],[p,f,m,d,h]=Dh(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(f,o.dtype,p),e.makeTensorInfo([f[0]],n.dtype,m),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var yD={kernelName:Qf,backendName:"cpu",kernelFunc:OK};function MK(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.data.get(n.dataId).values),a=e.data.get(o.dataId).values,l=Array.from(e.data.get(s.dataId).values),[c,u,p]=Fh(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var wD={kernelName:tm,backendName:"cpu",kernelFunc:MK};function LK(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=Dc(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var CD={kernelName:em,backendName:"cpu",kernelFunc:LK};function PK(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=Dc(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var vD={kernelName:rm,backendName:"cpu",kernelFunc:PK};function zK(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:f}=I.calculateShapes(s,n,a),m=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(i.dataId).values[0];h=Do(d,g,a,f,u,c,l,p,x,m);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(i.dataId).values[0];h=Do(d,g,a,f,u,c,l,p,x,m);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(i.dataId).values[0];h=Do(d,g,a,f,u,c,l,p,x,m);break}case"string":{let g=e.bufferSync(s),x=b.decodeString(e.data.get(i.dataId).values[0]);h=Do(d,g,a,f,u,c,l,p,x,m);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(a,h.dtype,h.values)}var ID={kernelName:om,backendName:"cpu",kernelFunc:zK};function BK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=I.prepareSplitSize(n,s,a),c=new Array(n.shape.length).fill(0),u=n.shape.slice();return l.map(p=>{let f=[...u];f[a]=p;let m=ho({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[a]+=p,m})}var SD={kernelName:Es,backendName:"cpu",kernelFunc:BK};var kD={kernelName:al,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;Z(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let a=0;a<n.length;++a){let l=n[a];s[a]=l*l}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var VK=St(Nn,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),TD={kernelName:Nn,backendName:"cpu",kernelFunc:VK};function GK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:f}=o;Z(n,"stridedSlice");let{finalShapeSparse:m,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:C,strides:w}=Le.sliceInfo(n.shape,s,i,a,l,c,u,p,f),v;if(h)v=Mt({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let S=Le.computeOutShape(y,C,w),E=ho({inputs:{x:n},backend:e,attrs:{begin:y,size:S}});v=Mt({inputs:{x:E},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(E)}else{let S=e.bufferSync(n),E=_h(m,S,w,y);v=e.makeTensorInfo(d,E.dtype,E.values)}return v}var ND={kernelName:nm,backendName:"cpu",kernelFunc:GK};function UK(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,f=e.data.get(u.dataId).values,m=e.data.get(p.dataId).values,[d,h]=Oh(f,m,n,s,i,a,l,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var ED={kernelName:sm,backendName:"cpu",kernelFunc:UK};function WK(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values[0],[c,u,p]=Mh(a,l,n),f=u.length;return[e.makeTensorInfo([f,2],"int32",c),e.makeTensorInfo([f],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var $D={kernelName:im,backendName:"cpu",kernelFunc:WK};function HK(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.data.get(s.dataId).values,a=Lh(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var AD={kernelName:am,backendName:"cpu",kernelFunc:HK};var KK=St("Tan",r=>Math.tan(r)),RD={kernelName:"Tan",backendName:"cpu",kernelFunc:KK};var qK=St(Tn,r=>Math.tanh(r)),DD={kernelName:Tn,backendName:"cpu",kernelFunc:qK};function jK(r){let{inputs:t,backend:e}=r,{tensor:o,indices:n,updates:s}=t,{sliceRank:i,numUpdates:a,sliceSize:l,strides:c,outputSize:u}=I.calculateShapes(s,n,o.shape),p=!1,f=e.bufferSync(n),m=e.bufferSync(s),d=e.bufferSync(o),h=Do(f,m,o.shape,u,l,a,i,c,d,p);return e.makeTensorInfo(o.shape,h.dtype,h.values)}var FD={kernelName:Zf,backendName:"cpu",kernelFunc:jK};function XK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;Z(n,"tile");let i=Ph(e.bufferSync(n),s);return e.makeTensorInfo(i.shape,i.dtype,i.values)}var _D={kernelName:zo,backendName:"cpu",kernelFunc:XK};function YK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o;Z(n,"topk");let a=e.data.get(n.dataId).values,[l,c]=zh(a,n.shape,n.dtype,s,i);return[e.makeTensorInfo(l.shape,l.dtype,l.values),e.makeTensorInfo(c.shape,c.dtype,c.values)]}var OD={kernelName:lm,backendName:"cpu",kernelFunc:YK};function ZK(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=e,[u,p,f,m]=n.shape,[d,h]=c??[p,f],g=[u,d,h,m],x=b.computeStrides(n.shape),y=x[0],C=x[1],w=x[2],v=b.computeStrides(g),S=v[0],E=v[1],A=v[2],F=b.getTypedArrayFromDType(n.dtype,b.sizeFromShape(g));F.fill(l);let _=o.data.get(n.dataId).values,z=o.data.get(s.dataId).values;for(let V=0;V<u;++V){let W=s.shape[0]===1?z:z.subarray(V*8,V*8+8);for(let G=0;G<d;++G)for(let q=0;q<h;++q)for(let Y=0;Y<m;++Y){let H,J=W[6]*q+W[7]*G+1;if(J===0)continue;let nt=(W[0]*q+W[1]*G+W[2])/J,rt=(W[3]*q+W[4]*G+W[5])/J,lt=MD(nt,f,a),st=MD(rt,p,a);switch(i){case"nearest":H=rq(_,p,f,y,C,w,V,st,lt,Y,l);break;case"bilinear":H=oq(_,p,f,y,C,w,V,st,lt,Y,l);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}let ct=V*S+G*E+q*A+Y;F[ct]=H}return o.makeTensorInfo(g,n.dtype,F)}return{dataId:o.write(F,g,n.dtype),shape:n.shape,dtype:n.dtype}}var LD={kernelName:ll,backendName:"cpu",kernelFunc:ZK};function MD(r,t,e){switch(e){case"reflect":return JK(r,t);case"wrap":return QK(r,t);case"nearest":return eq(r,t);default:return tq(r,t)}}function JK(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return b.clamp(0,e,t-1)}function QK(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return b.clamp(0,e,t-1)}function tq(r,t){return r}function eq(r,t){return b.clamp(0,r,t-1)}function _f(r,t,e,o,n,s,i,a,l,c,u){let p=i*o+a*n+l*s+c;return 0<=a&&a<t&&0<=l&&l<e?r[p]:u}function rq(r,t,e,o,n,s,i,a,l,c,u){let p=Math.round(a),f=Math.round(l);return _f(r,t,e,o,n,s,i,p,f,c,u)}function oq(r,t,e,o,n,s,i,a,l,c,u){let p=Math.floor(a),f=Math.floor(l),m=p+1,d=f+1,h=(d-l)*_f(r,t,e,o,n,s,i,p,f,c,u)+(l-f)*_f(r,t,e,o,n,s,i,p,d,c,u),g=(d-l)*_f(r,t,e,o,n,s,i,m,f,c,u)+(l-f)*_f(r,t,e,o,n,s,i,m,d,c,u);return(m-a)*h+(a-p)*g}function nq(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Z(s,"unique");let i=o.data.get(s.dataId).values,{outputValues:a,outputShape:l,indices:c}=Bh(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var PD={kernelName:cm,backendName:"cpu",kernelFunc:nq};function sq(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n.shape.length,a=n.shape[s],l=new Array(i-1),c=0;for(let m=0;m<i;m++)m!==s&&(l[c++]=n.shape[m]);let u=new Array(i).fill(0),p=n.shape.slice();p[s]=1;let f=new Array(a);for(let m=0;m<f.length;m++){u[s]=m;let d=ho({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});f[m]=Mt({inputs:{x:d},backend:e,attrs:{shape:l}}),e.disposeIntermediateTensorInfo(d)}return f}var zD={kernelName:As,backendName:"cpu",kernelFunc:sq};function iq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o;Z(n,"unsortedSegmentSum");let a=n.shape.length,l=s.shape.length,c=[],u=[],p=a-l,f=s;for(let d=0;d<p;++d){let h=Uc({inputs:{input:f},backend:e,attrs:{dim:d+1}});f=h,u.push(h)}for(let d=0;d<i;++d){let h=b.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=Yy({inputs:{a:g,b:f},backend:e}),y=fo({inputs:{x},backend:e,attrs:{dtype:"float32"}}),C=ha({inputs:{a:y,b:n},backend:e}),w=qn({inputs:{x:C},backend:e,attrs:{axis:0,keepDims:!1}});c.push(w),u.push(g),u.push(x),u.push(y),u.push(C),u.push(w)}let m=eC({inputs:c,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),m}var BD={kernelName:Rs,backendName:"cpu",kernelFunc:iq};var aq=[pA,L1,fA,mA,G1,dA,hA,gA,xA,bA,yA,wA,CA,vA,IA,kA,TA,NA,EA,uA,$A,AA,RA,U1,DA,V1,W1,FA,P1,_A,MA,LA,PA,zA,BA,VA,GA,UA,WA,HA,KA,qA,jA,XA,YA,ZA,JA,QA,tR,eR,rR,oR,sR,nA,iR,H1,aR,K1,lR,q1,cR,uR,pR,j1,X1,fR,mR,dR,hR,Y1,Z1,z1,gR,OA,xR,bR,yR,sA,J1,Q1,wR,tT,CR,vR,IR,SR,kR,TR,NR,eT,ER,$R,AR,RR,FR,_R,OR,rT,MR,LR,BR,oT,nT,VR,GR,UR,sT,WR,qR,jR,bx,XR,iA,aT,YR,ZR,JR,QR,B1,Rf,tD,aA,lA,cA,eD,rD,oD,nD,sD,iD,aD,fT,lD,uD,pD,fD,dT,mD,dD,hD,hT,PR,xD,bD,yD,wD,CD,vD,ID,SD,xT,kD,bT,yT,TD,ND,ED,$D,AD,wT,nR,RD,DD,FD,_D,OD,LD,iT,PD,zD,BD,HR];for(let r of aq)pm(r);async function VD(r,t="auto"){if(await PC(),t==="cpu")await au("cpu");else if(!await au("webgl").catch(()=>!1)){if(t==="webgl")throw Error("WebGL is unavailable. Choose Auto or CPU.");await au("cpu")}let e=JSON.parse(new TextDecoder().decode(r["model.json"])),o=[],n=[];for(let l of e.weightsManifest||[]){o.push(...l.weights);for(let c of l.paths){if(!r[c])throw Error("A model weight is missing.");n.push(r[c])}}let s=new Uint8Array(n.reduce((l,c)=>l+c.length,0)),i=0;for(let l of n)s.set(l,i),i+=l.length;let a=await Pd({load:async()=>({modelTopology:e.modelTopology,weightSpecs:o,weightData:s.buffer})});if(a.outputs.length!==1||a.outputs[0].shape.at(-1)!==5)throw a.dispose(),Error("Use a five-class NSFWJS model.");return a}async function GD(r,t){let e=P(()=>L(at(Q(Zm.fromPixels(t,3),"float32"),255),[1,224,224,3])),o=r.predict(e);try{let n=await o.data();if(n.length!==5)throw Error("Unsupported image model output.");return["Drawing","Hentai","Neutral","Porn","Sexy"].map((s,i)=>({className:s,probability:n[i]}))}finally{e.dispose(),o.dispose()}}var UD={style:"strong",strength:24,hoverReveal:!1,hoverRevealSeconds:2,threshold:.65,hentaiEnabled:!0,hentaiThreshold:.65,includeSuggestive:!1,suggestiveThreshold:.9,scoreMode:"combined",scanImages:!0,scanBackgrounds:!0,scanPosters:!1,scanScope:"viewport",viewportMargin:240,minSize:32,scanDelayMs:40,pauseHidden:!0,pendingBehavior:"show",failureBehavior:"show",cacheSize:256,backend:"auto",excludedHosts:[],retrySeconds:30,retryLimit:2,enabled:!0};function HD(r,t){if(!Array.isArray(r)||r.length!==5||r.some(i=>!Number.isFinite(i.probability)||i.probability<0||i.probability>1))throw Error("The model returned an invalid image classification.");let e={...UD,...t};if(e.enabled===!1)return!1;let o=i=>r.find(a=>a.className===i)?.probability||0,n=o("Porn"),s=e.hentaiEnabled?o("Hentai"):0;return n>=e.threshold||e.hentaiEnabled&&s>=e.hentaiThreshold||e.includeSuggestive&&o("Sexy")>=e.suggestiveThreshold||e.scoreMode==="combined"&&n+s>=e.threshold}function KD(r){let t={soft:0,strong:1,pixelate:2,cover:3};return[...r].sort((e,o)=>(t[o.style]??1)-(t[e.style]??1)||o.strength-e.strength)[0]||{style:"strong",strength:24}}function qD(r,t){return!r?.hosts?.length||r.hosts.some(e=>t===e||t.endsWith("."+e))}function uq(){let r=globalThis.browser||globalThis.chrome,t=()=>i.find(R=>R.runtime==="nsfw-image-v1")||{},e=new Map,o=new Map,n=new Set,s=new WeakMap,i=[],a="",l=0,c=!1,u,p,f=!1,m=0,d=[],h=new Map,g=new WeakSet,x=null,y=0,C=new WeakMap,w=0,v=new Set,S=new Set,E=new IntersectionObserver(R=>{for(let U of R)v.has(U.target)&&(U.isIntersecting?(S.add(U.target),wt(U.target)):(S.delete(U.target),o.get(U.target)?.endHover?.()));rt(),it()},{rootMargin:"120px"});function A(R){if(i.some(U=>U.runtime==="nsfw-image-v1")&&(R.shadowRoot&&qt(R.shadowRoot),!((R instanceof HTMLVideoElement||R.closest("video"))&&!t().scanPosters)))if(t().scanScope==="page"){if(wt(R),!o.has(R)||o.get(R)?.type==="rule")return;v.has(R)||(v.add(R),E.observe(R))}else v.has(R)?S.has(R)&&wt(R):(v.add(R),E.observe(R))}let F=()=>new Promise(R=>{let U=globalThis.requestIdleCallback;U?U(()=>R(),{timeout:250}):setTimeout(R,16)}),_={scanned:0,inferences:0,cacheHits:0,covered:0,unreadable:0,error:""},z=async R=>{let U=await r.runtime.sendMessage(R);if(U?.error)throw Error(U.error);return U},B=R=>Uint8Array.from(atob(R),U=>U.charCodeAt(0));async function V(R){let U=(t().backend||"auto")+"/"+R.id+"/"+R.version+"/"+R.assets.map(j=>j.sha256).join(":");return e.has(U)||e.set(U,(async()=>{let j=await z({type:"plugin_model",id:R.id,version:R.version});return VD(Object.fromEntries(Object.entries(j.files).map(([tt,ot])=>[tt,B(ot)])),t().backend)})().catch(j=>{throw e.delete(U),j})),e.get(U)}async function W(R){let U=document.createElement("canvas");U.width=224,U.height=224;let j=U.getContext("2d",{willReadFrequently:!0});if(R.type==="image"&&R.node instanceof HTMLImageElement&&R.node.complete&&R.node.naturalWidth)try{return j.drawImage(R.node,0,0,224,224),j.getImageData(0,0,1,1),U}catch{U.width=224,U.height=224}let tt;if(/^(data:|blob:)/.test(R.url))tt=await(await fetch(R.url)).blob();else{let ot=await z({type:"plugin_image",url:R.url});tt=new Blob([B(ot.data)],{type:ot.mime})}if(tt.size>12*1024*1024)throw Error("This image is too large to scan.");try{let ot=await createImageBitmap(tt);j.drawImage(ot,0,0,224,224),ot.close()}catch{let ot=URL.createObjectURL(tt);try{let bt=new Image;bt.src=ot,await bt.decode(),j.drawImage(bt,0,0,224,224)}finally{URL.revokeObjectURL(ot)}}return U}async function G(R,U){let j=await V(U);return GD(j,R)}function q(){return KD(i.filter(R=>R.runtime==="nsfw-image-v1"))}function Y(R,U,j,tt="important"){let ot=R.node;R.original[U]||(R.original[U]={value:ot.style.getPropertyValue(U),priority:ot.style.getPropertyPriority(U)}),(ot.style.getPropertyValue(U)!==j||ot.style.getPropertyPriority(U)!==tt)&&(ot.style.setProperty(U,j,tt),s.set(ot,ot.getAttribute("style"))),R.applied[U]=j}function H(R,U=!1){U||(R.hoverCleanup?.(),R.revealed=!1,R.masked=!1);for(let[j,tt]of Object.entries(R.original))U&&!["filter","visibility","opacity","content","background-image"].includes(j)||(R.node.style.getPropertyValue(j)===R.applied[j]&&(tt.value?R.node.style.setProperty(j,tt.value,tt.priority):R.node.style.removeProperty(j)),delete R.original[j],delete R.applied[j]);R.node.removeAttribute("data-lockin-image"),s.set(R.node,R.node.getAttribute("style"))}function J(){let R=i.filter(U=>U.runtime==="nsfw-image-v1");return!R.length||R.some(U=>!U.hoverReveal)?null:Math.max(...R.map(U=>Math.max(.1,Math.min(60,Number(U.hoverRevealSeconds)||2))))*1e3}function nt(R,U=new Map,j){if(!x)return!1;let tt=j?.get(R)||R.getBoundingClientRect();if(j?.set(R,tt),x.x<tt.left||x.x>=tt.right||x.y<tt.top||x.y>=tt.bottom)return!1;let ot=R.getRootNode();if(!(ot instanceof Document||ot instanceof ShadowRoot))return!1;U.has(ot)||U.set(ot,ot.elementFromPoint(x.x,x.y));let bt=U.get(ot);if(!bt)return!1;if(bt===R||R.contains(bt)||bt.contains(R))return!0;for(let Ut=bt.parentElement;Ut;Ut=Ut.parentElement){if(Ut===document.body||Ut===document.documentElement)return!1;if(!Ut.contains(R))continue;let Wt=Ut.getBoundingClientRect();return Wt.width<=tt.width*1.5+16&&Wt.height<=tt.height*1.5+16}return!1}function rt(R=!0){let U=performance.now();(R||U-w>100)&&(C=new WeakMap,w=U),!(y||!x||J()===null)&&(y=requestAnimationFrame(()=>{y=0;let j=new Map,tt=[];for(let ot of S){let bt=o.get(ot);bt?.hoverCleanup&&tt.push([bt,!document.hidden&&ot.isConnected&&nt(ot,j,C)])}for(let[ot,bt]of tt)bt?ot.beginHover?.():ot.endHover?.()}))}function lt(R){let U=J();if(U===null||R.hoverCleanup)return;let j=R.node,tt;function ot(){clearTimeout(tt),tt=void 0}function bt(){R.pointerInside=!1,ot(),R.revealed&&(R.revealed=!1,j.isConnected&&o.get(j)===R&&(st(R,R.maskPending,R.canvas),ct()))}function Ut(){R.pointerInside=!0,!(R.revealed||tt!==void 0||!R.masked||document.hidden)&&(tt=setTimeout(()=>{tt=void 0,!(!j.isConnected||o.get(j)!==R||document.hidden||J()===null||!R.pointerInside||!nt(j))&&(R.revealed=!0,H(R,!0),j.setAttribute("data-lockin-image","revealed"),ct())},U))}R.beginHover=Ut,R.endHover=bt,R.hoverCleanup=()=>{ot(),R.hoverCleanup=null,R.beginHover=null,R.endHover=null},S.has(j)&&nt(j)&&Ut()}function st(R,U=!1,j){let tt=U;if(R.masked=!0,R.maskPending=tt,R.revealed)return;lt(R);let ot=q(),bt=Number(ot.strength)||24,Ut=`${l}/${tt?"pending":"covered"}/${ot.style}/${bt}/${!!j}`;if(!(R.maskKey===Ut&&R.node.getAttribute("data-lockin-image")===(tt?"pending":"covered")&&Object.entries(R.applied).every(([Wt,Se])=>R.node.style.getPropertyValue(Wt)===Se))){if(R.maskKey=Ut,R.node.setAttribute("data-lockin-image",tt?"pending":"covered"),R.type==="background"){if(!j||ot.style==="cover"){Y(R,"background-image","linear-gradient(#171b18,#171b18)");return}let Wt=document.createElement("canvas");Wt.width=224,Wt.height=224;let Se=Wt.getContext("2d");if(ot.style==="pixelate"){let ge=document.createElement("canvas");ge.width=ge.height=Math.max(3,Math.round(224/bt)),ge.getContext("2d").drawImage(j,0,0,ge.width,ge.height),Se.imageSmoothingEnabled=!1,Se.drawImage(ge,0,0,224,224)}else Se.filter=`blur(${ot.style==="soft"?bt/2:bt}px)`,Se.drawImage(j,-bt,-bt,224+2*bt,224+2*bt);Y(R,"background-image",`url("${Wt.toDataURL()}")`);return}if(ot.style==="cover")J()!==null?Y(R,"opacity","0"):Y(R,"visibility","hidden");else if(Y(R,"filter",`blur(${ot.style==="soft"?bt/2:bt}px)`),ot.style==="pixelate"&&j&&R.node instanceof HTMLImageElement){let Wt=document.createElement("canvas");Wt.width=Wt.height=Math.max(3,Math.round(224/bt)),Wt.getContext("2d").drawImage(j,0,0,Wt.width,Wt.height);let Se=document.createElement("canvas");Se.width=224,Se.height=Math.max(1,Math.round(224*(R.node.naturalHeight||224)/(R.node.naturalWidth||224)));let ge=Se.getContext("2d");ge.imageSmoothingEnabled=!1,ge.drawImage(Wt,0,0,Se.width,Se.height);let kr=Se.toDataURL();Y(R,"content",`url("${kr}")`);let xo=new Image,Oo=l;xo.src=kr,xo.decode().then(()=>{Oo===l&&o.get(R.node)===R&&R.sensitive&&!R.revealed&&R.maskKey===Ut&&q().style==="pixelate"&&getComputedStyle(R.node).content.startsWith("url(")&&Y(R,"filter","none")}).catch(()=>{})}}}function ct(){clearTimeout(p),p=setTimeout(()=>{_.unreadable=[...o.values()].filter(R=>R.failed).length,_.covered=[...o.values()].filter(R=>R.sensitive&&!R.revealed).length,z({type:"plugin_report",report:{..._,runtimeVersion:r.runtime.getManifest().version,pluginIds:i.map(R=>R.pluginId),active:i.length>0,imageActive:i.some(R=>R.runtime==="nsfw-image-v1"),categories:[...new Set(i.map(R=>R.categoryName))]}}).catch(()=>{})},350)}async function it(){if(!(c||document.hidden&&t().pauseHidden)){c=!0;try{for(;d.length&&i.length&&!(document.hidden&&t().pauseHidden);){await F();let R=d.shift(),U=o.get(R),j=l;if(U&&(U.queued=!1,!(!R.isConnected||t().scanScope!=="page"&&!S.has(R)||U.processing||U.done||U.failed))){U.processing=!0,U.attempts=(U.attempts||0)+1;try{let tt=i.filter(Ut=>Ut.runtime==="nsfw-image-v1");if(tt.some(Ut=>!Ut.package))throw Error("Install the assigned image plugin in LockIN.");let ot,bt=!1;for(let Ut of tt){let Wt=Ut.package,Se=JSON.stringify([U.url,Wt.id,Wt.version,Wt.assets.map(kr=>kr.sha256)]),ge=t().cacheSize?h.get(Se):void 0;if(ge)_.cacheHits++;else{if(ot||=await W(U),j!==l||(ge=await G(ot,Wt),_.inferences++,j!==l))break;for(h.set(Se,ge);h.size>(t().cacheSize??256);)h.delete(h.keys().next().value)}HD(ge,Ut)&&(bt=!0)}if(j!==l||o.get(R)!==U||(bt&&(U.type==="background"||q().style==="pixelate")&&(ot||=await W(U)),j!==l||o.get(R)!==U))continue;_.scanned++,U.canvas=bt?ot:null,U.sensitive=bt,U.done=!0,bt?st(U,!1,ot):(H(U),R.setAttribute("data-lockin-image","safe"))}catch(tt){j===l&&o.get(R)===U&&(_.error=String(tt instanceof Error?tt.message:tt),U.failed=!0,U.failedAt=Date.now(),H(U),t().failureBehavior==="blur"?st(U,!0):R.setAttribute("data-lockin-image","unreadable"))}finally{U.processing=!1,ct()}t().scanDelayMs&&await new Promise(tt=>setTimeout(tt,t().scanDelayMs))}}}finally{c=!1}}}function dt(R){if(R instanceof HTMLVideoElement)return t().scanPosters&&!g.has(R)&&R.poster?{url:R.poster,type:"image"}:null;if(R instanceof HTMLImageElement)return t().scanImages?{url:R.currentSrc||R.src,type:"image"}:null;if(R instanceof SVGImageElement)return t().scanImages?{url:R.href.baseVal?new URL(R.href.baseVal,document.baseURI).href:"",type:"image"}:null;if(!t().scanBackgrounds)return null;let U=o.get(R);if(U?.type==="background"&&R.style.getPropertyValue("background-image")===U.applied["background-image"])return{url:U.url,type:"background"};let j=getComputedStyle(R).backgroundImage;if(j==="none")return null;let tt=[...j.matchAll(/url\(["']?(.*?)["']?\)/g)].map(ot=>ot[1]);return tt.length?{url:new URL(tt[0],document.baseURI).href,type:"background",multiple:tt.length>1}:null}function wt(R){if(!i.some(bt=>bt.runtime==="nsfw-image-v1")||t().scanScope!=="page"&&!S.has(R)||(R instanceof HTMLVideoElement||R.closest("video"))&&!t().scanPosters||R instanceof HTMLImageElement&&(!R.complete||!R.naturalWidth)||!(R instanceof HTMLElement)&&!(R instanceof SVGImageElement)||["SCRIPT","STYLE","LINK","META","SOURCE","NOSCRIPT"].includes(R.tagName))return;let U;try{U=dt(R)}catch{return}let j=o.get(R);if(!U?.url){j&&j.type!=="rule"&&(H(j),o.delete(R)),v.delete(R)&&(E.unobserve(R),S.delete(R));return}let tt=R.getBoundingClientRect();if(tt.width<t().minSize||tt.height<t().minSize)return;if(j&&j.url===U.url){j.sensitive?st(j,!1,j.canvas):!j.done&&!j.failed&&!j.processing&&!j.queued&&(j.queued=!0,d.push(R));return}j&&H(j);let ot={node:R,...U,original:{},applied:{},processing:!1,done:!1};if(o.set(R,ot),U.multiple){ot.failed=!0,ot.permanent=!0,_.unreadable++,_.error="A multi-layer background was skipped.",ct();return}t().pendingBehavior==="blur"&&st(ot,!0),ot.queued=!0,d.push(R)}function Et(R){if(t().cacheSize||h.clear(),i.some(j=>j.runtime==="nsfw-image-v1")){R instanceof Element&&A(R);for(let j of R.querySelectorAll('img,svg image,video[poster],[style*="background"],[class]'))A(j)}for(let j of R.querySelectorAll("*"))j.shadowRoot&&qt(j.shadowRoot);for(let j of i.filter(tt=>tt.runtime==="page-rules-v1"&&tt.package))for(let tt of j.package.selectors||[])try{let ot=[...R.querySelectorAll(tt)];R instanceof Element&&R.matches(tt)&&ot.unshift(R);for(let bt of ot){let Ut=o.get(bt);Ut||(Ut={node:bt,url:"page-rule",type:"rule",original:{},applied:{}},o.set(bt,Ut)),Y(Ut,"display","none")}}catch{_.error="A page plugin contains an unsupported selector.",ct()}it()}let kt=new Set;function Rt(R){if(!i.length)return;let U=R instanceof Event?R.target:R;if(U instanceof Element&&!["STYLE","LINK"].includes(U.tagName))kt.add(U);else if(U instanceof Document||U instanceof ShadowRoot)kt.add(U);else for(let j of n)kt.add(j);u||(u=setTimeout(()=>{u=null;let j=new Set(kt);if(kt.clear(),i.length)for(let tt of j)(!(tt instanceof Element)||tt.isConnected&&!j.has(tt.getRootNode())&&!Lt(tt,j))&&Et(tt)},80))}function Lt(R,U){for(let j=R.parentElement;j;j=j.parentElement)if(U.has(j))return!0;return!1}function qt(R){if(n.has(R))return;n.add(R),new MutationObserver(j=>{if(!i.length)return;let tt=new Set;for(let ot of j)if(ot.type==="attributes"&&ot.target instanceof Element)(ot.attributeName!=="style"||!s.has(ot.target)||s.get(ot.target)!==ot.target.getAttribute("style"))&&tt.add(ot.target);else if(ot.target instanceof HTMLStyleElement)Rt(R);else for(let bt of ot.addedNodes)bt instanceof Element&&Rt(bt);for(let ot of tt)A(ot),i.some(bt=>bt.runtime==="page-rules-v1")&&Rt(ot);tt.size&&it(),rt()}).observe(R,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["src","srcset","poster","href","style","class"]}),R.addEventListener("load",Rt,!0),R.addEventListener("play",j=>{if(j.target instanceof HTMLVideoElement){g.add(j.target);let tt=o.get(j.target);tt&&(H(tt),o.delete(j.target))}},!0),R.addEventListener("emptied",j=>{j.target instanceof HTMLVideoElement&&(g.delete(j.target),A(j.target))},!0),i.length&&Et(R)}function se(R){document.documentElement?.getAttribute("data-lockin-filter-ready")!=="true"&&document.documentElement?.setAttribute("data-lockin-filter-ready","true"),R=R.filter(tt=>(tt.runtime==="nsfw-image-v1"||tt.runtime==="page-rules-v1")&&qD(tt.package,location.hostname)&&!(tt.excludedHosts||[]).some(ot=>location.hostname===ot||location.hostname.endsWith("."+ot)));let U=JSON.stringify(R);if(U===a)return;a=U,l++;for(let tt of o.values())H(tt);o.clear(),E.disconnect(),v.clear(),S.clear(),d.length=0,i=R,E=new IntersectionObserver(tt=>{for(let ot of tt)v.has(ot.target)&&(ot.isIntersecting?(S.add(ot.target),wt(ot.target)):(S.delete(ot.target),o.get(ot.target)?.endHover?.()));rt(),it()},{rootMargin:`${t().viewportMargin||0}px`});let j=i.some(tt=>tt.runtime==="nsfw-image-v1");if(document.documentElement?.toggleAttribute("data-lockin-image-active",j),document.documentElement?.style.setProperty("--lockin-image-blur",`${q().strength||24}px`),_={scanned:0,inferences:0,cacheHits:0,covered:0,unreadable:0,error:""},!j){for(let tt of e.values())tt.then(ot=>ot.dispose()).catch(()=>{});e.clear(),h.clear()}if(document.documentElement?.removeAttribute("data-lockin-bootstrap"),i.length)for(let tt of n)Et(tt);ct()}async function ue(){let R=i.filter(U=>U.endsAt>Date.now());if(R.length!==i.length&&se(R),!f){f=!0;try{let U=await z({type:"plugin_config"});se(U.configs||[]);let j=t();if(U.connected&&j.retrySeconds&&j.retryLimit)for(let[tt,ot]of o)ot.failed&&!ot.permanent&&(j.scanScope==="page"||S.has(tt))&&ot.attempts<=j.retryLimit&&Date.now()-ot.failedAt>=j.retrySeconds*1e3&&(ot.failed=!1,ot.queued=!0,d.push(tt));it(),Date.now()-m>5e3&&(m=Date.now(),ct())}catch{i.length||document.documentElement?.setAttribute("data-lockin-filter-ready","true")}finally{f=!1}}}qt(document),r.storage.onChanged.addListener((R,U)=>{U==="local"&&R.snapshot&&ue()}),setInterval(()=>{ue();for(let[R,U]of o)R.isConnected||(H(U),o.delete(R));for(let R of v)R.isConnected||(E.unobserve(R),v.delete(R),S.delete(R))},1e3),document.addEventListener("visibilitychange",()=>{if(!document.hidden)it();else for(let R of o.values())R.endHover?.()}),document.addEventListener("pointermove",R=>{R.isTrusted&&R.pointerType!=="touch"&&(x={x:R.clientX,y:R.clientY},rt(!1))},!0),document.addEventListener("pointerleave",()=>{x=null;for(let R of o.values())R.endHover?.()}),document.addEventListener("pointercancel",()=>{x=null;for(let R of o.values())R.endHover?.()}),document.addEventListener("scroll",rt,!0),document.addEventListener("transitionend",rt,!0),document.addEventListener("animationend",rt,!0),window.addEventListener("resize",rt),window.addEventListener("blur",()=>{x=null;for(let R of o.values())R.endHover?.()}),ue(),r.runtime.onMessage.addListener((R,U,j)=>{if(R.type==="plugin_ping")return j({alive:!0,runtimeVersion:r.runtime.getManifest().version}),!1})}if(!globalThis.__lockinContentActive){globalThis.__lockinContentActive=!0;try{uq()}catch(r){globalThis.__lockinContentActive=!1,document.documentElement?.setAttribute("data-lockin-filter-ready","true"),console.error("LockIN image plugin could not start",r)}}})();
