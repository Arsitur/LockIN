"use strict";(()=>{var y_=Object.create;var dy=Object.defineProperty;var b_=Object.getOwnPropertyDescriptor;var w_=Object.getOwnPropertyNames;var C_=Object.getPrototypeOf,S_=Object.prototype.hasOwnProperty;var Ur=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},Hr=(r,t)=>{for(var e in t)dy(r,e,{get:t[e],enumerable:!0})},I_=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of w_(t))!S_.call(r,n)&&n!==e&&dy(r,n,{get:()=>t[n],enumerable:!(o=b_(t,n))||o.enumerable});return r};var ku=(r,t,e)=>(e=r!=null?y_(C_(r)):{},I_(t||!r||!r.__esModule?dy(e,"default",{value:r,enumerable:!0}):e,r));var LC=Ur((LX,OC)=>{OC.exports=fe;var to=null;try{to=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function fe(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}fe.prototype.__isLong__;Object.defineProperty(fe.prototype,"__isLong__",{value:!0});function Dr(r){return(r&&r.__isLong__)===!0}fe.isLong=Dr;var TC={},kC={};function ra(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=kC[r],o)?o:(e=he(r,(r|0)<0?-1:0,!0),n&&(kC[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=TC[r],o)?o:(e=he(r,r<0?-1:0,!1),n&&(TC[r]=e),e))}fe.fromInt=ra;function eo(r,t){if(isNaN(r))return t?ea:ro;if(t){if(r<0)return ea;if(r>=DC)return _C}else{if(r<=-AC)return $r;if(r+1>=AC)return FC}return r<0?eo(-r,t).neg():he(r%Bl|0,r/Bl|0,t)}fe.fromNumber=eo;function he(r,t,e){return new fe(r,t,e)}fe.fromBits=he;var rh=Math.pow;function ky(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return ro;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return ky(r.substring(1),t,e).neg();for(var n=eo(rh(e,8)),s=ro,i=0;i<r.length;i+=8){var a=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+a),e);if(a<8){var c=eo(rh(e,a));s=s.mul(c).add(eo(l))}else s=s.mul(n),s=s.add(eo(l))}return s.unsigned=t,s}fe.fromString=ky;function vo(r,t){return typeof r=="number"?eo(r,t):typeof r=="string"?ky(r,t):he(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}fe.fromValue=vo;var EC=65536,j_=1<<24,Bl=EC*EC,DC=Bl*Bl,AC=DC/2,$C=ra(j_),ro=ra(0);fe.ZERO=ro;var ea=ra(0,!0);fe.UZERO=ea;var Ml=ra(1);fe.ONE=Ml;var RC=ra(1,!0);fe.UONE=RC;var Ty=ra(-1);fe.NEG_ONE=Ty;var FC=he(-1,2147483647,!1);fe.MAX_VALUE=FC;var _C=he(-1,-1,!0);fe.MAX_UNSIGNED_VALUE=_C;var $r=he(0,-2147483648,!1);fe.MIN_VALUE=$r;var ct=fe.prototype;ct.toInt=function(){return this.unsigned?this.low>>>0:this.low};ct.toNumber=function(){return this.unsigned?(this.high>>>0)*Bl+(this.low>>>0):this.high*Bl+(this.low>>>0)};ct.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq($r)){var e=eo(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=eo(rh(t,6),this.unsigned),i=this,a="";;){var l=i.div(s),c=i.sub(l.mul(s)).toInt()>>>0,u=c.toString(t);if(i=l,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};ct.getHighBits=function(){return this.high};ct.getHighBitsUnsigned=function(){return this.high>>>0};ct.getLowBits=function(){return this.low};ct.getLowBitsUnsigned=function(){return this.low>>>0};ct.getNumBitsAbs=function(){if(this.isNegative())return this.eq($r)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};ct.isZero=function(){return this.high===0&&this.low===0};ct.eqz=ct.isZero;ct.isNegative=function(){return!this.unsigned&&this.high<0};ct.isPositive=function(){return this.unsigned||this.high>=0};ct.isOdd=function(){return(this.low&1)===1};ct.isEven=function(){return(this.low&1)===0};ct.equals=function(t){return Dr(t)||(t=vo(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};ct.eq=ct.equals;ct.notEquals=function(t){return!this.eq(t)};ct.neq=ct.notEquals;ct.ne=ct.notEquals;ct.lessThan=function(t){return this.comp(t)<0};ct.lt=ct.lessThan;ct.lessThanOrEqual=function(t){return this.comp(t)<=0};ct.lte=ct.lessThanOrEqual;ct.le=ct.lessThanOrEqual;ct.greaterThan=function(t){return this.comp(t)>0};ct.gt=ct.greaterThan;ct.greaterThanOrEqual=function(t){return this.comp(t)>=0};ct.gte=ct.greaterThanOrEqual;ct.ge=ct.greaterThanOrEqual;ct.compare=function(t){if(Dr(t)||(t=vo(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};ct.comp=ct.compare;ct.negate=function(){return!this.unsigned&&this.eq($r)?$r:this.not().add(Ml)};ct.neg=ct.negate;ct.add=function(t){Dr(t)||(t=vo(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,i=t.high>>>16,a=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,p=0,m=0,f=0;return f+=s+c,m+=f>>>16,f&=65535,m+=n+l,p+=m>>>16,m&=65535,p+=o+a,u+=p>>>16,p&=65535,u+=e+i,u&=65535,he(m<<16|f,u<<16|p,this.unsigned)};ct.subtract=function(t){return Dr(t)||(t=vo(t)),this.add(t.neg())};ct.sub=ct.subtract;ct.multiply=function(t){if(this.isZero())return ro;if(Dr(t)||(t=vo(t)),to){var e=to.mul(this.low,this.high,t.low,t.high);return he(e,to.get_high(),this.unsigned)}if(t.isZero())return ro;if(this.eq($r))return t.isOdd()?$r:ro;if(t.eq($r))return this.isOdd()?$r:ro;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt($C)&&t.lt($C))return eo(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=t.high>>>16,l=t.high&65535,c=t.low>>>16,u=t.low&65535,p=0,m=0,f=0,h=0;return h+=i*u,f+=h>>>16,h&=65535,f+=s*u,m+=f>>>16,f&=65535,f+=i*c,m+=f>>>16,f&=65535,m+=n*u,p+=m>>>16,m&=65535,m+=s*c,p+=m>>>16,m&=65535,m+=i*l,p+=m>>>16,m&=65535,p+=o*u+n*c+s*l+i*a,p&=65535,he(f<<16|h,p<<16|m,this.unsigned)};ct.mul=ct.multiply;ct.divide=function(t){if(Dr(t)||(t=vo(t)),t.isZero())throw Error("division by zero");if(to){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?to.div_u:to.div_s)(this.low,this.high,t.low,t.high);return he(e,to.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?ea:ro;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return ea;if(t.gt(this.shru(1)))return RC;s=ea}else{if(this.eq($r)){if(t.eq(Ml)||t.eq(Ty))return $r;if(t.eq($r))return Ml;var i=this.shr(1);return o=i.div(t).shl(1),o.eq(ro)?t.isNegative()?Ml:Ty:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq($r))return this.unsigned?ea:ro;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=ro}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var a=Math.ceil(Math.log(o)/Math.LN2),l=a<=48?1:rh(2,a-48),c=eo(o),u=c.mul(t);u.isNegative()||u.gt(n);)o-=l,c=eo(o,this.unsigned),u=c.mul(t);c.isZero()&&(c=Ml),s=s.add(c),n=n.sub(u)}return s};ct.div=ct.divide;ct.modulo=function(t){if(Dr(t)||(t=vo(t)),to){var e=(this.unsigned?to.rem_u:to.rem_s)(this.low,this.high,t.low,t.high);return he(e,to.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};ct.mod=ct.modulo;ct.rem=ct.modulo;ct.not=function(){return he(~this.low,~this.high,this.unsigned)};ct.and=function(t){return Dr(t)||(t=vo(t)),he(this.low&t.low,this.high&t.high,this.unsigned)};ct.or=function(t){return Dr(t)||(t=vo(t)),he(this.low|t.low,this.high|t.high,this.unsigned)};ct.xor=function(t){return Dr(t)||(t=vo(t)),he(this.low^t.low,this.high^t.high,this.unsigned)};ct.shiftLeft=function(t){return Dr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?he(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):he(0,this.low<<t-32,this.unsigned)};ct.shl=ct.shiftLeft;ct.shiftRight=function(t){return Dr(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?he(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):he(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};ct.shr=ct.shiftRight;ct.shiftRightUnsigned=function(t){if(Dr(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return he(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?he(e,0,this.unsigned):he(e>>>t-32,0,this.unsigned)};ct.shru=ct.shiftRightUnsigned;ct.shr_u=ct.shiftRightUnsigned;ct.toSigned=function(){return this.unsigned?he(this.low,this.high,!1):this};ct.toUnsigned=function(){return this.unsigned?this:he(this.low,this.high,!0)};ct.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};ct.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};ct.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};fe.fromBytes=function(t,e,o){return o?fe.fromBytesLE(t,e):fe.fromBytesBE(t,e)};fe.fromBytesLE=function(t,e){return new fe(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};fe.fromBytesBE=function(t,e){return new fe(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var CS=Ur(()=>{});var SS=Ur(()=>{});var HS=Ur((US,Eb)=>{(function(r,t,e){function o(a){var l=this,c=i();l.next=function(){var u=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=u-(l.c=u|0)},l.c=1,l.s0=c(" "),l.s1=c(" "),l.s2=c(" "),l.s0-=c(a),l.s0<0&&(l.s0+=1),l.s1-=c(a),l.s1<0&&(l.s1+=1),l.s2-=c(a),l.s2<0&&(l.s2+=1),c=null}function n(a,l){return l.c=a.c,l.s0=a.s0,l.s1=a.s1,l.s2=a.s2,l}function s(a,l){var c=new o(a),u=l&&l.state,p=c.next;return p.int32=function(){return c.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,c),p.state=function(){return n(c,{})}),p}function i(){var a=4022871197,l=function(c){c=String(c);for(var u=0;u<c.length;u++){a+=c.charCodeAt(u);var p=.02519603282416938*a;a=p>>>0,p-=a,p*=a,a=p>>>0,p-=a,a+=p*4294967296}return(a>>>0)*23283064365386963e-26};return l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(US,typeof Eb=="object"&&Eb,typeof define=="function"&&define)});var qS=Ur((KS,Ab)=>{(function(r,t,e){function o(i){var a=this,l="";a.x=0,a.y=0,a.z=0,a.w=0,a.next=function(){var u=a.x^a.x<<11;return a.x=a.y,a.y=a.z,a.z=a.w,a.w^=a.w>>>19^u^u>>>8},i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(KS,typeof Ab=="object"&&Ab,typeof define=="function"&&define)});var XS=Ur((jS,$b)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.x^a.x>>>2;return a.x=a.y,a.y=a.z,a.z=a.w,a.w=a.v,(a.d=a.d+362437|0)+(a.v=a.v^a.v<<4^(u^u<<1))|0},a.x=0,a.y=0,a.z=0,a.w=0,a.v=0,i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,c==l.length&&(a.d=a.x<<10^a.x>>>4),a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a.v=i.v,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(jS,typeof $b=="object"&&$b,typeof define=="function"&&define)});var ZS=Ur((YS,Db)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.x,u=a.i,p,m,f;return p=c[u],p^=p>>>7,m=p^p<<24,p=c[u+1&7],m^=p^p>>>10,p=c[u+3&7],m^=p^p>>>3,p=c[u+4&7],m^=p^p<<7,p=c[u+7&7],p=p^p<<13,m^=p^p<<9,c[u]=m,a.i=u+1&7,m};function l(c,u){var p,m,f=[];if(u===(u|0))m=f[0]=u;else for(u=""+u,p=0;p<u.length;++p)f[p&7]=f[p&7]<<15^u.charCodeAt(p)+f[p+1&7]<<13;for(;f.length<8;)f.push(0);for(p=0;p<8&&f[p]===0;++p);for(p==8?m=f[7]=-1:m=f[p],c.x=f,c.i=0,p=256;p>0;--p)c.next()}l(a,i)}function n(i,a){return a.x=i.x.slice(),a.i=i.i,a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=l.next,u.quick=u,c&&(c.x&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(YS,typeof Db=="object"&&Db,typeof define=="function"&&define)});var QS=Ur((JS,Rb)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.w,u=a.X,p=a.i,m,f;return a.w=c=c+1640531527|0,f=u[p+34&127],m=u[p=p+1&127],f^=f<<13,m^=m<<17,f^=f>>>15,m^=m>>>12,f=u[p]=f^m,a.i=p,f+(c^c>>>16)|0};function l(c,u){var p,m,f,h,g,d=[],x=128;for(u===(u|0)?(m=u,u=null):(u=u+"\0",m=0,x=Math.max(x,u.length)),f=0,h=-32;h<x;++h)u&&(m^=u.charCodeAt((h+32)%u.length)),h===0&&(g=m),m^=m<<10,m^=m>>>15,m^=m<<4,m^=m>>>13,h>=0&&(g=g+1640531527|0,p=d[h&127]^=m+g,f=p==0?f+1:0);for(f>=128&&(d[(u&&u.length||0)&127]=-1),f=127,h=512;h>0;--h)m=d[f+34&127],p=d[f=f+1&127],m^=m<<13,p^=p<<17,m^=m>>>15,p^=p>>>12,d[f]=m^p;c.w=g,c.X=d,c.i=f}l(a,i)}function n(i,a){return a.i=i.i,a.w=i.w,a.X=i.X.slice(),a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=l.next,u.quick=u,c&&(c.X&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(JS,typeof Rb=="object"&&Rb,typeof define=="function"&&define)});var eI=Ur((tI,Fb)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.b,p=a.c,m=a.d,f=a.a;return u=u<<25^u>>>7^p,p=p-m|0,m=m<<24^m>>>8^f,f=f-u|0,a.b=u=u<<20^u>>>12^p,a.c=p=p-m|0,a.d=m<<16^p>>>16^f,a.a=f-u|0},a.a=0,a.b=0,a.c=-1640531527,a.d=1367130551,i===Math.floor(i)?(a.a=i/4294967296|0,a.b=i|0):l+=i;for(var c=0;c<l.length+20;c++)a.b^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.a=i.a,a.b=i.b,a.c=i.c,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,m=(l.next()>>>0)/4294967296,f=(p+m)/(1<<21);while(f===0);return f},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(tI,typeof Fb=="object"&&Fb,typeof define=="function"&&define)});var rI=Ur(()=>{});var nI=Ur((oI,Nh)=>{(function(r,t,e){var o=256,n=6,s=52,i="random",a=e.pow(o,n),l=e.pow(2,s),c=l*2,u=o-1,p;function m(C,w,S){var E=[];w=w==!0?{entropy:!0}:w||{};var A=d(g(w.entropy?[C,b(t)]:C??x(),3),E),$=new f(E),_=function(){for(var L=$.g(n),B=a,W=0;L<l;)L=(L+W)*o,B*=o,W=$.g(1);for(;L>=c;)L/=2,B/=2,W>>>=1;return(L+W)/B};return _.int32=function(){return $.g(4)|0},_.quick=function(){return $.g(4)/4294967296},_.double=_,d(b($.S),t),(w.pass||S||function(L,B,W,H){return H&&(H.S&&h(H,$),L.state=function(){return h($,{})}),W?(e[i]=L,B):L})(_,A,"global"in w?w.global:this==e,w.state)}function f(C){var w,S=C.length,E=this,A=0,$=E.i=E.j=0,_=E.S=[];for(S||(C=[S++]);A<o;)_[A]=A++;for(A=0;A<o;A++)_[A]=_[$=u&$+C[A%S]+(w=_[A])],_[$]=w;(E.g=function(L){for(var B,W=0,H=E.i,K=E.j,U=E.S;L--;)B=U[H=u&H+1],W=W*o+U[u&(U[H]=U[K=u&K+B])+(U[K]=B)];return E.i=H,E.j=K,W})(o)}function h(C,w){return w.i=C.i,w.j=C.j,w.S=C.S.slice(),w}function g(C,w){var S=[],E=typeof C,A;if(w&&E=="object")for(A in C)try{S.push(g(C[A],w-1))}catch{}return S.length?S:E=="string"?C:C+"\0"}function d(C,w){for(var S=C+"",E,A=0;A<S.length;)w[u&A]=u&(E^=w[u&A]*19)+S.charCodeAt(A++);return b(w)}function x(){try{var C;return p&&(C=p.randomBytes)?C=C(o):(C=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(C)),b(C)}catch{var w=r.navigator,S=w&&w.plugins;return[+new Date,r,S,r.screen,b(t)]}}function b(C){return String.fromCharCode.apply(0,C)}if(d(e.random(),t),typeof Nh=="object"&&Nh.exports){Nh.exports=m;try{p=rI()}catch{}}else typeof define=="function"&&define.amd?define(function(){return m}):e["seed"+i]=m})(typeof self<"u"?self:oI,[],Math)});var lp=Ur((oit,sI)=>{var tz=HS(),ez=qS(),rz=XS(),oz=ZS(),nz=QS(),sz=eI(),ba=nI();ba.alea=tz;ba.xor128=ez;ba.xorwow=rz;ba.xorshift7=oz;ba.xor4096=nz;ba.tychei=sz;sI.exports=ba});var rk=Ur(()=>{});var Mi=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},dn=class{refCount(t){return Ar("refCount")}incRef(t){return Ar("incRef")}timerAvailable(){return!0}time(t){return Ar("time")}read(t){return Ar("read")}readSync(t){return Ar("readSync")}readToGPU(t,e){return Ar("readToGPU")}numDataIds(){return Ar("numDataIds")}disposeData(t,e){return Ar("disposeData")}write(t,e,o){return Ar("write")}move(t,e,o,n,s){return Ar("move")}createTensorFromGPUData(t,e,o){return Ar("createTensorFromGPUData")}memory(){return Ar("memory")}floatPrecision(){return Ar("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Ar("dispose")}};function Ar(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function dC(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,$f(r,t,e)}function v_(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,$f(r,e,o),$f(t,e,o)}function Ya(r,t,e){return Math.max(r,Math.min(t,e))}function N_(r){return r%2===0?r:r+1}function $f(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function T_(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function k_(r,t){let e=Math.random();return t*e+(1-e)*r}function E_(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function k(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Df(r,t,e=""){k(Ts(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function Vi(r){k(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function zt(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function A_(r){return r.length===0}function $_(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function Ts(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function gn(r){return r%1===0}function D_(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function R_(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function F_(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return dC(t),t}function Gi(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function __(r,t=n=>0,e,o){return new Promise((n,s)=>{let i=0,a=()=>{if(r()){n();return}i++;let l=t(i);if(e!=null&&i>=e){s();return}o!=null?o(a,l):setTimeout(a,l)};a()})}function O_(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Ae(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),k(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),k(r.every(o=>gn(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function gy(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Ae(t,r).sort(),i=0;for(let a=0;a<r.length;++a){if(s!=null){if(s[i]===a&&r[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${r[a]}' is not 1`);(s[i]==null||s[i]>a)&&r[a]===1&&(e.push(r[a]),o.push(a)),s[i]<=a&&i++}r[a]!==1&&(e.push(r[a]),o.push(a))}return{newShape:e,keptDims:o}}function L_(r,t){return Rf(r,t)}function Rf(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function xy(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function yy(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function P_(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Za(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function by(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function Ja(r){return typeof r=="string"||r instanceof String}function gC(r){return typeof r=="boolean"}function xC(r){return typeof r=="number"}function ks(r){return Array.isArray(r)?ks(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":xC(r)?"float32":Ja(r)?"string":gC(r)?"bool":"float32"}function Qa(r){return!!(r&&r.constructor&&r.call&&r.apply)}function tl(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Go(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function yC(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let i=0;i<s;i++)n[i]=e[r+i]}else{let s=t[0],i=t.slice(1),a=i.reduce((l,c)=>l*c)*(o?2:1);for(let l=0;l<s;l++)n[l]=yC(r+l*a,i,e,o)}return n}function Bi(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return yC(0,r,t,e)}function z_(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function Eu(r,t){let e=el(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function el(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function M_(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return Bi(r,new Float32Array(e));if(t==="int32")return Bi(r,new Int32Array(e));if(t==="bool")return Bi(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Ge(r){r.forEach(t=>{k(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function B_(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function V_(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function Wi(r){return r&&r.then&&typeof r.then=="function"}var bC="tfjsflags",Au=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=W_,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(Wi(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);bC in t&&t[bC].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=H_(n,s)})}};function W_(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(U_(t,o[0],o[1]),o.join("="))),t}function U_(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function H_(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function z(){return wy}var wy=null;function wC(r){wy=r}var Cy;function Sy(){if(Cy==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");Cy=r}return Cy}function K_(){let r=Sy();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function $u(r,t){let e=K_();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var xn="Acos",yn="Acosh";var rl="AddN";var Es="ArgMax",As="ArgMin",bn="Asin",wn="Asinh",Cn="Atan",Sn="Atanh",In="Atan2",$s="AvgPool",ol="AvgPoolGrad",Ds="AvgPool3D",nl="AvgPool3DGrad",Rs="BatchMatMul",Fs="BatchToSpaceND",sl="Bincount",Du="BitwiseAnd",CC="BroadcastTo",Ff="BroadcastArgs",Wo="Cast",vn="Ceil",Nn="ClipByValue",il="Complex",_s="ComplexAbs",Os="Concat",Ls="Conv2D",al="Conv2DBackpropFilter",Ps="Conv2DBackpropInput",zs="Conv3D",ll="Conv3DBackpropFilterV2",cl="Conv3DBackpropInputV2";var Tn="Cosh",ul="Cumprod",Ms="Cumsum",pl="CropAndResize",ml="DenseBincount",fl="DepthToSpace",Bs="DepthwiseConv2dNative",hl="DepthwiseConv2dNativeBackpropFilter",dl="DepthwiseConv2dNativeBackpropInput",_f="Diag",Vs="Dilation2D",Ru="Dilation2DBackpropInput",Fu="Dilation2DBackpropFilter",_u="Draw",kn="RealDiv",gl="Einsum";var xl="EluGrad";var Ui="Equal";var Gs="ExpandDims",En="Expm1";var yl="Fill",bl="FlipLeftRight",An="Floor",$n="FloorDiv",Ws="FusedBatchNorm",Us="GatherV2",Of="GatherNd",Hi="Greater",Dn="GreaterEqual",Uo="Identity",wl="IFFT",Cl="Imag",Rn="IsFinite",Fn="IsInf",_n="IsNan",Hs="LeakyRelu",Ki="Less",qi="LessEqual",Lf="LinSpace";var On="Log1p",ji="LogicalAnd",Xi="LogicalNot",Yi="LogicalOr";var SC="LogSoftmax";var Sl="LRNGrad";var Ln="Maximum",Ks="MaxPool",Il="MaxPoolGrad",qs="MaxPool3D",vl="MaxPool3DGrad",Pf="MaxPoolWithArgmax",js="Mean";var Pn="Minimum",Xs="MirrorPad";var zf="Multinomial",zn="Multiply";var Zi="NotEqual",Nl="NonMaxSuppressionV3",Tl="NonMaxSuppressionV4",kl="NonMaxSuppressionV5",Ys="OnesLike",Zs="OneHot",Js="Pack",Qs="PadV2";var ti="Prelu",ei="Prod",Mf="RaggedGather",Bf="RaggedRange",Vf="RaggedTensorToTensor",El="Range",Al="Real",Mn="Reciprocal",Bn="Relu",ri="Reshape",oi="ResizeNearestNeighbor",$l="ResizeNearestNeighborGrad",ni="ResizeBilinear",Dl="ResizeBilinearGrad",Vn="Relu6",si="Reverse",Gn="Round",Wn="Rsqrt",Gf="ScatterNd",Wf="TensorScatterUpdate",Uf="SearchSorted",ii="Select",Un="Selu",ai="Slice";var Hn="Sinh",Kn="Sign",qn="Sigmoid",jn="Softplus",Xn="Sqrt";var li="SpaceToBatchND",ci="SplitV",ui="Softmax",Hf="SparseFillEmptyRows",Kf="SparseReshape",qf="SparseSegmentMean",jf="SparseSegmentSum",Xf="SparseToDense",Yn="SquaredDifference",Rl="Square",Ou="StaticRegexReplace",Fl="StridedSlice",Yf="StringNGrams",Zf="StringSplit",Jf="StringToHashBucketFast";var Zn="Tanh",Ho="Tile",_l="TopK",Ol="Transform",Ko="Transpose",Ll="Unique",pi="Unpack",mi="UnsortedSegmentSum";var fi="ZerosLike",Jn="Step",Lu="FromPixels",Pl="RotateWithOffset",Ji="_FusedMatMul",Qi="FusedConv2D",ta="FusedDepthwiseConv2D";function qo(...r){z().getBool("IS_TEST")||z().getBool("PROD")||console.warn(...r)}function q_(...r){z().getBool("IS_TEST")||z().getBool("PROD")||console.log(...r)}var Qf=$u("kernelRegistry",()=>new Map),Iy=$u("gradRegistry",()=>new Map);function zl(r,t){let e=NC(r,t);return Qf.get(e)}function vy(r){return Iy.get(r)}function Ny(r){let t=Qf.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,i]=n,[a]=s.split("_");a===r&&e.push(i)}return e}function th(r){let{kernelName:t,backendName:e}=r,o=NC(t,e);Qf.has(o)&&qo(`The kernel '${t}' for backend '${e}' is already registered`),Qf.set(o,r)}function vC(r){let{kernelName:t}=r;Iy.has(t)&&z().getBool("DEBUG")&&qo(`Overriding the gradient for '${t}'`),Iy.set(t,r)}function NC(r,t){return`${t}_${r}`}var y={};Hr(y,{arraysEqual:()=>Ts,arraysEqualWithNull:()=>$_,assert:()=>k,assertNonNegativeIntegerDimensions:()=>Ge,assertNonNull:()=>Vi,assertShapesMatch:()=>Df,bytesFromStringArray:()=>by,bytesPerElement:()=>Za,checkConversionForErrors:()=>xy,clamp:()=>Ya,computeStrides:()=>Go,convertBackendValuesAndArrayBuffer:()=>z_,createScalarValue:()=>tO,createShuffledIndices:()=>F_,decodeString:()=>Wl,distSquared:()=>E_,encodeString:()=>Gl,fetch:()=>rO,fingerPrint64:()=>Q_,flatten:()=>di,getArrayFromDType:()=>Rf,getTypedArrayFromDType:()=>L_,hasEncodingLoss:()=>P_,hexToLong:()=>Pu,indexToLoc:()=>V_,inferDtype:()=>ks,inferFromImplicitShape:()=>O_,isBoolean:()=>gC,isFunction:()=>Qa,isInt:()=>gn,isNumber:()=>xC,isPromise:()=>Wi,isScalarShape:()=>A_,isString:()=>Ja,isTypedArray:()=>nr,isValidDtype:()=>yy,locToIndex:()=>B_,makeOnesTypedArray:()=>Eu,makeZerosNestedTypedArray:()=>M_,makeZerosTypedArray:()=>el,nearestDivisor:()=>tl,nearestLargerEven:()=>N_,now:()=>sa,parseAxisParam:()=>Ae,randUniform:()=>k_,repeatedTry:()=>__,rightPad:()=>Gi,shuffle:()=>dC,shuffleCombo:()=>v_,sizeFromShape:()=>zt,sizeToSquarishShape:()=>R_,squeezeShape:()=>gy,sum:()=>T_,swap:()=>$f,tanh:()=>D_,toNestedArray:()=>Bi,toTypedArray:()=>Vl});function eh(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Ay=ku(LC());var na=Ay.default||Ay;function Pu(r){return na.fromString(r,!0,16)}var zC=Pu("c3a5c85c97cb3127"),oa=Pu("b492b66fbe98f273"),ur=Pu("9ae16a3b2f90404f");function Ey(r){return r.xor(r.shru(47))}function MC(r,t,e){let o=r.slice(t,t+e);return na.fromBytes(Array.from(o),!0,!0)}function le(r,t){return MC(r,t,8)}function PC(r,t){return MC(r,t,4)}function We(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function hi(r,t,e=Pu("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function X_(r,t,e,o,n,s){n=n.add(r),s=We(s.add(n).add(o),21);let i=n;return n=n.add(t),n=n.add(e),s=s.add(We(n,44)),[n.add(o),s.add(i)]}function oh(r,t,e,o){return X_(le(r,t),le(r,t+8),le(r,t+16),le(r,t+24),e,o)}function Y_(r,t=r.length){if(t>=8){let e=ur.add(t*2),o=le(r,0).add(ur),n=le(r,t-8),s=We(n,37).mul(e).add(o),i=We(o,25).add(n).mul(e);return hi(s,i,e)}if(t>=4){let e=ur.add(t*2),o=PC(r,0);return hi(o.shl(3).add(t),PC(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),i=t+(n<<2);return Ey(ur.mul(s).xor(zC.mul(i))).mul(ur)}return ur}function Z_(r,t=r.length){let e=ur.add(t*2),o=le(r,0).mul(oa),n=le(r,8),s=le(r,t-8).mul(e),i=le(r,t-16).mul(ur);return hi(We(o.add(n),43).add(We(s,30)).add(i),o.add(We(n.add(ur),18)).add(s),e)}function J_(r,t=r.length){let e=ur.add(t*2),o=le(r,0).mul(ur),n=le(r,8),s=le(r,t-8).mul(e),i=le(r,t-16).mul(ur),a=We(o.add(n),43).add(We(s,30)).add(i),l=hi(a,o.add(We(n.add(ur),18)).add(s),e),c=le(r,16).mul(e),u=le(r,24),p=a.add(le(r,t-32)).mul(e),m=l.add(le(r,t-24)).mul(e);return hi(We(c.add(u),43).add(We(p,30)).add(m),c.add(We(u.add(o),18)).add(p),e)}function Q_(r,t=r.length){let e=na.fromNumber(81,!0);if(t<=32)return t<=16?Y_(r,t):Z_(r,t);if(t<=64)return J_(r,t);let o=e,n=e.mul(oa).add(113),s=Ey(n.mul(ur).add(113)).mul(ur),i=[na.UZERO,na.UZERO],a=[na.UZERO,na.UZERO];o=o.mul(ur).add(le(r,0));let l=0,c=(t-1>>6)*64,u=c+(t-1&63)-63;do o=We(o.add(n).add(i[0]).add(le(r,l+8)),37).mul(oa),n=We(n.add(i[1]).add(le(r,l+48)),42).mul(oa),o=o.xor(a[1]),n=n.add(i[0]).add(le(r,l+40)),s=We(s.add(a[0]),33).mul(oa),i=oh(r,l,i[1].mul(oa),o.add(a[0])),a=oh(r,l+32,s.add(a[1]),n.add(le(r,l+16))),[s,o]=[o,s],l+=64;while(l!==c);let p=oa.add(s.and(255).shl(1));return l=u,a[0]=a[0].add(t-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),o=We(o.add(n).add(i[0]).add(le(r,l+8)),37).mul(p),n=We(n.add(i[1]).add(le(r,l+48)),42).mul(p),o=o.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(le(r,l+40))),s=We(s.add(a[0]),33).mul(p),i=oh(r,l,i[1].mul(p),o.add(a[0])),a=oh(r,l+32,s.add(a[1]),n.add(le(r,l+16))),[s,o]=[o,s],hi(hi(i[0],a[0],p).add(Ey(n).mul(zC)).add(s),hi(i[1],a[1],p).add(o),p)}function tO(r,t){return t==="string"?Gl(r):Vl([r],t)}function eO(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function Vl(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=di(r)),z().getBool("DEBUG")&&xy(r,t),eO(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function sa(){return z().platform.now()}function rO(r,t){return z().platform.fetch(r,t)}function Gl(r,t="utf-8"){return t=t||"utf-8",z().platform.encode(r,t)}function Wl(r,t="utf-8"){return t=t||"utf-8",z().platform.decode(r,t)}function nr(r){return z().platform.isTypedArray!=null?z().platform.isTypedArray(r):eh(r)}function di(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Wi(r)||r==null||nr(r)&&e)t.push(r);else if(Array.isArray(r)||nr(r))for(let o=0;o<r.length;++o)di(r[o],t,e);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)di(r[n],t,e)}return t}var nh=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new $y)}profileKernel(t,e,o){let n,s=()=>{n=o()},i,a=sa();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();i=Promise.resolve({kernelMs:sa()-a})}if(z().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(p=>{oO(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:i.then(c=>c.kernelMs),extraInfo:i.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:i}=t;o.forEach(a=>{Promise.all([a.data(),n,i]).then(l=>{this.logger.logKernelProfile(e,a,l[0],l[1],s,l[2])})})}};function oO(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var $y=class{logKernelProfile(t,e,o,n,s,i){let a=typeof n=="number"?Gi(`${n}ms`,9):n.error,l=Gi(t,25),c=e.rank,u=e.size,p=Gi(e.shape.toString(),14),m="";for(let f in s){let h=s[f];if(h!=null){let g=h.shape||e.shape,d=g.length;m+=`${f}: ${d}D ${d>0?g:""} `}}console.log(`%c${l}	%c${a}	%c${c}D ${p}	%c${u}	%c${m}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function BC(r,t,e){let o={},n={};for(let l=0;l<t.length;l++)o[t[l].id]=!0;for(let l=0;l<r.length;l++){let c=r[l],u=c.inputs;for(let p in u){let m=u[p],f=!1;for(let h=0;h<t.length;h++)if(o[m.id]){c.outputs.forEach(g=>o[g.id]=!0),f=!0,n[c.id]=!0;break}if(f)break}}let s={};s[e.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let c=r[l],u=c.inputs;for(let p=0;p<c.outputs.length;p++)if(s[c.outputs[p].id]){for(let m in u)s[u[m].id]=!0,i[c.id]=!0;break}}let a=[];for(let l=0;l<r.length;l++){let c=r[l];if(n[c.id]&&i[c.id]){let u={};for(let m in c.inputs){let f=c.inputs[m];o[f.id]&&(u[m]=f)}let p=Object.assign({},c);p.inputs=u,p.outputs=c.outputs,a.push(p)}}return a}function VC(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],i=[];if(s.outputs.forEach(l=>{let c=r[l.id];c!=null?i.push(c):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let l in s.inputs){if(!(l in a))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(a)}.`);let c=e(()=>a[l]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[l];if(!Ts(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=c;else{let p=r[u.id];r[u.id]=o(p,c),p.dispose()}}}}var GC=20,zu=3,Dy=7;function WC(r,t,e,o){let n=Go(t),s=nO(r,t,e,n),i=t.length,a=sh(r,t,e,n,s),l=["Tensor"];return o&&(l.push(`  dtype: ${e}`),l.push(`  rank: ${i}`),l.push(`  shape: [${t}]`),l.push("  values:")),l.push(a.map(c=>"    "+c).join(`
`)),l.join(`
`)}function nO(r,t,e,o){let n=zt(t),s=o[o.length-1],i=new Array(s).fill(0),a=t.length,l=e==="complex64"?Bu(r):r;if(a>1)for(let c=0;c<n/s;c++){let u=c*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],Mu(l[u+p],0,e).length)}return i}function Mu(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Dy))} + ${parseFloat(r[1].toFixed(Dy))}j`:Ja(r)?o=`'${r}'`:e==="bool"?o=UC(r):o=parseFloat(r.toFixed(Dy)).toString(),Gi(o,t)}function UC(r){return r===0?"false":"true"}function sh(r,t,e,o,n,s=!0){let i=e==="complex64"?2:1,a=t[0],l=t.length;if(l===0){if(e==="complex64"){let g=Bu(r);return[Mu(g[0],0,e)]}return e==="bool"?[UC(r[0])]:[r[0].toString()]}if(l===1){if(a>GC){let d=zu*i,x=Array.from(r.slice(0,d)),b=Array.from(r.slice((a-zu)*i,a*i));return e==="complex64"&&(x=Bu(x),b=Bu(b)),["["+x.map((C,w)=>Mu(C,n[w],e)).join(", ")+", ..., "+b.map((C,w)=>Mu(C,n[a-zu+w],e)).join(", ")+"]"]}return["["+(e==="complex64"?Bu(r):Array.from(r)).map((d,x)=>Mu(d,n[x],e)).join(", ")+"]"]}let c=t.slice(1),u=o.slice(1),p=o[0]*i,m=[];if(a>GC){for(let g=0;g<zu;g++){let d=g*p,x=d+p;m.push(...sh(r.slice(d,x),c,e,u,n,!1))}m.push("...");for(let g=a-zu;g<a;g++){let d=g*p,x=d+p;m.push(...sh(r.slice(d,x),c,e,u,n,g===a-1))}}else for(let g=0;g<a;g++){let d=g*p,x=d+p;m.push(...sh(r.slice(d,x),c,e,u,n,g===a-1))}let f=l===2?",":"";m[0]="["+(a>0?m[0]+f:"");for(let g=1;g<m.length-1;g++)m[g]=" "+m[g]+f;let h=`,
`;for(let g=2;g<l;g++)h+=`
`;return m[m.length-1]=" "+m[m.length-1]+"]"+(s?"":h),m}function Bu(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var Wt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=zt(t),o!=null){let n=o.length;k(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Rf(e,this.size),this.strides=Go(t)}set(t,...e){e.length===0&&(e=[0]),k(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return No().makeTensor(this.values,this.shape,this.dtype)}},No=null,Ul=null,sO=null;function HC(r){No=r}function KC(r){Ul=r}function qC(r){sO=r}var _t=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=zt(t),this.strides=Go(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return Ul.buffer(this.shape,this.dtype,t)}bufferSync(){return Ul.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return Bi(this.shape,t,this.dtype==="complex64")}arraySync(){return Bi(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=No().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>Wl(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),No().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=No().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>Wl(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await No().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),No().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return Ul.print(this,t)}clone(){return this.throwIfDisposed(),Ul.clone(this)}toString(t=!1){let e=this.dataSync();return WC(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),Ul.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),No().makeVariable(this,t,e,o)}};Object.defineProperty(_t,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function D(){return $u("Tensor",()=>_t)}D();var Qn=class extends _t{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!Ts(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);No().disposeTensor(this),this.dataId=t.dataId,No().incRef(this,null)}dispose(){No().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Qn,Symbol.hasInstance,{value:r=>r instanceof _t&&r.assign!=null&&r.assign instanceof Function});var oo={};Hr(oo,{assertTypesMatch:()=>aO,getTensorsInContainer:()=>Vu,isTensorInList:()=>lO,makeTypesMatch:()=>Dt});var Ry;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Ry||(Ry={}));var Fy;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Fy||(Fy={}));var _y;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(_y||(_y={}));var Oy;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Oy||(Oy={}));var Ly;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Ly||(Ly={}));var iO={float32:Oy,int32:Fy,bool:_y,complex64:Ly};function Ne(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return iO[r][t]}function ia(r){return Ne(r,"int32")}function ih(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function ah(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function Dt(r,t){if(r.dtype===t.dtype)return[r,t];let e=Ne(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function aO(r,t){k(r.dtype===t.dtype,()=>`The dtypes of the first(${r.dtype}) and second(${t.dtype}) input must match`)}function lO(r,t){return t.some(e=>e.id===r.id)}function Vu(r){let t=[];return jC(r,t,new Set),t}function jC(r,t,e){if(r==null)return;if(r instanceof _t){t.push(r);return}if(!cO(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),jC(s,t,e))}}function cO(r){return Array.isArray(r)||typeof r=="object"}function Py(r){return r.kernelName!=null}var lh=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},Gu=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new lh}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(qo(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new nh(this.backendInstance),!0}setupRegisteredKernels(){Ny(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Ny(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof dn)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(i=>n<this.pendingBackendInitId?!1:(this.registry[t]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,qo(`Initialization of backend ${t} failed`),qo(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return qo(`Initialization of backend ${t} failed`),qo(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),i=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=N.runKernel(Uo,{x:t}),o={x:t},n=i=>({x:()=>{let a="float32",l={x:i},c={dtype:a};return N.runKernel(Wo,l,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(zl(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-e-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let l,c=Py(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Py(t)){let{kernelName:h,inputs:g,attrs:d}=t;this.backendName==null&&this.backend;let x=zl(h,this.backendName);k(x!=null,()=>`Cannot find registered kernel '${h}' for backend '${this.backendName}'`),a=()=>{let b=this.backend.numDataIds();l=x.kernelFunc({inputs:g,attrs:d,backend:this.backend});let C=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(h,b,C);let w=C.map(S=>S.rank!=null?S:this.makeTensorFromTensorInfo(S));if(n){let S=this.getTensorsForGradient(h,g,w);o=this.saveTensorsForBackwardMode(S)}return w}}else{let{forwardFunc:h}=t,g=d=>{n&&(o=d.map(x=>this.keep(this.clone(x))))};a=()=>{let d=this.backend.numDataIds();l=this.tidy(()=>h(this.backend,g));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,d,x),x}}let{inputs:u,attrs:p}=t,m=Py(t)?null:t.backwardsFunc,f;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=a():(f=this.profiler.profileKernel(c,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(f),e=f.outputs)}),n&&this.addTapeNode(c,u,e,m,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(h=>u[h]!=null?u[h].shape:null),outputShapes:e.map(h=>h.shape),kernelTimeMs:f.timeMs,extraInfo:f.extraInfo}),Array.isArray(l)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=vy(t);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?(k(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(e).map(c=>e[c])):a=s.map(c=>e[c]);let l=o.filter((c,u)=>i[u]);return a.concat(l)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&Ja(t[0])&&(s=t.map(l=>Gl(l)));let i=n.write(s,e,o),a=new _t(e,o,i,this.nextTensorId());if(this.trackTensor(a,n),o==="string"){let l=this.state.tensorInfo.get(i),c=by(s);this.state.numBytes+=c-l.bytes,l.bytes=c}return a}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,i=new _t(n,s,o,this.nextTensorId());return this.trackTensor(i,e),i}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Qn(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Za(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Qn||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Za(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},l=vy(t);l!=null&&(n=l.gradFunc),n!=null&&(a.gradient=c=>(c=c.map((u,p)=>{if(u==null){let m=o[p],f=el(m.size,m.dtype);return this.makeTensor(f,m.shape,m.dtype)}return u}),n(c.length>1?c:c[0],s,i))),this.state.activeTape.push(a)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=Vu(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!o.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(k(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));k(s instanceof _t,()=>"The result y returned by f() must be a tensor.");let i=BC(this.state.activeTape,e,s);if(!n&&i.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=o??uO(s.shape),VC(a,i,c=>this.tidy(c),pO);let l=e.map(c=>a[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(t){return k(Qa(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{k(e.every(a=>a instanceof _t),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((a,l)=>{n[l]=a});let s=(a,l)=>(o=t(...e,l),k(o.value instanceof _t,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),k(Qa(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),i=(a,l)=>{let c=o.gradFunc(a,l),u=Array.isArray(c)?c:[c];k(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),k(u.every(m=>m instanceof _t),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((m,f)=>{p[f]=()=>m}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=sa(),o=await this.backend.time(t);return o.wallMs=sa()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new lh;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};Gu.nextTensorId=0;Gu.nextVariableId=0;function uO(r){let t=Eu(zt(r),"float32");return N.makeTensor(t,r,"float32")}function zy(){let r=Sy();if(r._tfengine==null){let t=new Au(r);r._tfengine=new Gu(t)}return wC(r._tfengine.ENV),HC(()=>r._tfengine),r._tfengine}var N=zy();function pO(r,t){let e={a:r,b:t};return N.runKernel("Add",e)}var xi={};Hr(xi,{isBrowser:()=>By,isMobile:()=>hO,mockIsMobile:()=>fO});function mO(){return typeof navigator<"u"&&navigator!=null}var My;function fO(r){My=r}function hO(r){if(My!==void 0)return My;if(r||mO()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function By(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var wr=z();wr.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});wr.registerFlag("IS_BROWSER",()=>By());wr.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");wr.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));wr.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));wr.registerFlag("PROD",()=>!1);wr.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>wr.getBool("DEBUG"));wr.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);wr.registerFlag("IS_TEST",()=>!1);wr.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>wr.getBool("DEBUG"));wr.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);wr.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);wr.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function ts(r,t){let e=r;if(nr(r))return t==="string"?[]:[r.length];if(ih(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(ah(r))return[r.buffer.size/(t==null?4:Za(t))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||nr(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&z().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&YC(r,o,[]),o}function YC(r,t,e){if(e=e||[],!Array.isArray(r)&&!nr(r)){k(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}k(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),k(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)YC(r[n],o,e.concat(n))}function XC(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function v(r,t,e,o="numeric"){if(r instanceof D())return XC(o,r.dtype,t,e),r;let n=ks(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),XC(o,n,t,e),r==null||!nr(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${l}'`)}let s=ts(r,n);!nr(r)&&!Array.isArray(r)&&(r=[r]);let a=n!=="string"?Vl(r,n):di(r,[],!0);return N.makeTensor(a,s,n)}function ch(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>v(s,`${t}[${i}]`,e,o))}var dO="__op";function T(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+dO;let n=(...s)=>{N.startScope(e);try{let i=o(...s);return Wi(i)&&console.error("Cannot return a Promise inside of tidy."),N.endScope(i),i}catch(i){throw N.endScope(null),i}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function gO(r,t){let e=v(r,"real","complex"),o=v(t,"imag","complex");Df(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return N.runKernel(il,n)}var Kr=T({complex_:gO});function jo(r,t,e,o){if(o==null)o=ks(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(ah(r)||ih(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return N.backend.createTensorFromGPUData(r,t||e,o)}if(!nr(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Ge(t);let n=zt(t),s=zt(e);k(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<e.length;++i){let a=e[i],l=i===e.length-1?a!==zt(t.slice(i)):!0;k(e[i]===t[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!nr(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?Vl(r,o):di(r,[],!0),N.makeTensor(r,t,o)}function Rr(r,t,e){let o=ts(r,e);return jo(r,t,o,e)}var es={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Je=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>nr(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let l=o;l<this.shards.length;l++){let c=this.shards[l],p=t+a-c.start,m=a,h=Math.min(e,c.end)-c.start,g=new Uint8Array(c.buffer,p,h-p);if(i.set(g,m),a+=g.length,e<c.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=xO(this.shards,e);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function xO(r,t){let e=0,o=r.length;for(;e<=o;){let n=Math.floor((o-e)/2)+e,s=t(r[n]);if(s===0)return n;s<0?o=n:e=n+1}return-1}function yO(r){z().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}qC(yO);function no(){return N}function Wu(){return N.memory()}function M(r,t){return N.tidy(r,t)}function wt(r){Vu(r).forEach(e=>e.dispose())}function Fe(r){return N.keep(r)}function uh(r){return N.setBackend(r)}function ZC(){return N.ready()}function JC(){return N.backendName}function ph(r,t,e=1){return N.registerBackend(r,t,e)}function mh(){return N.backend}var yi=4;async function eS(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(i=>i.name):Object.keys(r);for(let i=0;i<n.length;++i){let a=n[i],l=Array.isArray(r)?r[i].tensor:r[a];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${a}': ${l.dtype}`);let c={name:a,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let u=new Promise(async p=>{let m=await l.bytes(),f=m.reduce((d,x)=>d+x.length,0)+yi*m.length,h=new Uint8Array(f),g=0;for(let d=0;d<m.length;d++){let x=m[d],b=new Uint8Array(new Uint32Array([x.length]).buffer);h.set(b,g),g+=yi,h.set(x,g),g+=x.length}p(h)});o.push(u)}else o.push(l.data());t!=null&&(c.group=t),e.push(c)}let s=await Promise.all(o);return{data:CO(s),specs:e}}function fh(r,t){let e=new Je(r),o={},n=0;for(let s of t){let i=bO(s,(a,l)=>e.slice(n+a,n+l));o[s.name]=rS(s,e.slice(n,n+i)),n+=i}return o}function bO(r,t){let e=zt(r.shape),o;if("quantization"in r){let n=r.quantization;o=es[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=yi+new Uint32Array(t(n,n+yi))[0];return n}else o=es[r.dtype];return e*o}async function wO(r,t){let e=zt(r.shape),o;if("quantization"in r){let n=r.quantization;o=es[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=yi+new Uint32Array(await t(n,n+yi))[0];return n}else o=es[r.dtype];return e*o}function rS(r,t){let e=r.name,o=r.dtype,n=r.shape,s=zt(n),i,a=0;if("quantization"in r){let l=r.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${r.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(o!=="float32")throw new Error(`Weight ${r.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${o}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let c=es[l.dtype],u=l.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(o==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){i=new Float32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];i[p]=m*l.scale+l.min}}else if(l.dtype==="float16")i=NO()(u);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(o==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);i=new Int32Array(u.length);for(let p=0;p<u.length;p++){let m=u[p];i[p]=Math.round(m*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*c}else if(o==="string"){let l=zt(r.shape);i=[];for(let c=0;c<l;c++){let u=new Uint32Array(t.slice(a,a+yi))[0];a+=yi;let p=new Uint8Array(t.slice(a,a+u));i.push(p),a+=u}}else{let l=es[o];if(o==="float32")i=new Float32Array(t);else if(o==="int32")i=new Int32Array(t);else if(o==="bool")i=new Uint8Array(t);else if(o==="complex64"){i=new Float32Array(t);let c=new Float32Array(i.length/2),u=new Float32Array(i.length/2);for(let h=0;h<c.length;h++)c[h]=i[h*2],u[h]=i[h*2+1];let p=Rr(c,n,"float32"),m=Rr(u,n,"float32"),f=Kr(p,m);return p.dispose(),m.dispose(),f}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*l}return Rr(i,n,o)}async function QC(r,t,e){let o=new Uint8Array(t);for(;o.byteLength<e;){let{done:n,value:s}=await r.read();if(n&&s==null){let a=e-o.byteLength;throw new Error(`Reader is done but ${a} bytes are still expected`)}let i=new Uint8Array(o.length+s.byteLength);i.set(o,0),i.set(new Uint8Array(s),o.length),o=i}return o.buffer}async function Vy(r,t){let e={},o=r.getReader(),n=new ArrayBuffer(0);for(let s of t){let i=await wO(s,async(c,u)=>(n=await QC(o,n,u),n.slice(c,u)));n=await QC(o,n,i);let a=n.slice(0,i);n=n.slice(i);let l=rS(s,a);if(e[s.name]=l,JC()==="webgpu"){let c=mh();"uploadToGPU"in c&&zt(l.shape)>=z().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&c.uploadToGPU(l.dataId)}}return e}function CO(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Gy=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function tS(r){return Gy?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function oS(r){if(Gy)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function nS(r){if(Gy){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function sS(r){return Je.join(r)}function Wy(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function hh(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Uy(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function Hl(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Uy(r,e,o)}function Xo(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:tS(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:tS(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Je(r.weightData).byteLength}}function Uu(r){let t=[];for(let e of r)t.push(...e.weights);return t}function SO(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function IO(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function vO(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function NO(){let r=SO(),t=IO(),e=vO();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let i=0;i<o.length;i++){let a=o[i],l=r[e[a>>10]+(a&1023)]+t[a>>10];s[i]=l}return new Float32Array(n)}}var _e=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let a=i(t,o);a!==null&&n.push(a)}),n}},iS=r=>_e.registerSaveRouter(r),aS=r=>_e.registerLoadRouter(r),lS=r=>_e.getSaveHandlers(r),cS=(r,t)=>_e.getLoadHandlers(r,t);var Hy="tensorflowjs",Ky=1,aa="models_store",bi="model_info_store";function uS(){if(!z().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function qy(r){let t=r.result;t.createObjectStore(aa,{keyPath:"modelPath"}),t.createObjectStore(bi,{keyPath:"modelPath"})}var Yo=class{constructor(t){if(this.indexedDB=uS(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Hy,Ky);s.onupgradeneeded=()=>qy(s),s.onsuccess=()=>{let i=s.result;if(e==null){let a=i.transaction(aa,"readonly"),c=a.objectStore(aa).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(i.close(),n(c.error)),a.oncomplete=()=>i.close()}else{e.weightData=Je.join(e.weightData);let a=Xo(e),l=i.transaction(bi,"readwrite"),c=l.objectStore(bi),u;try{u=c.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(m){return n(m)}let p;u.onsuccess=()=>{p=i.transaction(aa,"readwrite");let m=p.objectStore(aa),f;try{f=m.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:a})}catch(h){return n(h)}f.onsuccess=()=>o({modelArtifactsInfo:a}),f.onerror=h=>{c=l.objectStore(bi);let g=c.delete(this.modelPath);g.onsuccess=()=>(i.close(),n(f.error)),g.onerror=d=>(i.close(),n(f.error))}},u.onerror=m=>(i.close(),n(u.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};Yo.URL_SCHEME="indexeddb://";var pS=r=>z().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Yo.URL_SCHEME)?TO(r.slice(Yo.URL_SCHEME.length)):null;_e.registerSaveRouter(pS);_e.registerLoadRouter(pS);function TO(r){return new Yo(r)}function kO(r){return r.startsWith(Yo.URL_SCHEME)?r.slice(Yo.URL_SCHEME.length):r}var dh=class{constructor(){this.indexedDB=uS()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Hy,Ky);o.onupgradeneeded=()=>qy(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(bi,"readonly"),a=s.objectStore(bi).getAll();a.onsuccess=()=>{let l={};for(let c of a.result)l[c.modelPath]=c.modelArtifactsInfo;t(l)},a.onerror=l=>(n.close(),e(a.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=kO(t),new Promise((e,o)=>{let n=this.indexedDB.open(Hy,Ky);n.onupgradeneeded=()=>qy(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(bi,"readwrite"),a=i.objectStore(bi),l=a.get(t),c;l.onsuccess=()=>{if(l.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=a.delete(t),p=()=>{c=s.transaction(aa,"readwrite");let f=c.objectStore(aa).delete(t);f.onsuccess=()=>e(l.result.modelArtifactsInfo),f.onerror=h=>o(l.error)};u.onsuccess=p,u.onerror=m=>(p(),s.close(),o(l.error))}},l.onerror=u=>(s.close(),o(l.error)),i.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var rs="/",Kl="tensorflowjs_models",mS="info",EO="model_topology",AO="weight_specs",$O="weight_data",DO="model_metadata";function fS(r){return{info:[Kl,r,mS].join(rs),topology:[Kl,r,EO].join(rs),weightSpecs:[Kl,r,AO].join(rs),weightData:[Kl,r,$O].join(rs),modelMetadata:[Kl,r,DO].join(rs)}}function hS(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function RO(r){let t=r.split(rs);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(rs)}function FO(r){return r.startsWith(Zo.URL_SCHEME)?r.slice(Zo.URL_SCHEME.length):r}var Zo=class{constructor(t){if(!z().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=fS(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Xo(t),s=Je.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,oS(s));let i={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw hS(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);e.format=a.format,e.generatedBy=a.generatedBy,e.convertedBy=a.convertedBy,a.signature!=null&&(e.signature=a.signature),a.userDefinedMetadata!=null&&(e.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(e.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(e.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(e.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=nS(i),e}};Zo.URL_SCHEME="localstorage://";var dS=r=>z().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Zo.URL_SCHEME)?_O(r.slice(Zo.URL_SCHEME.length)):null;_e.registerSaveRouter(dS);_e.registerLoadRouter(dS);function _O(r){return new Zo(r)}var gh=class{constructor(){k(z().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),k(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=Kl+rs,o=rs+mS;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let i=RO(s);t[i]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=FO(t);let e=fS(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return hS(e),o}};var ql="://",To=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){k(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(ql)&&(t=t.slice(0,t.indexOf(ql))),k(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();k(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function xh(r){if(r.indexOf(ql)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${To.getSchemes().join(",")}`);return{scheme:r.split(ql)[0],path:r.split(ql)[1]}}async function gS(r,t,e=!1){k(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=_e.getLoadHandlers(r);k(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),k(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=_e.getSaveHandlers(t);k(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),k(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let i=s[0],a=xh(r).scheme,l=xh(r).path,c=a===xh(r).scheme,u=await n.load();e&&c&&await To.getManager(a).removeModel(l);let p=await i.save(u);return e&&!c&&await To.getManager(a).removeModel(l),p.modelArtifactsInfo}async function xS(){let r=To.getSchemes(),t={};for(let e of r){let o=await To.getManager(e).listModels();for(let n in o){let s=e+ql+n;t[s]=o[n]}}return t}async function yS(r){let t=xh(r);return To.getManager(t.scheme).removeModel(t.path)}async function bS(r,t){return gS(r,t,!1)}async function wS(r,t){return gS(r,t,!0)}var jy=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!z().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return eh(t)}};if(z().get("IS_BROWSER")){z().setPlatform("browser",new jy);try{To.registerManager(Zo.URL_SCHEME,new gh)}catch{}try{To.registerManager(Yo.URL_SCHEME,new dh)}catch{}}var OO={importFetch:()=>CS()},Xy;var Yy=class{constructor(){this.util=SS(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return z().global.fetch!=null?z().global.fetch(t,e):(Xy==null&&(Xy=OO.importFetch()),Xy(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};z().get("IS_NODE")&&!z().get("IS_BROWSER")&&z().setPlatform("node",new Yy);function dt(r,t="float32",e){return t=t||"float32",Ge(r),new Wt(r,t,e)}function LO(r,t){let e=v(r,"x","cast");if(!yy(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return N.runKernel(Wo,o,n)}var Q=T({cast_:LO});function PO(r){let e={x:v(r,"x","clone","string_or_numeric")};return N.runKernel(Uo,e)}var Fr=T({clone_:PO});function IS(r,t=!1){console.log(r.toString(t))}zy();var zO={buffer:dt,cast:Q,clone:Fr,print:IS};KC(zO);function MO(r,t){let e=v(r,"a","add"),o=v(t,"b","add");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel("Add",n)}var J=T({add_:MO});function BO(r,t){let e=v(r,"a","floorDiv"),o=v(t,"b","floorDiv");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel($n,n)}var yh=T({floorDiv_:BO});function VO(r,t){let e=v(r,"a","div"),o=v(t,"b","div");if([e,o]=Dt(e,o),e.dtype==="int32"&&o.dtype==="int32")return yh(e,o);let n={a:e,b:o},s={};return N.runKernel(kn,n,s)}var it=T({div_:VO});function GO(r,t){let e=v(r,"a","mul"),o=v(t,"b","mul");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel(zn,n)}var R=T({mul_:GO});function WO(r){let t=v(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return N.runKernel(_s,e)}else{let e={x:t};return N.runKernel("Abs",e)}}var Te=T({abs_:WO});function UO(r){let e={x:v(r,"x","acos")};return N.runKernel(xn,e)}var Zy=T({acos_:UO});function HO(r){let e={x:v(r,"x","acosh")};return N.runKernel(yn,e)}var Jy=T({acosh_:HO});function KO(r,t=null,e=!1){let n={x:v(r,"x","all","bool")},s={axis:t,keepDims:e};return N.runKernel("All",n,s)}var Hu=T({all_:KO});function qO(r,t=null,e=!1){let n={x:v(r,"x","any","bool")},s={axis:t,keepDims:e};return N.runKernel("Any",n,s)}var Xl=T({any_:qO});function jO(r,t=0){let o={x:v(r,"x","argMax")},n={axis:t};return N.runKernel(Es,o,n)}var os=T({argMax_:jO});function XO(r,t=0){let o={x:v(r,"x","argMin")},n={axis:t};return N.runKernel(As,o,n)}var vS=T({argMin_:XO});function YO(r){let e={x:v(r,"x","asin")};return N.runKernel(bn,e)}var Qy=T({asin_:YO});function ZO(r){let e={x:v(r,"x","asinh")};return N.runKernel(wn,e)}var tb=T({asinh_:ZO});function JO(r){let e={x:v(r,"x","atan")};return N.runKernel(Cn,e)}var eb=T({atan_:JO});function QO(r,t){let e=v(r,"a","atan2"),o=v(t,"b","atan2");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel(In,n)}var NS=T({atan2_:QO});function tL(r){let e={x:v(r,"x","atanh")};return N.runKernel(Sn,e)}var rb=T({atanh_:tL});function eL(r,t,e,o,n="NHWC",s){let i=r[3],a=[...t,i],l=kS(n);return la(r,a,e,s,o,null,null,l)}function nb(r,t,e,o,n,s,i="channelsLast"){let[a,l]=Ku(t),c;if(i==="channelsLast")c=[a,l,r[3],r[3]];else if(i==="channelsFirst")c=[a,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return la(r,c,e,o,n,s,!1,i)}function rL(r,t,e,o,n,s,i="NDHWC"){let[a,l,c]=ob(t),u,p;if(i==="NDHWC")p="channelsLast",u=[a,l,c,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,l,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return TS(r,u,e,o,n,!1,p,s)}function la(r,t,e,o,n,s,i=!1,a="channelsLast"){let[l,c,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[l,c,u,p]=r;else if(a==="channelsFirst")[l,p,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[m,f,,h]=t,[g,d]=Ku(e),[x,b]=Ku(o),C=Yl(m,x),w=Yl(f,b),{padInfo:S,outHeight:E,outWidth:A}=sL(n,c,u,g,d,C,w,s,a),$=i?h*p:h,_;return a==="channelsFirst"?_=[l,$,E,A]:a==="channelsLast"&&(_=[l,E,A,$]),{batchSize:l,dataFormat:a,inHeight:c,inWidth:u,inChannels:p,outHeight:E,outWidth:A,outChannels:$,padInfo:S,strideHeight:g,strideWidth:d,filterHeight:m,filterWidth:f,effectiveFilterHeight:C,effectiveFilterWidth:w,dilationHeight:x,dilationWidth:b,inShape:r,outShape:_,filterShape:t}}function TS(r,t,e,o,n,s=!1,i="channelsLast",a){let[l,c,u,p,m]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,c,u,p,m]=r;else if(i==="channelsFirst")[l,m,c,u,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[f,h,g,,d]=t,[x,b,C]=ob(e),[w,S,E]=ob(o),A=Yl(f,w),$=Yl(h,S),_=Yl(g,E),{padInfo:L,outDepth:B,outHeight:W,outWidth:H}=iL(n,c,u,p,x,b,C,A,$,_,a),K=s?d*m:d,U;return i==="channelsFirst"?U=[l,K,B,W,H]:i==="channelsLast"&&(U=[l,B,W,H,K]),{batchSize:l,dataFormat:i,inDepth:c,inHeight:u,inWidth:p,inChannels:m,outDepth:B,outHeight:W,outWidth:H,outChannels:K,padInfo:L,strideDepth:x,strideHeight:b,strideWidth:C,filterDepth:f,filterHeight:h,filterWidth:g,effectiveFilterDepth:A,effectiveFilterHeight:$,effectiveFilterWidth:_,dilationDepth:w,dilationHeight:S,dilationWidth:E,inShape:r,outShape:U,filterShape:t}}function oL(r,t,e,o,n){o==null&&(o=sb(r,t,e));let s=r[0],i=r[1],a=qu((s-t+2*o)/e+1,n),l=qu((i-t+2*o)/e+1,n);return[a,l]}function nL(r,t,e,o,n,s){n==null&&(n=sb(r,t[0],o[0]));let i=[0,0,0,e];for(let a=0;a<3;a++)r[a]+2*n>=t[a]&&(i[a]=qu((r[a]-t[a]+2*n)/o[a]+1,s));return i}function sb(r,t,e,o=1){let n=Yl(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function Ku(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function ob(r){return typeof r=="number"?[r,r,r]:r}function Yl(r,t){return t<=1?r:r+(r-1)*(t-1)}function sL(r,t,e,o,n,s,i,a,l){let c,u,p;if(typeof r=="number"){c={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let f=oL([t,e],s,o,r,a);u=f[0],p=f[1]}else if(r==="same"){u=Math.ceil(t/o),p=Math.ceil(e/n);let m=Math.max(0,(u-1)*o+s-t),f=Math.max(0,(p-1)*n+i-e),h=Math.floor(m/2),g=m-h,d=Math.floor(f/2),x=f-d;c={top:h,bottom:g,left:d,right:x,type:"SAME"}}else if(r==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((e-i+1)/n);else if(typeof r=="object"){let m=l==="channelsLast"?r[1][0]:r[2][0],f=l==="channelsLast"?r[1][1]:r[2][1],h=l==="channelsLast"?r[2][0]:r[3][0],g=l==="channelsLast"?r[2][1]:r[3][1];c={top:m,bottom:f,left:h,right:g,type:m===0&&f===0&&h===0&&g===0?"VALID":"EXPLICIT"},u=qu((t-s+m+f)/o+1,a),p=qu((e-i+h+g)/n+1,a)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outHeight:u,outWidth:p}}function iL(r,t,e,o,n,s,i,a,l,c,u){let p,m,f,h;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let d=nL([t,e,o,1],[a,l,c],1,[n,s,i],r,u);m=d[0],f=d[1],h=d[2]}else if(r==="same"){m=Math.ceil(t/n),f=Math.ceil(e/s),h=Math.ceil(o/i);let g=(m-1)*n+a-t,d=(f-1)*s+l-e,x=(h-1)*i+c-o,b=Math.floor(g/2),C=g-b,w=Math.floor(d/2),S=d-w,E=Math.floor(x/2),A=x-E;p={top:w,bottom:S,left:E,right:A,front:b,back:C,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:m,outHeight:f,outWidth:h}}function qu(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function qr(r){let[t,e,o]=Ku(r);return t===1&&e===1&&o===1}function Ue(r,t){return qr(r)||qr(t)}function Jo(r){return Ku(r).every(t=>t>0)}function kS(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Zt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")k(gn(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{k(gn(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function aL(r,t){let o={x:v(r,"x","reshape","string_or_numeric")},n={shape:t};return N.runKernel(ri,o,n)}var F=T({reshape_:aL});function lL(r,t,e,o,n){let s=v(r,"x","avgPool","float32"),i=1;k(Ue(e,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`);let a=s,l=!1;s.rank===3&&(l=!0,a=F(s,[1,s.shape[0],s.shape[1],s.shape[2]])),k(a.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${a.rank}.`),Zt("avgPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel($s,c,u);return p=Q(p,s.dtype),l?F(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ca=T({avgPool_:lL});function cL(r,t,e,o,n,s="NDHWC"){let i=v(r,"x","avgPool3d","float32"),a=i,l=!1;i.rank===4&&(l=!0,a=F(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(a.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${a.rank}.`),k(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),k(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),Zt("avgPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(Ds,c,u);return p=Q(p,a.dtype),l?F(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var ib=T({avgPool3d_:cL});function uL(r,t=0){k(r.length>=1,()=>"Pass at least one tensor to concat");let e=ch(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Fr(e[0]);let o=e,n={axis:t};return N.runKernel(Os,o,n)}var Qt=T({concat_:uL});function pL(r,t,e=!1,o=!1){let n=v(r,"a","matMul"),s=v(t,"b","matMul");[n,s]=Dt(n,s);let i={a:n,b:s},a={transposeA:e,transposeB:o};return N.runKernel(Rs,i,a)}var Mt=T({matMul_:pL});function mL(r){let e={x:v(r,"x","sigmoid","float32")};return N.runKernel(qn,e)}var so=T({sigmoid_:mL});function fL(r,t,e){let o=v(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return N.runKernel(ai,n,s)}var Ot=T({slice_:fL});function hL(r){let e={x:v(r,"x","tanh","float32")};return N.runKernel(Zn,e)}var ua=T({tanh_:hL});function dL(r,t,e){let o=v(r,"x","batchToSpaceND"),n=t.reduce((a,l)=>a*l);k(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),k(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),k(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},i={blockShape:t,crops:e};return N.runKernel(Fs,s,i)}var Zl=T({batchToSpaceND_:dL});function ES(r){let t;return r.rank===0||r.rank===1?t=F(r,[1,1,1,r.size]):r.rank===2?t=F(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=F(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function gL(r,t,e,o,n,s){s==null&&(s=.001);let i=v(r,"x","batchNorm"),a=v(t,"mean","batchNorm"),l=v(e,"variance","batchNorm"),c;n!=null&&(c=v(n,"scale","batchNorm"));let u;o!=null&&(u=v(o,"offset","batchNorm")),k(a.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),k(u==null||a.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),k(c==null||a.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let m={x:ES(i),scale:c,offset:u,mean:a,variance:l},f={varianceEpsilon:s},h=N.runKernel(Ws,m,f);return F(h,i.shape)}var wi=T({batchNorm_:gL});function xL(r,t,e,o,n,s){let i=v(r,"x","batchNorm"),a=v(t,"mean","batchNorm"),l=v(e,"variance","batchNorm"),c;n!=null&&(c=v(n,"scale","batchNorm"));let u;return o!=null&&(u=v(o,"offset","batchNorm")),k(i.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${i.rank}.`),k(a.rank===2||a.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${a.rank}.`),k(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&k(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${c.rank}.`),u!=null&&k(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),wi(i,a,l,u,c,s)}var ab=T({batchNorm2d_:xL});function yL(r,t,e,o,n,s){let i=v(r,"x","batchNorm"),a=v(t,"mean","batchNorm"),l=v(e,"variance","batchNorm"),c;n!=null&&(c=v(n,"scale","batchNorm"));let u;return o!=null&&(u=v(o,"offset","batchNorm")),k(i.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${i.rank}.`),k(a.rank===3||a.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${a.rank}.`),k(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&k(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${c.rank}.`),u!=null&&k(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),wi(i,a,l,u,c,s)}var lb=T({batchNorm3d_:yL});function bL(r,t,e,o,n,s){let i=v(r,"x","batchNorm"),a=v(t,"mean","batchNorm"),l=v(e,"variance","batchNorm"),c;n!=null&&(c=v(n,"scale","batchNorm"));let u;return o!=null&&(u=v(o,"offset","batchNorm")),k(i.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${i.rank}.`),k(a.rank===4||a.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${a.rank}.`),k(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&k(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${c.rank}.`),u!=null&&k(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),wi(i,a,l,u,c,s)}var cb=T({batchNorm4d_:bL});function wL(r,t,e){let o=v(r,"x","bincount"),n=v(t,"weights","bincount");k(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),k(e>=0,()=>`size must be non-negative, but got ${e}.`),k(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},i={size:e};return N.runKernel(sl,s,i)}var AS=T({bincount_:wL});function CL(r,t){let e=v(r,"broadcastTo","x"),o=e.shape;if(Ge(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let c=e.shape.slice();for(;c.length<t.length;)c.unshift(1);e=F(e,c)}let n=e.shape,s=Array.from(t);for(let c=t.length-1;c>=0;c--)if(n[c]===t[c])s[c]=1;else if(e.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return Fr(e);let a={x:e},l={reps:s};return N.runKernel(Ho,a,l)}var ns=T({broadcastTo_:CL});function SL(r){let e={x:v(r,"x","ceil","float32")};return N.runKernel(vn,e)}var ub=T({ceil_:SL});function ss(r,t,e){Ge(r),e=e||ks(t);let o={shape:r,value:t,dtype:e};return N.runKernel(yl,{},o)}function IL(r,t,e){let o=v(r,"x","clipByValue");if(k(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return ss(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return N.runKernel(Nn,n,s)}var He=T({clipByValue_:IL});function vL(r){return Qt(r,0)}var pb=T({concat1d_:vL});function NL(r,t){return Qt(r,t)}var mb=T({concat2d_:NL});function TL(r,t){return Qt(r,t)}var fb=T({concat3d_:TL});function kL(r,t){return Qt(r,t)}var hb=T({concat4d_:kL});function EL(r,t,e,o,n="NHWC",s=[1,1],i){let a=v(r,"x","conv2d","float32"),l=v(t,"filter","conv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=F(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),k(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),Zt("conv2d",o,i);let p=n==="NHWC"?c.shape[3]:c.shape[1];k(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),k(Ue(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),k(Jo(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),k(Jo(e),()=>"Error in conv2D: Strides should be larger than 0.");let m={x:c,filter:l},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},h=N.runKernel(Ls,m,f);return u?F(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var _r=T({conv2d_:EL});function AL(r,t,e,o,n="NWC",s=1,i){let a=v(r,"x","conv1d"),l=v(t,"filter","conv1d"),c=a,u=!1;a.rank===2&&(u=!0,c=F(a,[1,a.shape[0],a.shape[1]])),k(c.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),k(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),Zt("conv1d",o,i),k(c.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${l.shape[1]}.`),k(Ue(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),k(Jo(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),k(Jo(e),()=>"Error in conv1D: Stride should be larger than 0."),k(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=F(l,[1,l.shape[0],l.shape[1],l.shape[2]]),m=F(c,[c.shape[0],1,c.shape[1],c.shape[2]]),d=_r(m,p,[1,e],o,"NHWC",[1,s],i);return u?F(d,[d.shape[2],d.shape[3]]):F(d,[d.shape[0],d.shape[2],d.shape[3]])}var ju=T({conv1d_:AL});function $L(r,t,e,o,n,s="NHWC",i){k(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let a=r,l=t,c=!1;t.rank===3&&(c=!0,l=F(t,[1,t.shape[0],t.shape[1],t.shape[2]]),a=[1,r[0],r[1],r[2]]),k(a.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${a.length}.`),k(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),k(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?a[3]:a[1],p=s==="NHWC"?l.shape[3]:l.shape[1];k(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),k(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),Zt("conv2dDerInput",n,i);let m={dy:l,filter:e},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,inputShape:a},h=N.runKernel(Ps,m,f);return c?F(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var Jl=T({conv2DBackpropInput_:$L});function DL(r,t,e,o,n,s){let i=v(r,"x","conv2dTranspose"),a=v(t,"filter","conv2dTranspose");return Jl(e,i,a,o,n,"NHWC",s)}var Xu=T({conv2dTranspose_:DL});function RL(r,t,e,o,n="NDHWC",s=[1,1,1]){let i=v(r,"x","conv3d"),a=v(t,"filter","conv3d"),l=i,c=!1;i.rank===4&&(c=!0,l=F(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),k(a.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${a.rank}.`),k(l.shape[4]===a.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${a.shape[3]}.`),k(Ue(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),k(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),k(Jo(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),k(Jo(e),()=>"Error in conv3D: Strides should be larger than 0.");let u={x:l,filter:a},p={strides:e,pad:o,dataFormat:n,dilations:s},m=N.runKernel(zs,u,p);return c?F(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var db=T({conv3d_:RL});function FL(r,t,e,o,n){k(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,i=t,a=!1;t.rank===4&&(a=!0,i=F(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],c=i.shape[4];k(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),k(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),k(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),k(l===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${e.shape[3]}.`),k(c===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${c}) must match output depth for filter ${e.shape[4]}.`);let u={dy:i,filter:e},p={pad:n,strides:o,inputShape:s},m=N.runKernel(cl,u,p);return a?F(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var Ch=T({conv3DBackpropInput_:FL});function _L(r,t,e,o,n){let s=v(r,"x","conv3dTranspose"),i=v(t,"filter","conv3dTranspose");return Ch(e,s,i,o,n)}var gb=T({conv3dTranspose_:_L});function OL(r){let e={x:v(r,"x","cos","float32")};return N.runKernel("Cos",e)}var pa=T({cos_:OL});function LL(r){let e={x:v(r,"x","cosh","float32")};return N.runKernel(Tn,e)}var Yu=T({cosh_:LL});function PL(r,t=0,e=!1,o=!1){let s={x:v(r,"x","cumprod")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(ul,s,i)}var Zu=T({cumprod_:PL});function zL(r,t=0,e=!1,o=!1){let s={x:v(r,"x","cumsum")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(Ms,s,i)}var Sh=T({cumsum_:zL});function ML(r,t,e,o=!1){let n=v(r,"x","denseBincount"),s=v(t,"weights","denseBincount");k(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),k(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),k(e>=0,()=>`size must be non-negative, but got ${e}.`),k(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let i={x:n,weights:s},a={size:e,binaryOutput:o};return N.runKernel(ml,i,a)}var Ih=T({denseBincount_:ML});function BL(r,t,e="NHWC"){let o=v(r,"x","depthToSpace","float32"),n=e==="NHWC"?o.shape[1]:o.shape[2],s=e==="NHWC"?o.shape[2]:o.shape[3],i=e==="NHWC"?o.shape[3]:o.shape[1];k(t>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${t}`),k(n*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${t}  for depthToSpace with input shape
    ${o.shape}`),k(s*t>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${t} for depthToSpace with input shape
        ${o.shape}`),k(i%(t*t)===0,()=>`Dimension size must be evenly divisible by ${t*t} but is ${i} for depthToSpace with input shape ${o.shape}`);let a={x:o},l={blockSize:t,dataFormat:e};return N.runKernel(fl,a,l)}var $S=T({depthToSpace_:BL});function VL(r,t,e,o,n="NHWC",s=[1,1],i){let a=v(r,"x","depthwiseConv2d","float32"),l=v(t,"filter","depthwiseConv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=F(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(c.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),k(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=n==="NHWC"?c.shape[3]:c.shape[1];k(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),Zt("depthwiseConv2d",o,i);let m={x:c,filter:l},f={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},h=N.runKernel(Bs,m,f);return u?F(h,[h.shape[1],h.shape[2],h.shape[3]]):h}var is=T({depthwiseConv2d_:VL});function GL(r,t,e,o,n=[1,1],s="NHWC"){let i=v(r,"x","dilation2d"),a=v(t,"filter","dilation2d");k(i.rank===3||i.rank===4,()=>`Error in dilation2d: input must be rank 3 or 4, but got rank ${i.rank}.`),k(a.rank===3,()=>`Error in dilation2d: filter must be rank 3, but got rank ${a.rank}.`),k(s==="NHWC",()=>`Error in dilation2d: Only NHWC is currently supported, but got dataFormat of ${s}`);let l=i,c=!1;i.rank===3&&(l=F(i,[1,i.shape[0],i.shape[1],i.shape[2]]),c=!0),k(l.shape[3]===a.shape[2],()=>`Error in dilation2d:  input and filter must have the same depth: ${l.shape[3]} vs ${a.shape[2]}`);let u={x:l,filter:a},p={strides:e,pad:o,dilations:n},m=N.runKernel(Vs,u,p);return c?F(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var DS=T({dilation2d_:GL});var Or={};Hr(Or,{assertAndGetBroadcastShape:()=>Nt,getBroadcastDims:()=>RS,getReductionAxes:()=>qt});function RS(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,i=r[s]||1;(t[t.length-1-n]||1)>1&&i===1&&o.unshift(s)}return o}function qt(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,i=t[s];(n==null||n===1&&i>1)&&e.unshift(s)}return e}function Nt(r,t){let e=Math.max(r.length,t.length),o=new Array(e);for(let n=0;n<e;n++){let s=r[r.length-n-1];s==null&&(s=1);let i=t[t.length-n-1];if(i==null&&(i=1),s===1)o[e-n-1]=i;else if(i===1)o[e-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(a)}else o[e-n-1]=s}return o}function WL(r,t){let e=v(r,"a","equal","string_or_numeric"),o=v(t,"b","equal","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ui,n)}var pr=T({equal_:WL});function UL(r,t,e){let o=v(t,"a","where"),n=v(e,"b","where"),s=v(r,"condition","where","bool"),i=Nt(Nt(s.shape,o.shape),n.shape),a=ns(s,i),l=ns(o,i),c=ns(n,i),u={condition:a,t:l,e:c};return N.runKernel(ii,u)}var te=T({where_:UL});function HL(r){let e={x:v(r,"x","zerosLike")};return N.runKernel(fi,e)}var gt=T({zerosLike_:HL});function KL(r,t){let e=v(r,"a","div"),o=v(t,"b","div");[e,o]=Dt(e,o);let n=it(e,o),s=gt(n),i=pr(o,s);return te(i,s,n)}var FS=T({divNoNan_:KL});function qL(r,t){let e=v(r,"t1","dot"),o=v(t,"t2","dot");k((e.rank===1||e.rank===2)&&(o.rank===1||o.rank===2),()=>`Error in dot: inputs must all be rank 1 or 2, but got ranks ${e.rank} and ${o.rank}.`);let n=e.rank===1?e.size:e.shape[1],s=o.rank===1?o.size:o.shape[0];if(k(n===s,()=>`Error in dot: inner dimensions of inputs must match, but got ${n} and ${s}.`),e.rank===1&&o.rank===1){let i=F(e,[1,-1]),a=F(o,[-1,1]),l=Mt(i,a);return F(l,[])}else if(e.rank===1&&o.rank===2){let i=F(e,[1,-1]),a=F(o,[o.shape[0],o.shape[1]]),l=Mt(i,a);return F(l,[l.size])}else if(e.rank===2&&o.rank===1){let i=F(o,[-1,1]),a=Mt(e,i);return F(a,[a.size])}else{let i=F(o,[o.shape[0],o.shape[1]]);return Mt(e,i)}}var _S=T({dot_:qL});function jL(r,...t){let e=t.map((n,s)=>v(n,`tensors${s}`,"einsum")),o={equation:r};return N.runKernel(gl,e,o)}var tc=T({einsum_:jL});function XL(r){let e={x:v(r,"x","elu","float32")};return N.runKernel("Elu",e)}var as=T({elu_:XL});function YL(r){let t=v(r,"x","erf");k(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=Q(t,"float32"));let e={x:t};return N.runKernel("Erf",e)}var Ju=T({erf_:YL});function xb(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function OS(r,t,e){let o=r.length+t.length,n=[],s=0,i=0;for(let a=0;a<o;a++)e.indexOf(a)===-1?n.push(r[s++]):n.push(t[i++]);return n}function yb(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Qo(r,t){let e=t.map(o=>1);return OS(r,e,t)}function ZL(r,t,e){k(xb(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function bb(r,t){if(xb(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function Qu(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function JL(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function QL(r,t=null,e=!1){let n={x:v(r,"x","max")},s={reductionIndices:t,keepDims:e};return N.runKernel("Max",n,s)}var Ke=T({max_:QL});function tP(r,t=null,e=!1){let n={x:v(r,"x","min")},s={axis:t,keepDims:e};return N.runKernel("Min",n,s)}var Ci=T({min_:tP});function eP(r,t){let e=v(r,"base","pow"),o=v(t,"exp","pow");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel("Pow",n)}var Cr=T({pow_:eP});function bt(r,t){if((nr(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&nr(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return jo(r,[],[],t)}function rP(r){let e={x:v(r,"x","sqrt","float32")};return N.runKernel(Xn,e)}var jt=T({sqrt_:rP});function oP(r){let t=v(r,"x","square"),e={};return N.runKernel("Square",{x:t},e)}var $t=T({square_:oP});function nP(r,t=null,e=!1){let o=v(r,"x","sum");o.dtype==="bool"&&(o=Q(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return N.runKernel("Sum",n,s)}var lt=T({sum_:nP});function sP(r,t="euclidean",e=null,o=!1){r=v(r,"x","norm");let n=LS(r,t,e),s=n.shape;if(o){let i=Ae(e,r.shape);s=Qo(n.shape,i)}return F(n,s)}function LS(r,t,e=null){if(r.rank===0)return Te(r);if(r.rank!==1&&e===null)return LS(F(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return lt(Te(r),e);if(t===1/0)return Ke(Te(r),e);if(t===-1/0)return Ci(Te(r),e);if(t==="euclidean"||t===2)return jt(lt(Cr(Te(r),bt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Ke(lt(Te(r),e[0]),e[1]-1);if(t===1/0)return Ke(lt(Te(r),e[1]),e[0]);if(t===-1/0)return Ci(lt(Te(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return jt(lt($t(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Si=T({norm_:sP});function iP(r,t=null,e=!1){return Si(r,"euclidean",t,e)}var PS=T({euclideanNorm_:iP});function aP(r){let e={x:v(r,"x","exp")};return N.runKernel("Exp",e)}var Oe=T({exp_:aP});function lP(r,t=0){let e=v(r,"x","expandDims","string_or_numeric");k(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return N.runKernel(Gs,o,n)}var Se=T({expandDims_:lP});function cP(r){let e={x:v(r,"x","expm1")};return N.runKernel(En,e)}var Cb=T({expm1_:cP});function uP(r,t){let e=v(r,"x","tile","string_or_numeric");k(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return N.runKernel(Ho,o,n)}var Qe=T({tile_:uP});function pP(r,t,e,o="float32"){t==null&&(t=r);let n=dt([r,t],o),s=r<=t?r:t;for(let a=0;a<s;++a)n.set(1,a,a);let i=F(n.toTensor(),[r,t]);if(e==null)return i;if(e.length===1)return Qe(Se(i,0),[e[0],1,1]);if(e.length===2)return Qe(Se(Se(i,0),0),[e[0],e[1],1,1]);if(e.length===3)return Qe(Se(Se(Se(i,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var nc=T({eye_:pP});function mP(r){let e={x:v(r,"x","floor","float32")};return N.runKernel(An,e)}var ls=T({floor_:mP});function fP(r,t,e=0,o=0){let n=v(r,"x","gather"),s=v(t,"indices","gather","int32"),i={x:n,indices:s},a={axis:e,batchDims:o};return N.runKernel(Us,i,a)}var fa=T({gather_:fP});function hP(r,t){let e=v(r,"a","greater","string_or_numeric"),o=v(t,"b","greater","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Hi,n)}var de=T({greater_:hP});function dP(r,t){let e=v(r,"a","greaterEqual","string_or_numeric"),o=v(t,"b","greaterEqual","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Dn,n)}var Sr=T({greaterEqual_:dP});function gP(r){let e={input:v(r,"input","imag")};return N.runKernel(Cl,e)}var sc=T({imag_:gP});function xP(r){let e={x:v(r,"x","isFinite")};return N.runKernel(Rn,e)}var Sb=T({isFinite_:xP});function yP(r){let e={x:v(r,"x","isInf")};return N.runKernel(Fn,e)}var Ib=T({isInf_:yP});function bP(r){let e={x:v(r,"x","isNaN")};return N.runKernel(_n,e)}var vb=T({isNaN_:bP});function wP(r,t=.2){let o={x:v(r,"x","leakyRelu")},n={alpha:t};return N.runKernel(Hs,o,n)}var ha=T({leakyRelu_:wP});function CP(r,t){let e=v(r,"a","less","string_or_numeric"),o=v(t,"b","less","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ki,n)}var da=T({less_:CP});function SP(r,t){let e=v(r,"a","lessEqual","string_or_numeric"),o=v(t,"b","lessEqual","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(qi,n)}var io=T({lessEqual_:SP});function IP(r,t=5,e=1,o=1,n=.5){let s=v(r,"x","localResponseNormalization");k(s.rank===4||s.rank===3,()=>`Error in localResponseNormalization: x must be rank 3 or 4 but got
               rank ${s.rank}.`),k(gn(t),()=>`Error in localResponseNormalization: depthRadius must be an integer but got depthRadius ${t}.`);let i=s,a=!1;s.rank===3&&(a=!0,i=F(s,[1,s.shape[0],s.shape[1],s.shape[2]]));let l={x:i},c={depthRadius:t,bias:e,alpha:o,beta:n},u=N.runKernel("LRN",l,c);return a?F(u,[u.shape[1],u.shape[2],u.shape[3]]):u}var zS=T({localResponseNormalization_:IP});function vP(r){let e={x:v(r,"x","log","float32")};return N.runKernel("Log",e)}var mr=T({log_:vP});function NP(r){let e={x:v(r,"x","log1p")};return N.runKernel(On,e)}var np=T({log1p_:NP});function Nb(r,t){k(Qa(r),()=>"The f passed in variableGrads(f) must be a function"),k(t==null||Array.isArray(t)&&t.every(c=>c instanceof Qn),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let c in N.registeredVariables)t.push(N.registeredVariables[c])}let o=e?t.filter(c=>!c.trainable):null,n=t.length;t=t.filter(c=>c.trainable),k(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=N.gradients(r,t,null,s);k(a.some(c=>c!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),k(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return t.forEach((c,u)=>{a[u]!=null&&(l[c.name]=a[u])}),o?.forEach(c=>l[c.name]=null),{value:i,grads:l}}function Xr(r){return N.customGrad(r)}function TP(r){let e={x:v(r,"x","neg")};return N.runKernel("Neg",e)}var Lt=T({neg_:TP});function kP(r){let e={x:v(r,"x","softplus")};return N.runKernel(jn,e)}var tn=T({softplus_:kP});function EP(r){let t=v(r,"x","logSigmoid");return Xr(o=>({value:Lt(tn(Lt(o))),gradFunc:i=>R(i,so(Lt(o)))}))(t)}var Tb=T({logSigmoid_:EP});function AP(r,t){let e=v(r,"a","sub"),o=v(t,"b","sub");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel("Sub",n)}var ut=T({sub_:AP});function $P(r,t=-1){let e=v(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return Xr((n,s)=>{let a=Ke(n,t,!0),l=ut(n,a),c=ut(Q(l,"float32"),mr(lt(Oe(l),t,!0)));return s([c]),{value:c,gradFunc:(p,m)=>{let[f]=m,h=!0,g=Oe(f);return ut(p,R(lt(p,t,h),g))}}})(e)}var ip=T({logSoftmax_:$P});function DP(r,t=null,e=!1){let o=v(r,"x","logSumExp"),n=Ae(t,o.shape),s=Ke(o,n,!0),i=ut(o,s),a=Oe(i),l=lt(a,n),c=mr(l),u=J(F(s,c.shape),c);if(e){let p=Qo(u.shape,n);return F(u,p)}return u}var ap=T({logSumExp_:DP});function RP(r,t){let e=v(r,"a","logicalAnd","bool"),o=v(t,"b","logicalAnd","bool");Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(ji,n)}var sr=T({logicalAnd_:RP});function FP(r){let e={x:v(r,"x","logicalNot","bool")};return N.runKernel(Xi,e)}var lc=T({logicalNot_:FP});function _P(r,t){let e=v(r,"a","logicalOr","bool"),o=v(t,"b","logicalOr","bool");Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Yi,n)}var vh=T({logicalOr_:_P});function OP(r,t){let e=v(r,"a","logicalXor","bool"),o=v(t,"b","logicalXor","bool");return Nt(e.shape,o.shape),sr(vh(r,t),lc(sr(r,t)))}var MS=T({logicalXor_:OP});function LP(r,t,e,o,n){let s=v(r,"x","maxPool"),i=1,a=s,l=!1;s.rank===3&&(l=!0,a=F(s,[1,s.shape[0],s.shape[1],s.shape[2]])),k(a.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.rank}.`),k(Ue(e,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`),Zt("maxPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel(Ks,c,u);return l?F(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var ga=T({maxPool_:LP});function PP(r,t=[1,1,1],e,o,n,s="NDHWC"){let i=v(r,"x","maxPool3d"),a=i,l=!1;i.rank===4&&(l=!0,a=F(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),k(a.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${a.rank}.`),k(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),Zt("maxPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(qs,c,u);return l?F(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var kb=T({maxPool3d_:PP});function zP(r,t){let e=v(r,"a","maximum"),o=v(t,"b","maximum");[e,o]=Dt(e,o),e.dtype==="bool"&&(e=Q(e,"int32"),o=Q(o,"int32")),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ln,n)}var Lr=T({maximum_:zP});function MP(r,t=null,e=!1){let n={x:v(r,"x","mean")},s={axis:t,keepDims:e};return N.runKernel(js,n,s)}var oe=T({mean_:MP});function ee(r,t="float32"){if(Ge(r),t==="complex64"){let o=ee(r,"float32"),n=ee(r,"float32");return Kr(o,n)}let e=el(zt(r),t);return N.makeTensor(e,r,t)}function fr(r,t="float32"){if(Ge(r),t==="complex64"){let o=fr(r,"float32"),n=ee(r,"float32");return Kr(o,n)}let e=Eu(zt(r),t);return N.makeTensor(e,r,t)}function BP(r,t){let e=v(r,"a","minimum"),o=v(t,"b","minimum");[e,o]=Dt(e,o),e.dtype==="bool"&&(e=Q(e,"int32"),o=Q(o,"int32")),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Pn,n)}var en=T({minimum_:BP});function VP(r,t,e){k(e==="reflect"||e==="symmetric",()=>`Invalid mode. Mode must be either reflect or symmetric. Got ${e}.`);let o=v(r,"x","mirrorPad");if(o.rank===0)throw new Error("mirrorPad(scalar) is not defined. Pass non-scalar to mirrorPad");k(t.length===o.rank,()=>`Padding doesn't match input. Must be ${o.rank}. Got ${t.length}.`);let n=e==="reflect"?1:0;for(let a=0;a<o.rank;a++)k(t[a].length===2,()=>"Invalid number of paddings. Must be length of 2 each."),k(t[a][0]>=0&&t[a][0]<=o.shape[a]-n&&t[a][1]>=0&&t[a][1]<=o.shape[a]-n,()=>`Padding in dimension ${a} cannot be greater than or equal to ${o.shape[a]-n} or less than 0 for input of shape ${o.shape}`);let s={paddings:t,mode:e},i={x:o};return N.runKernel(Xs,i,s)}var BS=T({mirrorPad_:VP});function GP(r,t){let e=v(r,"a","mod"),o=v(t,"b","mod");[e,o]=Dt(e,o);let n={a:e,b:o};return N.runKernel("Mod",n)}var VS=T({mod_:GP});function WP(r,t=null,e=!1){r=v(r,"x","moments");let o=Ae(t,r.shape),n=oe(r,o,e),s=n.shape;e||(s=Qo(n.shape,o));let i=$t(ut(Q(r,"float32"),F(n,s))),a=oe(i,o,e);return{mean:n,variance:a}}var uc=T({moments_:WP});function UP(r,t){let e=v(r,"a","notEqual","string_or_numeric"),o=v(t,"b","notEqual","string_or_numeric");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Zi,n)}var Ii=T({notEqual_:UP});function HP(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let i={indices:v(r,"indices","oneHot","int32")},a={dtype:n,depth:t,onValue:e,offValue:o};return N.runKernel(Zs,i,a)}var pc=T({oneHot_:HP});function KP(r){let e={x:v(r,"x","onesLike")};return N.runKernel(Ys,e)}var Le=T({onesLike_:KP});function qP(r,t,e=0){let o=v(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return N.runKernel(Qs,s,n)}var xa=T({pad_:qP});function jP(r,t,e){let o=v(r,"x","spaceToBatchND");k(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),k(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),k(o.shape.reduce((i,a,l)=>l>0&&l<=t.length?i&&(a+e[l-1][0]+e[l-1][1])%t[l-1]===0:i,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return N.runKernel(li,n,s)}var mc=T({spaceToBatchND_:jP});function XP(r,t,e,o,n,s,i){n==null&&(n=[1,1]),s==null&&(s=1),o===0&&(o="valid");let a=v(r,"x","maxPool"),l=a,c=!1;a.rank===3&&(c=!0,l=F(a,[1,a.shape[0],a.shape[1],a.shape[2]])),k(Ue(s,n),()=>`Error in pool: Either strides or dilations must be 1. Got strides ${s} and dilations '${n}'`);let u=nb(l.shape,t,s,n,o),p=[u.dilationHeight,u.dilationWidth],m;o==="same"?m=ZP([u.filterHeight,u.filterWidth],p):m=[[0,0],[0,0]];let f=p[0]===1&&p[1]===1,[h,g]=YP([u.inHeight,u.inWidth],p,m),d=f?o:"valid",x=f?l:mc(l,p,h),C=(e==="avg"?()=>ca(x,t,s,d,i):()=>ga(x,t,s,d,i))(),w=f?C:Zl(C,p,g);return c?F(w,[w.shape[1],w.shape[2],w.shape[3]]):w}function YP(r,t,e){let o=e.map(u=>u[0]),n=e.map(u=>u[1]),s=r.concat(o,n),i=t.map((u,p)=>(u-s[p]%u)%u),a=n.map((u,p)=>u+i[p]),l=t.map((u,p)=>[o[p],a[p]]),c=t.map((u,p)=>[0,i[p]]);return[l,c]}function ZP(r,t){let o=r.map((i,a)=>i+(i-1)*(t[a]-1)).map(i=>i-1),n=o.map(i=>Math.floor(i/2)),s=o.map((i,a)=>i-n[a]);return o.map((i,a)=>[n[a],s[a]])}var GS=T({pool_:XP});function JP(r,t){let e=v(r,"x","prelu"),o=v(t,"alpha","prelu"),n={x:e,alpha:o};return N.runKernel(ti,n)}var ya=T({prelu_:JP});function QP(r,t=null,e=!1){let o=v(r,"x","prod");o.dtype==="bool"&&(o=Q(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return N.runKernel(ei,n,s)}var WS=T({prod_:QP});var _b=ku(lp());var fc=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let i=s||Math.random();this.random=_b.alea(i.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,i;do n=2*this.random()-1,s=2*this.random()-1,i=n*n+s*s;while(i>=1||i===0);let a=Math.sqrt(-2*Math.log(i)/i);t=this.mean+this.stdDev*n*a,e=this.mean+this.stdDev*s*a,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}};var Th=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=_b.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function iz(r,t=0,e=1,o,n){if(Ge(r),o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new fc(t,e,o,!1,n),i=dt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var kh=T({randomNormal_:iz});function az(r,t=0,e=1,o="float32",n){Ge(r);let s=dt(r,o),i=new Th(t,e,null,n);for(let a=0;a<s.values.length;a++)s.values[a]=i.nextValue();return s.toTensor()}var ko=T({randomUniform_:az});function cs(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return N.runKernel(El,{},n)}function lz(r){let e={input:v(r,"input","real")};return N.runKernel(Al,e)}var wa=T({real_:lz});function cz(r){let e={x:v(r,"x","reciprocal")};return N.runKernel(Mn,e)}var Ob=T({reciprocal_:cz});function uz(r){let e={x:v(r,"x","relu")};return N.runKernel(Bn,e)}var Pr=T({relu_:uz});function pz(r){let e={x:v(r,"x","relu6")};return N.runKernel(Vn,e)}var Eh=T({relu6_:pz});function mz(r,t){let o={x:v(r,"x","reverse")},n={dims:t};return N.runKernel(si,o,n)}var Yr=T({reverse_:mz});function fz(r){let e={x:v(r,"x","round")};return N.runKernel(Gn,e)}var cp=T({round_:fz});function hz(r){let e={x:v(r,"x","rsqrt","float32")};return N.runKernel(Wn,e)}var up=T({rsqrt_:hz});function dz(r){let e={x:v(r,"x","selu")};return N.runKernel(Un,e)}var pp=T({selu_:dz});function gz(r,t,e,o,n,s=[1,1],i="NHWC"){let a=v(r,"x","separableConv2d"),l=v(t,"depthwiseFilter","separableConv2d"),c=v(e,"pointwiseFilter","separableConv2d"),u=a,p=!1;if(a.rank===3&&(p=!0,u=F(a,[1,a.shape[0],a.shape[1],a.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");k(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),k(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),k(c.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),k(c.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),k(c.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);let m=l.shape[2],f=l.shape[3];k(c.shape[2]===m*f,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${m*f}, but got ${c.shape[2]}.`);let h=is(u,l,o,n,i,s),d=_r(h,c,1,"valid",i);return p?F(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var mp=T({separableConv2d_:gz});function xz(r){let e={x:v(r,"x","sign")};return N.runKernel(Kn,e)}var Lb=T({sign_:xz});function yz(r){let e={x:v(r,"x","sin","float32")};return N.runKernel("Sin",e)}var fp=T({sin_:yz});function bz(r){let e={x:v(r,"x","sinh")};return N.runKernel(Hn,e)}var hp=T({sinh_:bz});function wz(r,t,e){let o=v(r,"x","slice1d");return k(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),Ot(o,[t],[e])}var dp=T({slice1d_:wz});function Cz(r,t,e){let o=v(r,"x","slice2d");return k(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),Ot(o,t,e)}var Ah=T({slice2d_:Cz});function Sz(r,t,e){let o=v(r,"x","slice3d");return k(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),Ot(o,t,e)}var gp=T({slice3d_:Sz});function Iz(r,t,e){let o=v(r,"x","slice4d");return k(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),Ot(o,t,e)}var dc=T({slice4d_:Iz});function vz(r,t=-1){let e=v(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return N.runKernel(ui,o,n)}var Ca=T({softmax_:vz});function Nz(r){k(r.dtype==="complex64",()=>`The dtype for tf.spectral.fft() must be complex64 but got ${r.dtype}.`);let t={input:r};return N.runKernel("FFT",t)}var xp=T({fft_:Nz});function Tz(r){k(r.dtype==="complex64",()=>`The dtype for tf.spectral.ifft() must be complex64 but got ${r.dtype}.`);let t={input:r};return N.runKernel(wl,t)}var gc=T({ifft_:Tz});function kz(r){let t=r.shape[r.shape.length-1],e=r.size/t,o;if(t<=2){let n=F(r,[e,t]);o=gc(n)}else{let n=[e,2*(t-1)],s=F(wa(r),[e,t]),i=F(sc(r),[e,t]),a=Yr(Ot(s,[0,1],[e,t-2]),1),l=R(Yr(Ot(i,[0,1],[e,t-2]),1),bt(-1)),c=Qt([s,a],1),u=Qt([i,l],1),p=F(Kr(c,u),[n[0],n[1]]);o=gc(p)}if(o=wa(o),r.rank===3&&r.shape[0]!==0){let n=o,s=r.shape[0];o=F(o,[s,o.shape[0]/s,o.shape[1]]),n.dispose()}return o}var Pb=T({irfft_:kz});function Ez(r,t,e=0){let n={x:v(r,"x","split")},s={numOrSizeSplits:t,axis:e};return N.runKernel(ci,n,s)}var De=T({split_:Ez});function Az(r,t){k(r.dtype==="float32",()=>`The dtype for rfft() must be real value but got ${r.dtype}`);let e=r.shape[r.shape.length-1],o=r.size/e,n;if(t!=null&&t<e){let h=r.shape.map(d=>0),g=r.shape.map(d=>d);g[r.shape.length-1]=t,n=Ot(r,h,g),e=t}else if(t!=null&&t>e){let h=r.shape.map(g=>g);h[r.shape.length-1]=t-e,n=Qt([r,ee(h)],r.shape.length-1),e=t}else n=r;let s=gt(n),i=F(Kr(n,s),[o,e]),a=xp(i),l=Math.floor(e/2)+1,c=wa(a),u=sc(a),p=De(c,[l,e-l],c.shape.length-1),m=De(u,[l,e-l],u.shape.length-1),f=n.shape.slice();return f[n.shape.length-1]=l,F(Kr(p[0],m[0]),f)}var zb=T({rfft_:Az});function $z(r,t){let e=v(r,"a","squaredDifference"),o=v(t,"b","squaredDifference");[e,o]=Dt(e,o),Nt(e.shape,o.shape);let n={a:e,b:o},s={};return N.runKernel(Yn,n,s)}var iI=T({squaredDifference_:$z});function Dz(r,t){let e=v(r,"x","squeeze","string_or_numeric");return F(e,gy(e.shape,t).newShape)}var Eo=T({squeeze_:Dz});function Rz(r,t=0){let e=ch(r,"tensors","stack","string_or_numeric");k(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&k(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return N.runKernel(Js,o,n)}var ke=T({stack_:Rz});function Fz(r,t=0){let o={x:v(r,"x","step")},n={alpha:t};return N.runKernel(Jn,o,n)}var Ao=T({step_:Fz});function _z(r,t,e,o,n=0,s=0,i=0,a=0,l=0){let u={x:v(r,"x","stridedSlice","string_or_numeric")},p={begin:t,end:e,strides:o,beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};return N.runKernel(Fl,u,p)}var Mb=T({stridedSlice_:_z});function Oz(r){let e={x:v(r,"x","tan","float32")};return N.runKernel("Tan",e)}var Bb=T({tan_:Oz});function Ie(r,t){Vi(r);let e=ts(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return jo(r,null,e,t)}function yp(r,t,e){if(Vi(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=ts(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return jo(r,t,o,e)}function aI(r,t,e){if(Vi(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=ts(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return jo(r,t,o,e)}function lI(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let i=0;i<n;++i)if(e.shape[i]!==t.shape[i])throw new Error(s+` updates.shape[${i}] (${e.shape[i]}) != indices.shape[${i}] (${t.shape[i]}).`);for(let i=0;i<e.rank-n;++i)if(e.shape[i+n]!==r[i+o])throw new Error(s+` updates.shape[${i+n}] (${e.shape[i+n]}) != shape[${i+n}] (${r[i+n]})`)}function Lz(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}lI(e,t,r)}function Pz(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,i=1;for(let p=n;p<s;++p)i*=e[p];let a=n<1?1:n,l=zt(t.shape)/a,c=[...Go(e.slice(0,n)),1],u=zt(e);return{sliceRank:n,numUpdates:l,sliceSize:i,strides:c,outputSize:u}}function zz(r,t=1,e=!0){let o=v(r,"x","topk");if(o.rank===0)throw new Error("topk() expects the input to be of rank 1 or higher");let n=o.shape[o.shape.length-1];if(t<0)throw new Error(`'k' passed to topk() must be >= 0 but got ${t}`);if(t>n)throw new Error(`'k' passed to topk() must be <= the last dimension (${n}) but got ${t}`);let s={x:o},i={k:t,sorted:e},[a,l]=N.runKernel(_l,s,i);return{values:a,indices:l}}var cI=T({topk_:zz});function Mz(r,t=0,e=1,o,n){if(Ge(r),o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new fc(t,e,o,!0,n),i=dt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var bp=T({truncatedNormal_:Mz});function Bz(r,t=0){let e=v(r,"x","unique","string_or_numeric");k(e.rank>0,()=>"The input tensor must be at least 1D");let o={x:e},n={axis:t},[s,i]=N.runKernel(Ll,o,n);return{values:s,indices:i}}var uI=T({unique_:Bz});function Vz(r,t,e){let o=v(r,"x","unsortedSegmentSum"),n=v(t,"segmentIds","unsortedSegmentSum","int32");k(gn(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},i={numSegments:e};return N.runKernel(mi,s,i)}var Dh=T({unsortedSegmentSum_:Vz});function Gz(r,t=0){let e=v(r,"x","unstack","string_or_numeric");k(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return N.runKernel(pi,o,n)}var ir=T({unstack_:Gz});function Vb(r,t=!0,e,o){return N.makeVariable(r,t,e,o)}function pI(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=dt(r,"int32"),n=dt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let i=o.indexToLoc(e[s]),a=s*r.length;n.values.set(i,a)}return n.toTensor()}function Wz(r,t,e){let o=v(r,"x","transpose");if(t==null&&(t=o.shape.map((i,a)=>a).reverse()),k(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(i=>{k(i>=0&&i<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?M(()=>{let i=wa(o),a=sc(o);return i=N.runKernel(Ko,{x:i},s),a=N.runKernel(Ko,{x:a},s),e&&(a=Lt(a)),Kr(i,a)}):N.runKernel(Ko,n,s)}var At=T({transpose_:Wz});function mI(r,t){if(t==null)return r.shape.slice();if(Ts(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function Uz(r,t,e,o){let n=v(r,"x","dropout");if(k(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),k(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof _t?n.clone():n;let s=mI(n,e),i=1-t,a=it(ls(J(ko(s,0,1,"float32",o),i)),i);return R(n,a)}var fI=T({dropout_:Uz});var Ta={};Hr(Ta,{conv2d:()=>hI,depthwiseConv2d:()=>dI,matMul:()=>gI});function Hz(r,t,e,o,n,s="NHWC",i){let a=r;r.rank===3&&(a=F(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=F(t,[1,t.shape[0],t.shape[1],t.shape[2]])),k(a.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${a.shape}.`),k(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),k(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let c=s==="NHWC"?a.shape[3]:a.shape[1],u=s==="NHWC"?l.shape[3]:l.shape[1];k(c===e[2],()=>`Error in conv2dDerFilter: depth of input ${c}) must match input depth in filter (${e[2]}.`),k(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),Zt("conv2dDerFilter",n,i);let p={x:a,dy:l},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,filterShape:e};return N.runKernel(al,p,m)}var yc=T({conv2DBackpropFilter_:Hz});function Sa(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return R(r,Ao(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Ia(r,t){let e=t,o=qt(r.shape,t.shape);return o.length>0&&(e=lt(e,o)),F(e,r.shape)}function va(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Pr(r);if(t==="elu")return as(r);if(t==="relu6")return Eh(r);if(t==="prelu")return ya(r,e);if(t==="leakyrelu")return ha(r,o);if(t==="sigmoid")return so(r);throw new Error(`Unknown fused activation ${t}.`)}var Na=(r,t)=>!(r>0)||t==="linear";function Kz({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(l=l||"linear",Na(N.state.gradientDepth,l)===!1){k(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let E=_r(r,t,e,o,n,s,i);return a!=null&&(E=J(E,a)),va(E,l,c,u)}let p=v(r,"x","conv2d","float32"),m=v(t,"filter","conv2d","float32"),f=p,h=!1;p.rank===3&&(h=!0,f=F(p,[1,p.shape[0],p.shape[1],p.shape[2]])),k(f.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${f.rank}.`),k(m.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${m.rank}.`),Zt("fused conv2d",o,i);let g=n==="NHWC"?f.shape[3]:f.shape[1];k(m.shape[2]===g,()=>`Error in conv2d: depth of input (${g}) must match input depth for filter ${m.shape[2]}.`),k(Ue(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let d=la(f.shape,m.shape,e,s,o,i),x;a!=null&&(x=v(a,"bias","fused conv2d"),[x]=Dt(x,p),n==="NHWC"?Nt(d.outShape,x.shape):(k(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),k(x.shape.length===0||x.shape[0]===d.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${d.outChannels})`)));let b;if(c!=null){let E=c.shape;if(k(E.length<=1||E.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${E.length}.`),E.length===1)k(E[0]===1||E[0]===d.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${E}) is not compatible with the number of output channels (${d.outChannels}).`);else if(E.length===3)try{Nt(E,d.outShape)}catch{let $=`Error in fused conv2d: PReLU activation weights (${E}) is not compatible with the output shape of the conv2d (${d.outShape}).`;throw Error($)}b=v(c,"prelu weights","fused conv2d")}let C=(E,A)=>{k(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[$,_,L,B]=A,W=Sa(E,L,l);k(qr(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let H=Jl(_.shape,W,$,e,o),K=yc(_,W,$.shape,e,o),U=[H,K];if(B!=null){let X=Ia(B,W);U.push(X)}return U},w={x:f,filter:m,bias:x,preluActivationWeights:b},S={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?Xr((A,$,_)=>{let L=N.runKernel(Qi,w,S);return _([$,A,L]),h&&(L=F(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:C}})(f,m):Xr((A,$,_,L)=>{let B=N.runKernel(Qi,w,S);return L([$,A,B,_]),h&&(B=F(B,[B.shape[1],B.shape[2],B.shape[3]])),{value:B,gradFunc:C}})(f,m,x)}var hI=T({fusedConv2d_:Kz});function qz(r,t,e,o,n,s=[1,1],i){let a=r;r.rank===3&&(a=F(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=F(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={x:a,dy:l},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,filterShape:e};return N.runKernel(hl,c,u)}var Rh=T({depthwiseConv2dNativeBackpropFilter_:qz});function jz(r,t,e,o,n,s=[1,1],i){let a=t,l=!1;t.rank===3&&(l=!0,a=F(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={dy:a,filter:e},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,inputShape:r},p=N.runKernel(dl,c,u);return l?F(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Fh=T({depthwiseConv2dNativeBackpropInput_:jz});function Xz({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(Na(N.state.gradientDepth,l)===!1){let S=is(r,t,e,o,n,s,i);return a!=null&&(S=J(S,a)),va(S,l,c,u)}let p=v(r,"x","depthwiseConv2d","float32"),m=v(t,"filter","depthwiseConv2d","float32"),f=p,h=!1;p.rank===3&&(h=!0,f=F(p,[1,p.shape[0],p.shape[1],p.shape[2]])),k(f.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${f.rank}.`),k(m.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${m.rank}.`),k(f.shape[3]===m.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${f.shape[3]}) must match the inChannels dimension in filter ${m.shape[2]}.`),s==null&&(s=[1,1]),k(Ue(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),Zt("fused depthwiseConv2d",o,i);let g=la(f.shape,m.shape,e,s,o,i,!0),d;a!=null&&(d=v(a,"bias","fused conv2d"),[d]=Dt(d,p),Nt(g.outShape,d.shape));let x;c!=null&&(x=v(c,"prelu weights","fused depthwiseConv2d"));let b=(S,E)=>{k(qr(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[A,$,_,L]=E,B=Sa(S,_,l),W=Fh($.shape,B,A,e,o,s,i),H=Rh($,B,A.shape,e,o,s,i);if(L!=null){let K=Ia(d,B);return[W,H,K]}return[W,H]},C={x:f,filter:m,bias:d,preluActivationWeights:x},w={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?Xr((E,A,$)=>{let _=N.runKernel(ta,C,w);return $([A,E,_]),h&&(_=F(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:b}})(f,m):Xr((E,A,$,_)=>{let L=N.runKernel(ta,C,w);return _([A,E,L,$]),h&&(L=F(L,[L.shape[1],L.shape[2],L.shape[3]])),{value:L,gradFunc:b}})(f,m,d)}var dI=T({fusedDepthwiseConv2d_:Xz});function Yz({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:a=.2}){if(Na(N.state.gradientDepth,s)===!1){let B=Mt(r,t,e,o);return n!=null&&(B=J(B,n)),va(B,s,i,a)}let l=v(r,"a","fused matMul"),c=v(t,"b","fused matMul");[l,c]=Dt(l,c);let u=e?l.shape[l.rank-2]:l.shape[l.rank-1],p=o?c.shape[c.rank-1]:c.shape[c.rank-2],m=e?l.shape[l.rank-1]:l.shape[l.rank-2],f=o?c.shape[c.rank-2]:c.shape[c.rank-1],h=l.shape.slice(0,-2),g=c.shape.slice(0,-2),d=zt(h),x=zt(g);k(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${l.shape} and ${c.shape} and transposeA=${e} and transposeB=${o} must match.`);let C=Nt(l.shape.slice(0,-2),c.shape.slice(0,-2)).concat([m,f]),w=e?F(l,[d,u,m]):F(l,[d,m,u]),S=o?F(c,[x,f,p]):F(c,[x,p,f]),E;n!=null&&(E=v(n,"bias","fused matMul"),[E]=Dt(E,l),Nt(C,E.shape));let A;i!=null&&(A=v(i,"prelu weights","fused matMul"));let $=(B,W)=>{let[H,K,U,X]=W,et=Sa(F(B,U.shape),U,s),Y,rt;if(!e&&!o?(Y=Mt(et,K,!1,!0),rt=Mt(H,et,!0,!1)):!e&&o?(Y=Mt(et,K,!1,!1),rt=Mt(et,H,!0,!1)):e&&!o?(Y=Mt(K,et,!1,!0),rt=Mt(H,et,!1,!1)):(Y=Mt(K,et,!0,!0),rt=Mt(et,H,!0,!0)),n!=null){let nt=Ia(X,et);return[Y,rt,nt]}else return[Y,rt]},_={a:w,b:S,bias:E,preluActivationWeights:A},L={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:a};return n==null?Xr((W,H,K)=>{let U=N.runKernel(Ji,_,L);return K([W,H,U]),{value:F(U,C),gradFunc:$}})(w,S):Xr((W,H,K,U)=>{let X=N.runKernel(Ji,_,L);return U([W,H,X,K]),{value:F(X,C),gradFunc:$}})(w,S,E)}var gI=T({fusedMatMul_:Yz});function Zz(r,t,e,o,n="bilinear",s=0){let i=v(r,"image","cropAndResize"),a=v(t,"boxes","cropAndResize","float32"),l=v(e,"boxInd","cropAndResize","int32"),c=a.shape[0];k(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),k(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${a.shape}.`),k(l.rank===1&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${a.shape}.`),k(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),k(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),k(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:l},p={method:n,extrapolationValue:s,cropSize:o};return N.runKernel(pl,u,p)}var xI=T({cropAndResize_:Zz});function Jz(r){let t=v(r,"image","flipLeftRight","float32");k(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return N.runKernel(bl,e,{})}var yI=T({flipLeftRight_:Jz});function Qz(r){let t=v(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];k(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),k(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,Qe(t,n)}var bI=T({grayscaleToRGB_:Qz});function tM(r){let t=v(r,"image","RGBToGrayscale"),e=t.rank-1,o=t.shape[e];k(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),k(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=Q(t,"float32"),i=Ie([.2989,.587,.114]),a;switch(t.rank){case 2:a=tc("ij,j->i",s,i);break;case 3:a=tc("ijk,k->ij",s,i);break;case 4:a=tc("ijkl,l->ijk",s,i);break;case 5:a=tc("ijklm,m->ijkl",s,i);break;case 6:a=tc("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=Se(a,-1),Q(a,n)}var wI=T({rgbToGrayscale_:tM});function eM(r,t,e=0,o=.5){let n=v(r,"image","rotateWithOffset","float32");k(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:t,fillValue:e,center:o};return N.runKernel(Pl,s,i)}var CI=T({rotateWithOffset_:eM});function ao(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=r.shape[0];return e=Math.min(e,i),k(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),k(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),k(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),k(t.rank===1,()=>"scores must be a 1D tensor"),k(t.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${t.shape[0]}`),k(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function rM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=v(r,"boxes","nonMaxSuppression","float32"),i=v(t,"scores","nonMaxSuppression","float32"),a=ao(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return N.runKernel(Nl,{boxes:s,scores:i},l)}var SI=T({nonMaxSuppression_:rM});function II(r,t,e){let o=oM(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function oM(r,t,e){return sM(r,t,e||nM)}function nM(r,t){return r>t?1:r<t?-1:0}function sM(r,t,e){let o=0,n=r.length,s=0,i=!1;for(;o<n;){s=o+(n-o>>>1);let a=e(t,r[s]);a>0?o=s+1:(n=s,i=!a)}return i?o:-o-1}function _h(r,t,e,o,n){return Gb(r,t,e,o,n,0)}function Oh(r,t,e,o,n,s){return Gb(r,t,e,o,n,0,!1,s,!0)}function Lh(r,t,e,o,n,s){return Gb(r,t,e,o,n,s,!0)}function Gb(r,t,e,o,n,s,i=!1,a=!1,l=!1){let c=[];for(let d=0;d<t.length;d++)t[d]>n&&c.push({score:t[d],boxIndex:d,suppressBeginIndex:0});c.sort(vI);let u=s>0?-.5/s:0,p=[],m=[];for(;p.length<e&&c.length>0;){let d=c.pop(),{score:x,boxIndex:b,suppressBeginIndex:C}=d;if(x<n)break;let w=!1;for(let S=p.length-1;S>=C;--S){let E=iM(r,b,p[S]);if(E>=o){w=!0;break}if(d.score=d.score*aM(o,u,E),d.score<=n)break}d.suppressBeginIndex=p.length,w||(d.score===x?(p.push(b),m.push(d.score)):d.score>n&&II(c,d,vI))}let f=p.length,h=e-f;a&&h>0&&(p.push(...new Array(h).fill(0)),m.push(...new Array(h).fill(0)));let g={selectedIndices:p};return i&&(g.selectedScores=m),l&&(g.validOutputs=f),g}function iM(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),i=Math.min(o[1],o[3]),a=Math.max(o[0],o[2]),l=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),m=Math.max(n[1],n[3]),f=(a-s)*(l-i),h=(p-c)*(m-u);if(f<=0||h<=0)return 0;let g=Math.max(s,c),d=Math.max(i,u),x=Math.min(a,p),b=Math.min(l,m),C=Math.max(x-g,0)*Math.max(b-d,0);return C/(f+h-C)}function aM(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function vI(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function lM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=v(r,"boxes","nonMaxSuppressionAsync"),i=v(t,"scores","nonMaxSuppressionAsync"),a=ao(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:p}=_h(c,u,e,o,n);return s!==r&&s.dispose(),i!==t&&i.dispose(),Ie(p,"int32")}var NI=lM;function cM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=v(r,"boxes","nonMaxSuppression"),a=v(t,"scores","nonMaxSuppression"),l=ao(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c={boxes:i,scores:a},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=N.runKernel(kl,c,u);return{selectedIndices:p[0],selectedScores:p[1]}}var TI=T({nonMaxSuppressionWithScore_:cM});async function uM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=v(r,"boxes","nonMaxSuppressionAsync"),a=v(t,"scores","nonMaxSuppressionAsync"),l=ao(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c=await Promise.all([i.data(),a.data()]),u=c[0],p=c[1],{selectedIndices:m,selectedScores:f}=Lh(u,p,e,o,n,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ie(m,"int32"),selectedScores:Ie(f)}}var kI=uM;function pM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=v(r,"boxes","nonMaxSuppression"),a=v(t,"scores","nonMaxSuppression"),l=ao(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,m={boxes:i,scores:a},f={maxOutputSize:c,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},h=N.runKernel(Tl,m,f);return{selectedIndices:h[0],validOutputs:h[1]}}var EI=T({nonMaxSuppressionPadded_:pM});async function mM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=v(r,"boxes","nonMaxSuppressionAsync"),a=v(t,"scores","nonMaxSuppressionAsync"),l=ao(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,[m,f]=await Promise.all([i.data(),a.data()]),{selectedIndices:h,validOutputs:g}=Oh(m,f,c,u,p,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ie(h,"int32"),validOutputs:bt(g,"int32")}}var AI=mM;function fM(r,t,e=!1,o=!1){let n=v(r,"images","resizeBilinear");k(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),k(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),k(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=F(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(ni,a,l);return i?F(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Ph=T({resizeBilinear_:fM});function hM(r,t,e=!1,o=!1){let n=v(r,"images","resizeNearestNeighbor");k(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),k(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),k(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),k(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=F(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(oi,a,l);return i?F(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var zh=T({resizeNearestNeighbor_:hM});function dM(r,t="binary",e=!1,o=.5){let n=v(r,"image","threshold"),s=.2989,i=.587,a=.114,l=n.shape[0]*n.shape[1],c=R(Ie([o]),255),u,p,m,f;if(k(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),k(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),k(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),k(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,m]=De(n,[1,1,1],-1);let d=R(u,s),x=R(p,i),b=R(m,a);f=J(J(d,x),b)}else f=r;if(t==="otsu"){let d=AS(Q(cp(f),"int32"),Rr([]),256);c=gM(d,l)}let h=e?io(f,c):de(f,c);return Q(R(h,255),"int32")}function gM(r,t){let e=Ie([-1]),o=Ie([0]),n=Ie([0]),s,i,a,l,c,u;for(let p=0;p<r.size-1;p++){s=Ot(r,0,p+1),i=Ot(r,p+1),c=it(lt(s),t),u=it(lt(i),t);let m=lt(R(s,cs(0,s.size)));a=it(m,lt(s));let f=ss(i.shape,s.size),h=J(cs(0,i.size),f),g=R(i,h);l=it(lt(g),lt(i));let d=ut(a,l),x=ut(a,l),b=R(c,u);n=R(R(b,d),x);let C=de(n,o);o=te(C,n,o),e=te(C,Ie([p]),e)}return e}var $I=T({threshold_:dM});function xM(r,t,e="nearest",o="constant",n=0,s){let i=v(r,"image","transform","float32"),a=v(t,"transforms","transform","float32");k(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),k(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),k(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:a},c={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return N.runKernel(Ol,l,c)}var DI=T({transform_:xM});function yM(r,t,e){let o=v(r,"a","bandPart");k(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,i]=o.shape.slice(-2),a,l;typeof t=="number"?(k(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),k(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),a=v(t<0?s:t,"numLower","bandPart")):(k(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),a=te(da(t,0),s,en(t,s))),typeof e=="number"?(k(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),k(e<=i,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${i}).`),l=v(e<0?i:e,"numUpper","bandPart")):(k(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=te(da(e,0),i,en(e,i)));let c=F(cs(0,s,1,"int32"),[-1,1]),u=cs(0,i,1,"int32"),p=ut(c,u),m=sr(io(p,a),Sr(p,Lt(l))),f=ee([s,i],o.dtype);return F(ke(ir(F(o,[-1,s,i])).map(h=>te(m,h,f))),n)}var RI=T({bandPart_:yM});function bM(r){let t;if(Array.isArray(r)){t=!1,k(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)k(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=De(r,r.shape[0],0).map(n=>Eo(n,[0]));k(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(N.tidy(()=>{let s=o[n];if(n>0)for(let i=0;i<n;++i){let a=R(lt(R(e[i],s)),e[i]);s=ut(s,a)}return it(s,Si(s,"euclidean"))}));return t?ke(e,0):e}var FI=T({gramSchmidt_:bM});function wM(r,t=!1){if(k(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return _I(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((l,c)=>l*c),o=ir(F(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(l=>{let[c,u]=_I(l,t);n.push(c),s.push(u)});let i=F(ke(n,0),r.shape),a=F(ke(s,0),r.shape);return[i,a]}}function _I(r,t=!1){return N.tidy(()=>{k(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=nc(e),s=Fr(r),i=yp([[1]],[1,1]),a=Fr(i),l=e>=o?o:e;for(let c=0;c<l;++c){let u=s,p=a,m=n;[a,s,n]=N.tidy(()=>{let f=Ot(s,[c,c],[e-c,1]),h=Si(f),g=Ot(s,[c,c],[1,1]),d=te(de(g,0),yp([[-1]]),yp([[1]])),x=ut(g,R(d,h)),b=it(f,x);b.shape[0]===1?a=Fr(i):a=Qt([i,Ot(b,[1,0],[b.shape[0]-1,b.shape[1]])],0);let C=Lt(it(Mt(d,x),h)),w=Ot(s,[c,0],[e-c,o]),S=R(C,a),E=At(a);if(c===0)s=ut(w,Mt(S,Mt(E,w)));else{let _=ut(w,Mt(S,Mt(E,w)));s=Qt([Ot(s,[0,0],[c,o]),_],0)}let A=At(S),$=Ot(n,[0,c],[e,n.shape[1]-c]);if(c===0)n=ut($,Mt(Mt($,a),A));else{let _=ut($,Mt(Mt($,a),A));n=Qt([Ot(n,[0,0],[e,c]),_],1)}return[a,s,n]}),wt([u,p,m])}return!t&&e>o&&(n=Ot(n,[0,0],[e,o]),s=Ot(s,[0,0],[o,o])),[n,s]})}var OI=T({qr_:wM});var zr={flipLeftRight:yI,grayscaleToRGB:bI,resizeNearestNeighbor:zh,resizeBilinear:Ph,rgbToGrayscale:wI,rotateWithOffset:CI,cropAndResize:xI,nonMaxSuppression:SI,nonMaxSuppressionAsync:NI,nonMaxSuppressionWithScore:TI,nonMaxSuppressionWithScoreAsync:kI,nonMaxSuppressionPadded:EI,nonMaxSuppressionPaddedAsync:AI,threshold:$I,transform:DI},LI={bandPart:RI,gramSchmidt:FI,qr:OI};var j={};Hr(j,{Serializable:()=>wp,SerializationMap:()=>Mh,getRegisteredName:()=>SM,registerClass:()=>Ub});var CM=new Map,Wb=new Map,wp=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},Mh=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function Ub(r,t,e){k(r.className!=null,()=>"Class being registered does not have the static className property defined."),k(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),k(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let o=e,n=t+">"+o;return Mh.register(r),CM.set(n,r),Wb.set(r,n),r}function SM(r){return Wb.has(r)?Wb.get(r):r.className}var tr=class extends wp{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let i=o.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return wt(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Nb(t,e)}dispose(){this.iterations_!=null&&wt(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:bt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(tr,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var bc=class extends tr{static get className(){return"Adadelta"}constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:M(()=>gt(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:M(()=>gt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedGrads[n].variable,c=this.accumulatedUpdates[n].variable;M(()=>{let u=J(R(l,this.rho),R($t(a),1-this.rho)),p=R(it(jt(J(c,this.epsilon)),jt(J(l,this.epsilon))),a),m=J(R(c,this.rho),R($t(p),1-this.rho));l.assign(u),c.assign(m);let f=J(R(p,-this.learningRate),s);s.assign(f)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(wt(this.accumulatedGrads.map(t=>t.variable)),wt(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var wc=class extends tr{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:M(()=>ss(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let a=this.accumulatedGrads[n].variable;M(()=>{let l=J(a,$t(i));a.assign(l);let c=J(R(it(i,jt(J(l,N.backend.epsilon()))),-this.learningRate),s);s.assign(c)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&wt(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var Cc=class extends tr{static get className(){return"Adam"}constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],M(()=>{this.accBeta1=bt(e).variable(),this.accBeta2=bt(o).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);M(()=>{let o=ut(1,this.accBeta1),n=ut(1,this.accBeta2);e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:M(()=>gt(a).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:M(()=>gt(a).variable(l))});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,m=J(R(u,this.beta1),R(c,1-this.beta1)),f=J(R(p,this.beta2),R($t(c),1-this.beta2)),h=it(m,o),g=it(f,n);u.assign(m),p.assign(f);let d=J(R(it(h,J(jt(g),this.epsilon)),-this.learningRate),a);a.assign(d)}),this.accBeta1.assign(R(this.accBeta1,this.beta1)),this.accBeta2.assign(R(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&wt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&wt(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),M(()=>{this.accBeta1.assign(Cr(this.beta1,this.iterations_+1)),this.accBeta2.assign(Cr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var Sc=class extends tr{static get className(){return"Adamax"}constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],M(()=>{this.iteration=bt(0).variable(),this.accBeta1=bt(e).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);M(()=>{let o=ut(1,this.accBeta1),n=it(-this.learningRate,J(R(this.iteration,this.decay),1));e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:gt(a).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:gt(a).variable(l)});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,m=J(R(u,this.beta1),R(c,1-this.beta1)),f=R(p,this.beta2),h=Te(c),g=Lr(f,h);u.assign(m),p.assign(g);let d=J(R(it(n,o),it(m,J(g,this.epsilon))),a);a.assign(d)}),this.iteration.assign(J(this.iteration,1)),this.accBeta1.assign(R(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&wt(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&wt(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var vi=class extends tr{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let i=N.registeredVariables[o];M(()=>{let a=J(R(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=Fe(bt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var Ic=class extends vi{static get className(){return"Momentum"}constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=bt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:M(()=>gt(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(t)?t[n].tensor:t[o];a!=null&&M(()=>{let l,c=J(R(this.m,i),a);this.useNesterov?l=J(R(this.c,J(a,R(c,this.m))),s):l=J(R(this.c,c),s),i.assign(c),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&wt(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var vc=class extends tr{static get className(){return"RMSProp"}constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=N.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:M(()=>gt(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:M(()=>gt(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:M(()=>gt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedMeanSquares[n].variable,c=this.accumulatedMoments[n].variable;M(()=>{let u=J(R(l,this.decay),R($t(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,m=J(R(p,this.decay),R(a,1-this.decay)),f=it(R(a,this.learningRate),jt(ut(u,J($t(m),this.epsilon)))),h=J(R(c,this.momentum),f);l.assign(u),p.assign(m),c.assign(h);let g=ut(s,h);s.assign(g)}else{let p=J(R(l,this.decay),R($t(a),1-this.decay)),m=J(R(c,this.momentum),it(R(a,this.learningRate),jt(J(p,this.epsilon))));l.assign(p),c.assign(m);let f=ut(s,m);s.assign(f)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&wt(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&wt(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&wt(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var IM=[bc,wc,Cc,Sc,Ic,vc,vi];function PI(){for(let r of IM)Ub(r)}var lo={};Hr(lo,{CompositeArrayBuffer:()=>Je,browserFiles:()=>MI,browserHTTPRequest:()=>WI,concatenateArrayBuffers:()=>sS,copyModel:()=>bS,decodeWeights:()=>fh,decodeWeightsStream:()=>Vy,encodeWeights:()=>eS,fromMemory:()=>UI,fromMemorySync:()=>Yb,getLoadHandlers:()=>cS,getModelArtifactsForJSON:()=>Hl,getModelArtifactsForJSONSync:()=>Uy,getModelArtifactsInfoForJSON:()=>Xo,getSaveHandlers:()=>lS,getWeightSpecs:()=>Uu,http:()=>Vh,isHTTPScheme:()=>Bh,listModels:()=>xS,loadWeights:()=>VI,moveModel:()=>wS,registerLoadRouter:()=>aS,registerSaveRouter:()=>iS,removeModel:()=>yS,weightsLoaderFactory:()=>jb,withSaveHandler:()=>HI,withSaveHandlerSync:()=>KI});var vM="model",NM=".json",TM=".weights.bin";function zI(r){return new Promise(t=>setTimeout(t)).then(r)}var Nc=class r{constructor(t){if(!z().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=vM),this.modelJsonFileName=t+NM,this.weightDataFileName=t+TM}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Je.join(t.weightData),o=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=hh(t,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await zI(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=o,await zI(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Xo(t)}}}};Nc.URL_SCHEME="downloads://";var Hb=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),i=s.modelTopology;if(i==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:i});return}let l=Hl(s,c=>this.loadWeights(c));t(l)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let i of t)e.push(...i.weights),o.push(...i.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(i=>this.loadWeightsFile(i,n[i]));return Promise.all(s).then(i=>[e,i])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=i=>{let a=i.target.result;o(a)},s.onerror=i=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Wy(s.name)),n={};for(let s of t)s.paths.forEach(i=>{let a=Wy(i);if(e.indexOf(a)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${a}'`);if(e.push(a),o.indexOf(a)===-1)throw new Error(`Weight file with basename '${a}' is not provided.`);n[i]=this.weightsFiles[o.indexOf(a)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},kM=r=>z().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Nc.URL_SCHEME)?EM(r.slice(Nc.URL_SCHEME.length)):null;_e.registerSaveRouter(kM);function EM(r="model"){return new Nc(r)}function MI(r){return new Hb(r)}function Kb(r,t,e,o){i(r),e=e??0,o=o??1,a(e,o);let n=0,s=l=>(l.then(c=>{let u=e+ ++n/r.length*(o-e);return t(u),c}),l);function i(l){k(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function a(l,c){k(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),k(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),k(c>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${c}`)}return Promise.all(r.map(s))}async function qb(r,t){t==null&&(t={});let e=t.fetchFunc==null?z().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),a=(t.onProgress==null?await Promise.all(o):await Kb(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(a):await Kb(a,t.onProgress,.5,1)}function BI(r,t){var e;let o=t.fetchFunc==null?z().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async i=>{for(var a;n<r.length;){s||(s=(await o(r[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:c}=await s.read();if(l){n++,s=void 0,(a=t.onProgress)===null||a===void 0||a.call(t,n/r.length);continue}i.enqueue(c);return}i.close()}})}async function VI(r,t="",e,o){return jb(i=>qb(i,{requestInit:o}))(r,t,e)}function jb(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},i=o!=null?o.map(()=>!1):[],a=[];if(t.forEach((f,h)=>{let g=0;f.weights.forEach(d=>{let x="quantization"in d?d.quantization.dtype:d.dtype,b=es[x]*zt(d.shape),C=()=>{n[h]=!0,s[h]==null&&(s[h]=[]),s[h].push({manifestEntry:d,groupOffset:g,sizeBytes:b})};o!=null?o.forEach((w,S)=>{w===d.name&&(C(),i[S]=!0)}):C(),a.push(d.name),g+=b})}),!i.every(f=>f)){let f=o.filter((h,g)=>!i[g]);throw new Error(`Could not find weights in manifest with names: ${f.join(", ")}. 
Manifest JSON has weights with names: ${a.join(", ")}.`)}let l=n.reduce((f,h,g)=>(h&&f.push(g),f),[]),c=[];l.forEach(f=>{t[f].paths.forEach(h=>{let g=e+(e.endsWith("/")?"":"/")+h;c.push(g)})});let u=await r(c),p={},m=0;return l.forEach(f=>{let h=t[f].paths.length,g=new Je(u.slice(m,m+h));s[f].forEach(x=>{let b=g.slice(x.groupOffset,x.groupOffset+x.sizeBytes),C=fh(b,[x.manifestEntry]);for(let w in C)p[w]=C[w]}),m+=h}),p}}var AM="application/octet-stream",$M="application/json",Cp=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(k(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=z().platform.fetch,k(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&k(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=hh(t,o);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:$M}),"model.json"),t.weightData!=null){let i=Je.join(t.weightData);e.body.append("model.weights.bin",new Blob([i],{type:AM}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Xo(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return Hl(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),o=Uu(t.weightsManifest),n=()=>BI(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=DM(e),s=this.weightPathPrefix||o,i=[],a=[];for(let l of t)for(let c of l.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(c)):i.push(s+c+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(t){let e=await this.getWeightUrls(t),o=Uu(t),n=await qb(e,this.loadOptions);return[o,n]}};Cp.URL_SCHEME_REGEX=/^https?:\/\//;function DM(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function Bh(r){return r.match(Cp.URL_SCHEME_REGEX)!=null}var GI=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>Bh(o)):e=Bh(r),e)return Vh(r,t)}return null};_e.registerSaveRouter(GI);_e.registerLoadRouter(GI);function Vh(r,t){return new Cp(r,t)}function WI(r,t){return Vh(r,t)}var Sp=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Gh=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Xb=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function UI(r,t,e,o){let n=arguments;return new Xb(Yb(...n))}function Yb(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Sp(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Sp({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Sp({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function HI(r){return new Gh(r)}function KI(r){return new Gh(r)}var Ip={};Hr(Ip,{draw:()=>MM,fromPixels:()=>BM,fromPixelsAsync:()=>LM,toPixels:()=>zM});var ka,qI=!1;function jI(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,i=!1,a=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)i=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)a=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(zl(Lu,N.backendName)!=null){let h={pixels:r},g={numChannels:t};return N.runKernel(Lu,h,g)}let[c,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(i)p=r.getContext("2d").getImageData(0,0,c,u).data;else if(o||e)p=r.data;else if(s||n||a){if(ka==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")ka=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ka=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ka.canvas.width=c,ka.canvas.height=u,ka.drawImage(r,0,0,c,u),p=ka.getImageData(0,0,c,u).data}let m;if(t===4)m=new Int32Array(p);else{let h=c*u;m=new Int32Array(h*t);for(let g=0;g<h;g++)for(let d=0;d<t;++d)m[g*t+d]=p[g*4+d]}return aI(m,[u,c,t],"int32")}function RM(r){return r!=null&&r.data instanceof Uint8Array}function FM(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function _M(r){return r!=null&&r.width!==0&&r.height!==0}function OM(r){return FM()&&!(r instanceof ImageBitmap)&&_M(r)&&!RM(r)}async function LM(r,t=3){let e=null;if(z().getBool("WRAP_TO_IMAGEBITMAP")&&OM(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return jI(e,t)}function XI(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function PM(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function zM(r,t){let e=v(r,"img","toPixels");if(!(r instanceof _t)){let c=e;e=Q(c,"int32"),c.dispose()}XI(e);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],i=await e.data(),a=e.dtype==="float32"?255:1,l=new Uint8ClampedArray(n*o*4);for(let c=0;c<o*n;++c){let u=[0,0,0,255];for(let m=0;m<s;m++){let f=i[c*s+m];if(e.dtype==="float32"){if(f<0||f>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${f}.`)}else if(e.dtype==="int32"&&(f<0||f>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${f}.`);s===1?(u[0]=f*a,u[1]=f*a,u[2]=f*a):u[m]=f*a}let p=c*4;l[p+0]=Math.round(u[0]),l[p+1]=Math.round(u[1]),l[p+2]=Math.round(u[2]),l[p+3]=Math.round(u[3])}if(t!=null){qI||zl(_u,N.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),qI=!0),t.width=n,t.height=o;let c=t.getContext("2d"),u=new ImageData(l,n,o);c.putImageData(u,0,0)}return e!==r&&e.dispose(),l}function MM(r,t,e){let o=v(r,"img","draw");if(!(r instanceof _t)){let i=o;o=Q(i,"int32"),i.dispose()}XI(o),PM(e?.imageOptions);let n={image:o},s={canvas:t,options:e};N.runKernel(_u,n,s)}var BM=T({fromPixels_:jI});function VM(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(zt(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=r.shape,l=n.slice();l.pop();let c=1;for(let p=s;p<e;++p)c*=a[p],l.push(a[p]);let u=[...Go(r.shape).map(p=>p/c),1].slice(0,s);return[l,i,c,u]}var Pe={};Hr(Pe,{assertParamsValid:()=>WM,computeFlatOffset:()=>jM,computeOutShape:()=>HM,getNormalizedAxes:()=>KM,isSliceContinous:()=>qM,maskToAxes:()=>UM,parseSliceParams:()=>Jb,sliceInfo:()=>XM,startForAxis:()=>ov,startIndicesWithElidedDims:()=>tv,stopForAxis:()=>nv,stopIndicesWithElidedDims:()=>ev,stridesForAxis:()=>rv,stridesWithElidedDims:()=>ZI});var Zb=-2,GM=-1;function WM(r,t,e){let o=r.shape.length;k(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),k(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)k(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function UM(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function HM(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function ZI(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function JI(r,t,e){return e<=r?e:e-(t-1)}function QI(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function KM(r,t,e,o,n,s,i,a,l){let c=r.length,u=new Array(c),p=new Array(c),m=new Array(c);if(t.length&&e>0){let f=t[0],h=e+1;u=tv(i,f,h,o,r),p=ev(a,f,h,n,r),m=ZI(s,f,h,r)}else for(let f=0;f<c;f++)u[f]=ov(i,o,s,r,f,l),p[f]=nv(a,n,s,r,f,l),m[f]=rv(s,f,l);return{begin:u,end:p,strides:m}}function tv(r,t,e,o,n){let s=[...n],i=QI(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let l=JI(t,e,a),c=o[l];r&1<<l&&(c=0),s[a]=c}return s}function ev(r,t,e,o,n){let s=[...n],i=QI(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let l=JI(t,e,a),c=o[l];r&1<<l&&(c=Number.MAX_SAFE_INTEGER),s[a]=c}for(let a=0;a<s.length;a++){let l=n[a];s[a]<0&&(s[a]+=l),s[a]=Ya(0,s[a],n[a])}return s}function rv(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function ov(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),i=Ya(0,i,l-1),i}function nv(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),a>0?i=Ya(0,i,l):i=Ya(-1,i,l-1),i}function qM(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function jM(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function Jb(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(i=>{k(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((i,a)=>i>=0?i:(k(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),r.shape[a]-o[a])),[o,s]}function XM(r,t,e,o,n,s,i,a,l){let c;if(o==null?(c=new Array(t.length),c.fill(1)):c=o,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:c.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};for(let C=0;C<p.dims;C++)u&&(1<<C&a)!==0&&p.numAddAxisAfterEllipsis++,1<<C&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let m={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};YM(p,m);let f=!0,h=!0,g=!0,d=[],x=[];for(let C=0;C<r.length;++C){if(m.strides[C]===0)throw Error(`strides[${C}] must be non-zero`);let w=!!(m.shrinkAxisMask&1<<C),S=r[C];if(S===-1){d.push(w?1:-1);continue}let E=[m.beginMask&1<<C,m.endMask&1<<C],A=[m.strides[C]>0?0:-1,m.strides[C]>0?S:S-1];if(w&&m.strides[C]<=0)throw Error("only stride 1 allowed on non-range indexing.");g=g&&m.strides[C]===1;let $=!!(m.beginMask&1<<C&&m.endMask&1<<C);if(m.beginValid&&m.endValid){if(w){let W=m.begin[C]<0?S+m.begin[C]:m.begin[C];if(m.begin[C]=W,m.end[C]=m.begin[C]+1,W<0||W>=S)throw Error(`slice index ${m.begin[C]} of dimension ${C} out of bounds.`)}else m.begin[C]=YI(m.begin[C],0,m.strides[C],S,E,A),m.end[C]=YI(m.end[C],1,m.strides[C],S,E,A);let B=m.strides[C]===1&&m.begin[C]===0&&m.end[C]===S;f=f&&B,h=h&&(C===0&&m.strides[C]===1||B)}else f=f&&m.strides[C]===1&&$,h=h&&(C===0&&m.strides[C]===1||$);let _,L=!1;if(m.beginValid&&m.endValid?(_=m.end[C]-m.begin[C],L=!0):w?(_=1,L=!0):$&&S>=0&&(m.strides[C]<0?_=-S:_=S,L=!0),L){let B;_===0||_<0!=m.strides[C]<0?B=0:B=Math.trunc(_/m.strides[C])+(_%m.strides[C]!==0?1:0),d.push(B)}else d.push(-1)}for(let C=0;C<m.finalShapeGatherIndices.length;++C){let w=m.finalShapeGatherIndices[C];w>=0?x.push(d[w]):w===Zb&&x.push(1)}return{finalShapeSparse:x.filter((C,w)=>m.finalShapeGatherIndices[w]!==Zb),finalShape:x,isIdentity:f,sliceDim0:h,isSimpleSlice:g,begin:m.begin,end:m.end,strides:m.strides}}function YM(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Zb),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push(GM),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function YI(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let i=r<0?o+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var Wh=class{static sgd(t){return new vi(t)}static momentum(t,e,o=!1){return new Ic(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new vc(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new Cc(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new bc(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new Sc(t,e,o,n,s)}static adagrad(t,e=.1){return new wc(t,e)}};var Ea=Wh;var ZM=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function vp(){return new Promise(r=>ZM(()=>r()))}var I={};Hr(I,{ERF_A1:()=>m3,ERF_A2:()=>f3,ERF_A3:()=>h3,ERF_A4:()=>d3,ERF_A5:()=>g3,ERF_P:()=>p3,PARALLELIZE_THRESHOLD:()=>Uh,RowPartitionType:()=>rn,SELU_SCALE:()=>tw,SELU_SCALEALPHA:()=>Qb,applyActivation:()=>va,assertAndGetBroadcastShape:()=>Nt,assertAxesAreInnerMostDims:()=>ZL,assertParamsConsistent:()=>JM,assignToTypedArray:()=>S3,axesAreInnerMostDims:()=>xb,calculateShapes:()=>Pz,checkEinsumDimSizes:()=>E3,checkPadOnDimRoundingMode:()=>Zt,combineLocations:()=>OS,combineRaggedTensorToTensorShapes:()=>t3,complexWithEvenIndex:()=>b3,complexWithOddIndex:()=>w3,computeConv2DInfo:()=>la,computeConv3DInfo:()=>TS,computeDefaultPad:()=>sb,computeDilation2DInfo:()=>eL,computeOptimalWindowSize:()=>n3,computeOutAndReduceShapes:()=>yb,computeOutShape:()=>QM,computePool2DInfo:()=>nb,computePool3DInfo:()=>rL,convertConv2DDataFormat:()=>kS,decodeEinsumEquation:()=>T3,eitherStridesOrDilationsAreOne:()=>Ue,expandShapeToKeepDim:()=>Qo,exponent:()=>v3,exponents:()=>I3,fromStringArrayToUint8:()=>X3,fromUint8ToStringArray:()=>j3,getAxesPermutation:()=>bb,getBroadcastDims:()=>RS,getComplexWithIndex:()=>C3,getEinsumComputePath:()=>A3,getEinsumPermutation:()=>k3,getFusedBiasGradient:()=>Ia,getFusedDyActivation:()=>Sa,getImageCenter:()=>s3,getInnerMostAxes:()=>JL,getPermuted:()=>a3,getRaggedRank:()=>r3,getReductionAxes:()=>qt,getReshaped:()=>i3,getReshapedPermuted:()=>l3,getRowPartitionTypesHelper:()=>e3,getSliceBeginCoords:()=>c3,getSliceSize:()=>u3,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>F3,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>_3,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>O3,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>z3,getSparseReshapeInputOutputMismatchErrorMessage:()=>B3,getSparseReshapeInputOutputMultipleErrorMessage:()=>M3,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>L3,getSparseReshapeNegativeOutputDimErrorMessage:()=>P3,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>U3,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>V3,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>G3,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>W3,getUndoAxesPermutation:()=>Qu,isIdentityPermutation:()=>$3,log:()=>q_,mergeRealAndImagArrays:()=>x3,prepareAndValidate:()=>VM,prepareSplitSize:()=>R3,segment_util:()=>rw,shouldFuse:()=>Na,slice_util:()=>Pe,splitRealAndImagArrays:()=>y3,stridesOrDilationsArePositive:()=>Jo,tupleValuesAreOne:()=>qr,upcastType:()=>Ne,validateDefaultValueShape:()=>o3,validateInput:()=>Lz,validateUpdateShape:()=>lI,warn:()=>qo});function JM(r,t){let e=r[0].length;r.forEach((n,s)=>{k(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),k(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let i=0;i<e;i++)k(i===t||n[i]===o[i],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function QM(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var rn;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(rn||(rn={}));function t3(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],i=o[o.length-e.length+n],a=o[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${a}`)}else o[i]=s}return o}function e3(r){let t={FIRST_DIM_SIZE:rn.FIRST_DIM_SIZE,VALUE_ROWIDS:rn.VALUE_ROWIDS,ROW_LENGTHS:rn.ROW_LENGTHS,ROW_SPLITS:rn.ROW_SPLITS,ROW_LIMITS:rn.ROW_LIMITS,ROW_STARTS:rn.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function r3(r){return r.length===0?0:r[0]===rn.FIRST_DIM_SIZE?r.length-1:r.length}function o3(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],i=t[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${i}`)}}var Uh=30;function n3(r){return r<=Uh?r:tl(r,Math.floor(Math.sqrt(r)))}function s3(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function i3(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let i=0;i<s;++i)n=n.concat([r[i+1]/t[i],t[i]]);n=n.concat(r.slice(s+1))}return n}function a3(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let i=1;i<r;++i)i>=t*2+1||i%2===1?s.push(i):n.push(i);o.push(...n),o.push(0),o.push(...s)}return o}function l3(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function c3(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function u3(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var Qb=1.7580993408473768,tw=1.0507009873554805;var p3=.3275911,m3=.254829592,f3=-.284496736,h3=1.421413741,d3=-1.453152027,g3=1.061405429;function x3(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function y3(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function b3(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function w3(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function C3(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function S3(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function I3(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function v3(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var ew="->",N3=/->/g,sv=",",iv="...";function T3(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(N3,"").length)/ew.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${ew}").`);let[o,n]=r.split(ew);k(o.indexOf(iv)===-1,()=>`The ellipsis notation ("${iv}") is not supported yet.`);let s=o.split(sv),i=s.length;if(t!==i)throw new Error(`Expected ${i} input tensors, received ${t}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let m=0;m<n.length;++m){let f=n[m];if(!s.some(h=>h.indexOf(f)!==-1))throw new Error(`Output subscripts contain the label ${f} not present in the input subscripts.`);a.indexOf(f)===-1&&a.push(f)}for(let m=0;m<o.length;++m){let f=o[m];a.indexOf(f)===-1&&f!==sv&&a.push(f)}let l=new Array(s.length);for(let m=0;m<i;++m){if(new Set(s[m].split("")).size!==s[m].length)throw new Error(`Found duplicate axes in input component ${s[m]}. Support for duplicate axes in input is not implemented yet.`);l[m]=[];for(let f=0;f<s[m].length;++f)l[m].push(a.indexOf(s[m][f]))}let c=a.length,u=n.length,p=[];for(let m=u;m<c;++m)p.push(m);return{allDims:a,summedDims:p,idDims:l}}function k3(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function E3(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let i=0;i<t[n].length;++i)o[t[n][i]]===void 0?o[t[n][i]]=s[i]:k(o[t[n][i]]===s[i],()=>`Expected dimension ${o[t[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function A3(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let i=0;i<n;++i)o.push([]);let s=[];for(let i=0;i<e.length;++i){let a=e[i],l=D3(t,a);for(let c of l)s.indexOf(c)===-1&&(o[i].push(c),s.push(c))}return{path:e,steps:o}}function $3(r){return r.every((t,e)=>t===e)}function D3(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function R3(r,t,e=0){let o=[];if(typeof t=="number")k(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((i,a)=>(a===-1&&(i+=1),i),0);k(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let i=t.reduce((a,l)=>l>0?a+l:a);t[s]=r.shape[e]-i}k(r.shape[e]===t.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function F3(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function _3(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function O3(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function L3(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function P3(r,t){return`size ${r} must be non-negative, not ${t}`}function z3(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function M3(r,t){let e=zt(r),o=zt(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function B3(r,t){let e=zt(r),o=zt(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function V3(){return"segment ids must be >= 0"}function G3(){return"segment ids are not increasing"}function W3(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function U3(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var rw={};Hr(rw,{collectGatherOpShapeInfo:()=>q3,computeOutShape:()=>K3,segOpComputeOptimalWindowSize:()=>H3});function H3(r,t){let e=!1,o;for(r<=Uh?(o=r,e=!0):o=tl(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=tl(r,o+1);return o}function K3(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function q3(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let i=r.shape[e],a=[],l=1,c=1,u=1;for(let p=0;p<o;++p)a.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<e;p++)a.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<n;p++)a.push(t.shape[p]);for(let p=e+1;p<s;p++)a.push(r.shape[p]),u*=r.shape[p];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:i,outputShape:a}}function j3(r){try{return r.map(t=>Wl(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function X3(r){return r.map(t=>Gl(t))}var er={};Hr(er,{nonMaxSuppressionV3Impl:()=>_h,nonMaxSuppressionV4Impl:()=>Oh,nonMaxSuppressionV5Impl:()=>Lh,whereImpl:()=>pI});PI();var Hh={kernelName:"Abs",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,Ao(Q(e,"float32"),-1))}}};var av={kernelName:xn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=$t(Q(e,"float32")),n=jt(ut(bt(1),o));return Lt(it(r,n))}}}};var lv={kernelName:yn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=jt(ut($t(Q(e,"float32")),1));return it(r,o)}}}};var cv={kernelName:"Add",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=r,l=qt(e.shape,n);return l.length>0&&(a=lt(a,l)),F(a,e.shape)},b:()=>{let a=r,l=qt(o.shape,n);return l.length>0&&(a=lt(a,l)),F(a,o.shape)}}}};var uv={kernelName:rl,saveAllInputs:!0,gradFunc:(r,t)=>{let e={};return t.forEach((o,n)=>{e[n]=()=>r.clone()}),e}};var pv={kernelName:Es,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>gt(e)}}};var mv={kernelName:As,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>gt(e)}}};var fv={kernelName:bn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,jt(ut(bt(1),$t(Q(e,"float32")))))}}};var hv={kernelName:wn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=jt(J(bt(1),$t(Q(e,"float32"))));return it(r,o)}}}};var dv={kernelName:In,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=J($t(e),$t(o)),l=R(r,it(o,a)),c=qt(e.shape,n);return c.length>0&&(l=lt(l,c)),F(l,e.shape)},b:()=>{let a=J($t(e),$t(o)),l=Lt(R(r,it(e,a))),c=qt(o.shape,n);return c.length>0&&(l=lt(l,c)),F(l,o.shape)}}}};var gv={kernelName:Cn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,J($t(Q(e,"float32")),1))}}};var xv={kernelName:Sn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,ut(bt(1),$t(Q(e,"float32"))))}}};function Y3(r,t,e,o,n,s){let i=v(r,"dy","avgPool3dGrad"),a=v(t,"input","avgPool3dGrad"),l=i,c=a,u=!1;a.rank===4&&(u=!0,l=F(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),c=F(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),k(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),k(c.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${c.rank}.`),Zt("avgPool3dGrad",n,s);let p={dy:l,input:c},m={filterSize:e,strides:o,pad:n,dimRoundingMode:s},f=N.runKernel(nl,p,m);return u?F(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var yv=T({avgPool3dGrad_:Y3});var bv={kernelName:Ds,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i,dimRoundingMode:a}=e;return{x:()=>yv(r,o,n,s,i,a)}}};function Z3(r,t,e,o,n){let s=v(r,"dy","avgPoolGrad"),i=v(t,"input","avgPoolGrad");k(i.rank===s.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${s.rank})`);let a=i,l=s,c=!1;i.rank===3&&(c=!0,a=F(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=F(s,[1,s.shape[0],s.shape[1],s.shape[2]])),k(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),k(a.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${a.rank}.`);let u={dy:l,input:a},p={filterSize:e,strides:o,pad:n},m=N.runKernel(ol,u,p);return c?F(m,[m.shape[1],m.shape[2],m.shape[3]]):m}var wv=T({avgPoolGrad_:Z3});var Cv={kernelName:$s,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i}=e;return{x:()=>wv(r,o,n,s,i)}}};var Sv={kernelName:Rs,inputsToSave:["a","b"],gradFunc:(r,t,e)=>{let[o,n]=t,{transposeA:s,transposeB:i}=e;return!s&&!i?{a:()=>Mt(r,n,!1,!0),b:()=>Mt(o,r,!0,!1)}:!s&&i?{a:()=>Mt(r,n,!1,!1),b:()=>Mt(r,o,!0,!1)}:s&&!i?{a:()=>Mt(n,r,!1,!0),b:()=>Mt(o,r,!1,!1)}:{a:()=>Mt(n,r,!0,!0),b:()=>Mt(r,o,!0,!0)}}};var Iv={kernelName:Fs,gradFunc:(r,t,e)=>{let{blockShape:o,crops:n}=e;return{x:()=>mc(r,o,n)}}};var vv={kernelName:CC,gradFunc:(r,t,e)=>{let o=e,n=o.inputShape,s=o.shape,i=Array.from(s);for(let l=n.length-1;l>=0;l--)if(n[l]===s[l])i[l]=1;else if(n[l]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${s}].`);let a=[];for(let l=0;l<i.length;l++)i[l]>1&&a.push(l);return{x:()=>lt(r,a,!0)}}};var Nv={kernelName:Wo,gradFunc:r=>({x:()=>r.clone()})};var Tv={kernelName:vn,gradFunc:r=>({x:()=>gt(r)})};var kv={kernelName:Nn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{clipValueMin:n,clipValueMax:s}=e;return{x:()=>te(sr(Sr(o,n),io(o,s)),r,gt(r))}}};var Ev={kernelName:_s,inputsToSave:["x"],gradFunc:Hh.gradFunc};var Av={kernelName:Os,saveAllInputs:!0,gradFunc:(r,t,e)=>{let o=t.map(l=>l.shape),{axis:n}=e,s=Ae(n,t[0].shape)[0],i=o.map(l=>l[s]);return De(r,i,s).map(l=>()=>l)}};var $v={kernelName:Ls,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{dilations:s,strides:i,pad:a,dataFormat:l}=e;return k(qr(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>Jl(o.shape,r,n,i,a,l),filter:()=>yc(o,r,n.shape,i,a,l)}}};var Dv={kernelName:Ps,inputsToSave:["dy","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{strides:s,pad:i,dataFormat:a,dimRoundingMode:l}=e;return{dy:()=>_r(r,n,s,i,a,1,l),filter:()=>yc(r,o,n.shape,s,i,a,l)}}};function J3(r,t,e,o,n){let s=r;r.rank===4&&(s=F(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]]));let i=t;i.rank===4&&(i=F(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),k(s.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),k(i.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),k(e.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${e}.`),k(s.shape[4]===e[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${e[3]}.`),k(i.shape[4]===e[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${e[4]}).`);let a={x:s,dy:i},l={strides:o,pad:n,filterShape:e};return N.runKernel(ll,a,l)}var Rv=T({conv3DBackpropFilter_:J3});var Fv={kernelName:zs,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s}=e;k(qr(o),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${o}'`);let[i,a]=t;return{x:()=>Ch(i.shape,r,a,n,s),filter:()=>Rv(i,r,a.shape,n,s)}}};var _v={kernelName:"Cos",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(Lt(fp(Q(e,"float32"))),r)}}};var Ov={kernelName:Tn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(hp(Q(e,"float32")),r)}}};var Lv={kernelName:Ms,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n,exclusive:s,reverse:i}=e;return{x:()=>{let a=bb([n],o.rank),l=Sh(r,n,s,!i);return a!=null&&(l=At(l,a)),l}}}};var Pv={kernelName:Bs,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s,dimRoundingMode:i}=e,a=o??[1,1];k(qr(a),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${a}'`);let[l,c]=t;return k(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),k(c.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${c.rank}.`),k(l.shape[3]===c.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${c.shape[2]}.`),k(Ue(n,a),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${n} and dilations '${a}'.`),Zt("depthwiseConv2d",s,i),{x:()=>Fh(l.shape,r,c,n,s,a,i),filter:()=>Rh(l,r,c.shape,n,s,a,i)}}};var zv={kernelName:Vs,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,s={x:o,filter:n,dy:r},i={x:o,filter:n,dy:r};return{x:()=>N.runKernel(Ru,s,e),filter:()=>N.runKernel(Fu,i,e)}}};var Mv={kernelName:"Elu",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t,o={dy:r,y:e};return{x:()=>N.runKernel(xl,o)}}};var Bv={kernelName:"Erf",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=R(Oe(Lt($t(e))),2/Math.sqrt(Math.PI));return{x:()=>R(r,o)}}};var Vv={kernelName:"Exp",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,e)}}};var Gv={kernelName:Gs,inputsToSave:["input"],gradFunc:(r,t)=>{let[e]=t;return{input:()=>F(r,e.shape)}}};var Wv={kernelName:En,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,Oe(e))}}};var Uv={kernelName:An,gradFunc:r=>({x:()=>gt(r)})};var Hv={kernelName:$n,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=it(r,Q(o,"float32")),l=qt(e.shape,n);return l.length>0?F(lt(a,l),e.shape):a},b:()=>{let a=R(r,Q(e,"float32")),l=qt(o.shape,n);l.length>0&&(a=F(lt(a,l),o.shape));let c=$t(o);return Lt(it(a,Q(c,"float32")))}}}};var Kv={kernelName:Ws,inputsToSave:["x","mean","variance","scale"],gradFunc:(r,t,e)=>{let{varianceEpsilon:o}=e,[n,s,i,a]=t,l=a??bt(1),c=qt(s.shape,n.shape),u=[];if(s.rank===1){for(let w=0;w<n.shape.length-1;++w)u.push(n.shape[w]);u.push(1)}let p=ut(n,s),m=R(r,l),f=up(J(i,bt(o))),h=R(R(R(f,f),f),bt(-.5));return{x:()=>s.rank===1?F(R(R(r,Qe(F(f,[1,1,1,s.shape[0]]),u)),l),n.shape):F(R(R(r,f),l),n.shape),mean:()=>{let w=R(R(f,bt(-1)),m);return s.rank===1&&(w=lt(w,c)),F(w,s.shape)},variance:()=>{let w=R(R(h,p),m);return s.rank===1&&(w=lt(w,c)),F(w,s.shape)},scale:()=>{let w=R(p,f),S=R(r,w);return s.rank===1&&(S=lt(S,c)),F(S,s.shape)},offset:()=>{let w=r;return s.rank===1&&(w=lt(w,c)),F(w,s.shape)}}}};var Xv={kernelName:Us,inputsToSave:["x","indices"],gradFunc:(r,t,e)=>{let[o,n]=t,{axis:s,batchDims:i}=e,a=Ae(s,o.shape)[0],l=(c,u,p)=>()=>{let m=c.shape,f=u.size,h=m.slice(0,a),g=h.length,d=m.slice(s,m.length).slice(1),x=d.length,b=qv(0,g),C=qv(g+1,g+1+x),w=jv([h,[f],d]),S=F(p,w),E=F(u,[f]),A=jv([[g],b,C]),$=At(S,A),_=Dh($,E,c.shape[a]),L=Qu(A);return _=At(_,L),_};if(i===1){let c=o.shape[0],u=o.split(c,0);return{x:()=>ke(u.map((f,h)=>l(f,n.slice(h,1),r.slice(h,1))())).reshape(o.shape),indices:()=>n}}else return{x:l(o,n,r),indices:()=>n}}};function qv(r,t){let e=[];for(let o=r;o<t;++o)e.push(o);return e}function jv(r){let t=[];for(let e=0;e<r.length;++e)for(let o=0;o<r[e].length;++o)t.push(r[e][o]);return t}var Yv={kernelName:Dn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>gt(e),b:()=>gt(o)}}};var Zv={kernelName:Uo,gradFunc:r=>({x:()=>Q(r,"float32")})};var Jv={kernelName:Rn,gradFunc:r=>({x:()=>gt(r)})};var Qv={kernelName:Fn,gradFunc:r=>({x:()=>gt(r)})};var tN={kernelName:_n,gradFunc:r=>({x:()=>gt(r)})};var eN={kernelName:Hs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{alpha:n}=e,s=de(o,0);return{x:()=>te(s,r,R(r,n))}}};var rN={kernelName:On,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,J(e,1))}}};var oN={kernelName:"Log",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,Q(e,"float32"))}}};var nN={kernelName:SC,inputsToSave:[],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e;return{logits:()=>{let i=Oe(o);return ut(r,R(lt(r,n,!0),i))}}}};function Q3(r,t,e,o=5,n=1,s=1,i=.5){let a={x:r,y:t,dy:e},l={depthRadius:o,bias:n,alpha:s,beta:i};return N.runKernel(Sl,a,l)}var sN=T({localResponseNormalizationBackprop_:Q3});var iN={kernelName:"LRN",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{depthRadius:s,bias:i,alpha:a,beta:l}=e;return{x:()=>sN(o,n,r,s,i,a,l)}}};function Kh(r,t,e,o){return t.rank<e.rank&&(t=F(t,Qo(t.shape,o))),r.rank<e.rank&&(r=F(r,Qo(r.shape,o))),{x:()=>R(r,Q(pr(e,t),r.dtype))}}var ow={kernelName:"Max",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{reductionIndices:n}=o,s=t[0],i=t[1],a=Ae(n,s.shape),l=Kh(r,i,s,a);return{x:()=>l.x()}}};var aN={kernelName:Ln,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>R(r,Q(Sr(e,o),"float32")),b:()=>R(r,Q(da(e,o),"float32"))}}};function tB(r,t,e,o,n,s,i){let a=v(r,"dy","maxPool3dGrad"),l=v(t,"input","maxPool3dGrad"),c=v(e,"output","maxPool3dGrad"),u=a,p=l,m=c,f=!1;l.rank===4&&(f=!0,u=F(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]]),p=F(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),m=F(c,[1,c.shape[0],c.shape[1],c.shape[2],c.shape[3]])),k(u.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${u.rank}.`),k(p.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${p.rank}.`),k(m.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${m.rank}.`),Zt("maxPool3dGrad",s,i);let h={dy:u,input:p,output:m},g={filterSize:o,strides:n,pad:s,dimRoundingMode:i},d=N.runKernel(vl,h,g);return f?F(d,[d.shape[1],d.shape[2],d.shape[3],d.shape[4]]):d}var lN=T({maxPool3dGrad_:tB});var cN={kernelName:qs,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=e;return{x:()=>lN(r,o,n,s,i,a,l)}}};function eB(r,t,e,o,n,s,i){let a=v(r,"dy","maxPoolGrad"),l=v(t,"input","maxPoolGrad"),c=v(e,"output","maxPoolGrad");k(l.rank===a.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${a.rank})`),k(a.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${a.rank}.`),k(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),Zt("maxPoolGrad",s,i);let u={dy:a,input:l,output:c},p={filterSize:o,strides:n,pad:s,dimRoundingMode:i};return N.runKernel(Il,u,p)}var uN=T({maxPoolGrad_:eB});var pN={kernelName:Ks,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a}=e;return{x:()=>uN(r,o,n,s,i,a)}}};var mN={kernelName:js,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=Ae(n,o.shape),a=yb(o.shape,s)[1],l=zt(a);return{x:()=>{let u=o.shape.slice();s.forEach(f=>{u[f]=1});let p=F(r,u);return it(R(p,fr(o.shape,"float32")),l)}}}};var fN={kernelName:"Min",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{axis:n}=o,[s,i]=t,a=Ae(n,s.shape),l=Kh(r,i,s,a);return{x:()=>l.x()}}};var hN={kernelName:Pn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>R(r,Q(io(e,o),"float32")),b:()=>R(r,Q(de(e,o),"float32"))}}};var dN={kernelName:Xs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Ot(r,s,o.shape)}}};var gN={kernelName:"Mod",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=qt(e.shape,n);return a.length>0?F(lt(r,a),e.shape):r},b:()=>{let a=R(r,Lt(ls(it(e,o)))),l=qt(o.shape,n);return l.length>0?F(lt(a,l),o.shape):a}}}};var xN={kernelName:zn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=R(r,Q(o,"float32")),l=qt(e.shape,n);return l.length>0?F(lt(a,l),e.shape):a},b:()=>{let a=R(r,Q(e,"float32")),l=qt(o.shape,n);return l.length>0?F(lt(a,l),o.shape):a}}}};var yN={kernelName:"Neg",gradFunc:r=>({x:()=>Lt(r)})};var bN={kernelName:Zs,inputsToSave:["indices"],gradFunc:(r,t)=>{let e=t[0];return{indices:()=>ee(e.shape,"float32")}}};var wN={kernelName:Ys,gradFunc:r=>({x:()=>gt(r)})};var CN={kernelName:Js,saveAllInputs:!0,gradFunc:(r,t,e)=>{let{axis:o}=e;return ir(r,o).map(s=>()=>s)}};var nw={kernelName:Qs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Ot(r,s,o.shape)}}};var SN={kernelName:"Pow",inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(r,t)=>{let[e,o,n]=t,s=e,i=o,a=Nt(s.shape,i.shape);return{a:()=>{let u=Q(i,"float32"),p=R(r,R(u,Cr(s,ut(u,bt(1))))),m=qt(s.shape,a);return m.length>0&&(p=lt(p,m)),F(p,s.shape)},b:()=>{let u=de(s,0),p=te(u,mr(s),gt(s)),m=R(r,R(n,p)),f=qt(i.shape,a);return f.length>0&&(m=lt(m,f)),F(m,i.shape)}}}};var IN={kernelName:ti,inputsToSave:["x","alpha"],gradFunc:(r,t)=>{let[e,o]=t,n=de(e,0);return{x:()=>te(n,r,R(r,o)),alpha:()=>{let s=te(n,gt(r),R(r,e)),i=qt(o.shape,r.shape);return i.length>0&&(s=lt(s,i)),F(s,o.shape)}}}};function rB(r,t,e){let o=r.shape.slice();o[e]=1;let n=F(t,o),s=Zu(r,e,!0,!1),i=Zu(r,e,!0,!0),a=R(s,i);return R(n,a)}function oB(r,t,e){let o=r.shape.length,n=o-e.length,s=I.getAxesPermutation(e,o),i=r;s!=null&&(i=At(r,s));let a=i.shape.slice(),c=a.splice(o-e.length,e.length).reduce((m,f)=>m*f,1);a.push(c);let u=i.reshape(a),p=rB(u,t,n);if(p=p.reshape(i.shape),s!=null){let m=I.getUndoAxesPermutation(s);p=At(p,m)}return p}var vN={kernelName:ei,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=[];return n==null?s=o.shape.map((i,a)=>a):typeof n=="number"?s=[n]:s=n,{x:()=>oB(o,r,s)}}};var NN={kernelName:kn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=it(r,Q(o,"float32")),l=qt(e.shape,n);return l.length>0?F(lt(a,l),e.shape):a},b:()=>{let a=R(r,Q(e,"float32")),l=qt(o.shape,n);l.length>0&&(a=F(lt(a,l),o.shape));let c=$t(o);return Lt(it(a,Q(c,"float32")))}}}};var TN={kernelName:Mn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,Lt($t(e)))}}};var kN={kernelName:Vn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=R(io(e,6),Ao(e));return{x:()=>R(r,Q(o,"float32"))}}};var EN={kernelName:Bn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,Q(Ao(e),"float32"))}}};var AN={kernelName:ri,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>F(r,e.shape)}}};var $N={kernelName:ni,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel(Dl,n,e)}}};var DN={kernelName:oi,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel($l,n,e)}}};var RN={kernelName:si,gradFunc:(r,t,e)=>{let{dims:o}=e,n=Ae(o,r.shape);return{x:()=>Yr(r,n)}}};var FN={kernelName:Gn,gradFunc:r=>({x:()=>gt(r)})};var _N={kernelName:Wn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>Lt(it(r,R(Cr(e,1.5),2)))}}};var ON={kernelName:ii,inputsToSave:["condition"],gradFunc:(r,t)=>{let[e]=t;return{condition:()=>Q(gt(e),"float32"),t:()=>R(r,Q(e,r.dtype)),e:()=>R(r,Q(lc(e),r.dtype))}}};var LN={kernelName:Un,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=de(e,bt(0)),n=bt(Qb),s=bt(tw),i=R(r,s),a=R(R(r,n),Oe(Q(e,"float32")));return te(o,i,a)}}}};var PN={kernelName:qn,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,R(e,ut(bt(1),e)))}}};var zN={kernelName:Kn,gradFunc:r=>({x:()=>gt(r)})};var MN={kernelName:"Sin",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(pa(Q(e,"float32")),r)}}};var BN={kernelName:Hn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(Yu(Q(e,"float32")),r)}}};var VN={kernelName:ai,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{begin:n,size:s}=e,i=o.shape,[a,l]=Jb(o,n,s),c=[];for(let u=0;u<r.rank;u++)c.push([a[u],i[u]-a[u]-l[u]]);return{x:()=>xa(r,c)}}};var GN={kernelName:ui,outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{dim:n}=e,s=!0,i=R(r,o);return{logits:()=>ut(i,R(lt(i,[n],s),o))}}};var WN={kernelName:jn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,so(e))}}};var sw={kernelName:li,gradFunc:(r,t,e)=>{let{blockShape:o,paddings:n}=e;return{x:()=>Zl(r,o,n)}}};var iw={kernelName:ci,gradFunc:(r,t,e)=>{let{axis:o}=e;return{x:()=>Qt(r,o)}}};var UN={kernelName:Xn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,R(jt(Q(e,"float32")),2))}}};var HN={kernelName:Rl,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,R(Q(e,"float32"),2))}}};var KN={kernelName:Yn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=bt(2);return{a:()=>R(r,R(n,ut(e,o))),b:()=>R(r,R(n,ut(o,e)))}}};var qN={kernelName:Jn,gradFunc:r=>({x:()=>gt(r)})};var jN={kernelName:"Sub",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=Nt(e.shape,o.shape);return{a:()=>{let a=r,l=qt(e.shape,n);return l.length>0&&(a=lt(a,l)),F(a,e.shape)},b:()=>{let a=r,l=qt(o.shape,n);return l.length>0&&(a=lt(a,l)),F(Lt(a),o.shape)}}}};var XN={kernelName:"Sum",inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,n=o.shape.slice(),{axis:s}=e;Ae(s,o.shape).forEach(c=>{n[c]=1});let a=F(r,n),l=R(a,fr(o.shape,"float32"));return{x:()=>l}}};var YN={kernelName:"Tan",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>it(r,$t(pa(e)))}}};var ZN={kernelName:Zn,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(ut(bt(1),$t(e)),r)}}};var JN={kernelName:Ho,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{reps:n}=e;return{x:()=>{let i=gt(o);if(o.rank===1)for(let a=0;a<n[0];++a)i=J(i,Ot(r,[a*o.shape[0]],[o.shape[0]]));else if(o.rank===2)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)i=J(i,Ot(r,[a*o.shape[0],l*o.shape[1]],[o.shape[0],o.shape[1]]));else if(o.rank===3)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)i=J(i,Ot(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2]],[o.shape[0],o.shape[1],o.shape[2]]));else if(o.rank===4)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)for(let u=0;u<n[3];++u)i=J(i,Ot(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2],u*o.shape[3]],[o.shape[0],o.shape[1],o.shape[2],o.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${o.rank} tensors yet.`);return i}}}};var QN={kernelName:Ko,gradFunc:(r,t,e)=>{let o=e,{perm:n}=o,s=Qu(n);return{x:()=>At(r,s)}}};var tT={kernelName:pi,gradFunc:(r,t,e)=>{let o=e,{axis:n}=o;return{value:()=>ke(r,n)}}};var eT={kernelName:mi,inputsToSave:["segmentIds"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>nB(r,e)}}};function nB(r,t){let e=Lr(t,gt(t)),o=fa(r,e),n=Sr(t,bt(0,"int32")),s=o.rank-n.rank;for(let a=0;a<s;++a)n=Se(n,a+1);n=sr(n,fr(o.shape,"bool"));let i=gt(o);return te(n,o,i)}var rT={kernelName:fi,gradFunc:r=>({x:()=>gt(r)})};var sB=[Hh,av,lv,cv,uv,pv,mv,fv,hv,dv,gv,xv,bv,Cv,Sv,Iv,vv,Nv,Tv,kv,Ev,Av,Dv,$v,Fv,_v,Ov,Lv,Pv,zv,NN,Mv,Bv,Vv,Gv,Wv,Hv,Uv,Kv,Xv,Yv,Zv,Jv,Qv,tN,eN,rN,oN,nN,iN,ow,ow,aN,cN,pN,mN,fN,hN,dN,gN,xN,yN,bN,wN,CN,nw,nw,SN,IN,vN,TN,kN,EN,AN,$N,DN,RN,FN,_N,ON,LN,PN,zN,MN,BN,VN,GN,WN,sw,sw,iw,iw,UN,KN,HN,qN,jN,XN,YN,ZN,JN,QN,tT,eT,rT];for(let r of sB)vC(r);D().prototype.abs=function(){return this.throwIfDisposed(),Te(this)};D().prototype.acos=function(){return this.throwIfDisposed(),Zy(this)};D().prototype.acosh=function(){return this.throwIfDisposed(),Jy(this)};D().prototype.add=function(r){return this.throwIfDisposed(),J(this,r)};D().prototype.all=function(r,t){return this.throwIfDisposed(),Hu(this,r,t)};D().prototype.any=function(r,t){return this.throwIfDisposed(),Xl(this,r,t)};D().prototype.argMax=function(r){return this.throwIfDisposed(),os(this,r)};D().prototype.argMin=function(r){return this.throwIfDisposed(),vS(this,r)};D().prototype.asScalar=function(){return this.throwIfDisposed(),k(this.size===1,()=>"The array must have only 1 element."),F(this,[])};D().prototype.asType=function(r){return this.throwIfDisposed(),Q(this,r)};D().prototype.as1D=function(){return this.throwIfDisposed(),F(this,[this.size])};D().prototype.as2D=function(r,t){return this.throwIfDisposed(),F(this,[r,t])};D().prototype.as3D=function(r,t,e){return this.throwIfDisposed(),F(this,[r,t,e])};D().prototype.as4D=function(r,t,e,o){return this.throwIfDisposed(),F(this,[r,t,e,o])};D().prototype.as5D=function(r,t,e,o,n){return this.throwIfDisposed(),F(this,[r,t,e,o,n])};D().prototype.asin=function(){return this.throwIfDisposed(),Qy(this)};D().prototype.asinh=function(){return this.throwIfDisposed(),tb(this)};D().prototype.atan=function(){return this.throwIfDisposed(),eb(this)};D().prototype.atan2=function(r){return this.throwIfDisposed(),NS(this,r)};D().prototype.atanh=function(){return this.throwIfDisposed(),rb(this)};D().prototype.avgPool=function(r,t,e,o){return this.throwIfDisposed(),ca(this,r,t,e,o)};D().prototype.batchToSpaceND=function(r,t){return this.throwIfDisposed(),Zl(this,r,t)};D().prototype.batchNorm=function(r,t,e,o,n){return this.throwIfDisposed(),wi(this,r,t,e,o,n)};D().prototype.broadcastTo=function(r){return this.throwIfDisposed(),ns(this,r)};D().prototype.cast=function(r){return this.throwIfDisposed(),Q(this,r)};D().prototype.ceil=function(){return this.throwIfDisposed(),ub(this)};D().prototype.clipByValue=function(r,t){return this.throwIfDisposed(),He(this,r,t)};D().prototype.concat=function(r,t){return this.throwIfDisposed(),r instanceof _t&&(r=[r]),Qt([this,...r],t)};D().prototype.conv1d=function(r,t,e,o,n,s){return this.throwIfDisposed(),ju(this,r,t,e,o,n,s)};D().prototype.conv2dTranspose=function(r,t,e,o,n){return this.throwIfDisposed(),Xu(this,r,t,e,o,n)};D().prototype.conv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),_r(this,r,t,e,o,n,s)};D().prototype.cos=function(){return this.throwIfDisposed(),pa(this)};D().prototype.cosh=function(){return this.throwIfDisposed(),Yu(this)};D().prototype.cumprod=function(r,t,e){return this.throwIfDisposed(),Zu(this,r,t,e)};D().prototype.cumsum=function(r,t,e){return this.throwIfDisposed(),Sh(this,r,t,e)};D().prototype.depthToSpace=function(r,t){return this.throwIfDisposed(),$S(this,r,t)};D().prototype.depthwiseConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),is(this,r,t,e,o,n,s)};D().prototype.dilation2d=function(r,t,e,o,n){return this.throwIfDisposed(),DS(this,r,t,e,o,n)};D().prototype.divNoNan=function(r){return this.throwIfDisposed(),FS(this,r)};D().prototype.div=function(r){return this.throwIfDisposed(),it(this,r)};D().prototype.dot=function(r){return this.throwIfDisposed(),_S(this,r)};D().prototype.elu=function(){return this.throwIfDisposed(),as(this)};D().prototype.equal=function(r){return this.throwIfDisposed(),pr(this,r)};D().prototype.erf=function(){return this.throwIfDisposed(),Ju(this)};D().prototype.euclideanNorm=function(r,t){return this.throwIfDisposed(),PS(this,r,t)};D().prototype.exp=function(){return this.throwIfDisposed(),Oe(this)};D().prototype.expandDims=function(r){return this.throwIfDisposed(),Se(this,r)};D().prototype.expm1=function(){return this.throwIfDisposed(),Cb(this)};D().prototype.fft=function(){return this.throwIfDisposed(),xp(this)};D().prototype.flatten=function(){return this.throwIfDisposed(),F(this,[this.size])};D().prototype.floor=function(){return this.throwIfDisposed(),ls(this)};D().prototype.floorDiv=function(r){return this.throwIfDisposed(),yh(this,r)};D().prototype.gather=function(r,t,e){return this.throwIfDisposed(),fa(this,r,t,e)};D().prototype.greaterEqual=function(r){return this.throwIfDisposed(),Sr(this,r)};D().prototype.greater=function(r){return this.throwIfDisposed(),de(this,r)};D().prototype.ifft=function(){return this.throwIfDisposed(),gc(this)};D().prototype.irfft=function(){return this.throwIfDisposed(),Pb(this)};D().prototype.isFinite=function(){return this.throwIfDisposed(),Sb(this)};D().prototype.isInf=function(){return this.throwIfDisposed(),Ib(this)};D().prototype.isNaN=function(){return this.throwIfDisposed(),vb(this)};D().prototype.leakyRelu=function(r){return this.throwIfDisposed(),ha(this,r)};D().prototype.lessEqual=function(r){return this.throwIfDisposed(),io(this,r)};D().prototype.less=function(r){return this.throwIfDisposed(),da(this,r)};D().prototype.localResponseNormalization=function(r,t,e,o){return this.throwIfDisposed(),zS(this,r,t,e,o)};D().prototype.logSigmoid=function(){return this.throwIfDisposed(),Tb(this)};D().prototype.logSoftmax=function(r){return this.throwIfDisposed(),ip(this,r)};D().prototype.logSumExp=function(r,t){return this.throwIfDisposed(),ap(this,r,t)};D().prototype.log=function(){return this.throwIfDisposed(),mr(this)};D().prototype.log1p=function(){return this.throwIfDisposed(),np(this)};D().prototype.logicalAnd=function(r){return this.throwIfDisposed(),sr(this,r)};D().prototype.logicalNot=function(){return this.throwIfDisposed(),lc(this)};D().prototype.logicalOr=function(r){return this.throwIfDisposed(),vh(this,r)};D().prototype.logicalXor=function(r){return this.throwIfDisposed(),MS(this,r)};D().prototype.matMul=function(r,t,e){return this.throwIfDisposed(),Mt(this,r,t,e)};D().prototype.maxPool=function(r,t,e,o){return this.throwIfDisposed(),ga(this,r,t,e,o)};D().prototype.max=function(r,t){return this.throwIfDisposed(),Ke(this,r,t)};D().prototype.maximum=function(r){return this.throwIfDisposed(),Lr(this,r)};D().prototype.mean=function(r,t){return this.throwIfDisposed(),oe(this,r,t)};D().prototype.min=function(r,t){return this.throwIfDisposed(),Ci(this,r,t)};D().prototype.minimum=function(r){return this.throwIfDisposed(),en(this,r)};D().prototype.mirrorPad=function(r,t){return this.throwIfDisposed(),BS(this,r,t)};D().prototype.mod=function(r){return this.throwIfDisposed(),VS(this,r)};D().prototype.mul=function(r){return this.throwIfDisposed(),R(this,r)};D().prototype.neg=function(){return this.throwIfDisposed(),Lt(this)};D().prototype.norm=function(r,t,e){return this.throwIfDisposed(),Si(this,r,t,e)};D().prototype.notEqual=function(r){return this.throwIfDisposed(),Ii(this,r)};D().prototype.oneHot=function(r,t=1,e=0){return this.throwIfDisposed(),pc(this,r,t,e)};D().prototype.onesLike=function(){return this.throwIfDisposed(),Le(this)};D().prototype.pad=function(r,t){return this.throwIfDisposed(),xa(this,r,t)};D().prototype.pool=function(r,t,e,o,n,s){return this.throwIfDisposed(),GS(this,r,t,e,o,n,s)};D().prototype.pow=function(r){return this.throwIfDisposed(),Cr(this,r)};D().prototype.prelu=function(r){return this.throwIfDisposed(),ya(this,r)};D().prototype.prod=function(r,t){return this.throwIfDisposed(),WS(this,r,t)};D().prototype.reciprocal=function(){return this.throwIfDisposed(),Ob(this)};D().prototype.relu=function(){return this.throwIfDisposed(),Pr(this)};D().prototype.relu6=function(){return this.throwIfDisposed(),Eh(this)};D().prototype.reshapeAs=function(r){return this.throwIfDisposed(),F(this,r.shape)};D().prototype.reshape=function(r){return this.throwIfDisposed(),F(this,r)};D().prototype.resizeBilinear=function(r,t,e){return this.throwIfDisposed(),Ph(this,r,t,e)};D().prototype.resizeNearestNeighbor=function(r,t,e){return this.throwIfDisposed(),zh(this,r,t,e)};D().prototype.reverse=function(r){return this.throwIfDisposed(),Yr(this,r)};D().prototype.rfft=function(){return this.throwIfDisposed(),zb(this)};D().prototype.round=function(){return this.throwIfDisposed(),cp(this)};D().prototype.rsqrt=function(){return this.throwIfDisposed(),up(this)};D().prototype.selu=function(){return this.throwIfDisposed(),pp(this)};D().prototype.separableConv2d=function(r,t,e,o,n,s){return this.throwIfDisposed(),mp(this,r,t,e,o,n,s)};D().prototype.sigmoid=function(){return this.throwIfDisposed(),so(this)};D().prototype.sign=function(){return this.throwIfDisposed(),Lb(this)};D().prototype.sin=function(){return this.throwIfDisposed(),fp(this)};D().prototype.sinh=function(){return this.throwIfDisposed(),hp(this)};D().prototype.slice=function(r,t){return this.throwIfDisposed(),Ot(this,r,t)};D().prototype.softmax=function(r){return this.throwIfDisposed(),Ca(this,r)};D().prototype.softplus=function(){return this.throwIfDisposed(),tn(this)};D().prototype.spaceToBatchND=function(r,t){return this.throwIfDisposed(),mc(this,r,t)};D().prototype.split=function(r,t){return this.throwIfDisposed(),De(this,r,t)};D().prototype.sqrt=function(){return this.throwIfDisposed(),jt(this)};D().prototype.square=function(){return this.throwIfDisposed(),$t(this)};D().prototype.squaredDifference=function(r){return this.throwIfDisposed(),iI(this,r)};D().prototype.squeeze=function(r){return this.throwIfDisposed(),Eo(this,r)};D().prototype.stack=function(r,t){this.throwIfDisposed();let e=r instanceof _t?[this,r]:[this,...r];return ke(e,t)};D().prototype.step=function(r){return this.throwIfDisposed(),Ao(this,r)};D().prototype.stridedSlice=function(r,t,e,o,n,s,i,a){return this.throwIfDisposed(),Mb(this,r,t,e,o,n,s,i,a)};D().prototype.sub=function(r){return this.throwIfDisposed(),ut(this,r)};D().prototype.sum=function(r,t){return this.throwIfDisposed(),lt(this,r,t)};D().prototype.tan=function(){return this.throwIfDisposed(),Bb(this)};D().prototype.tanh=function(){return this.throwIfDisposed(),ua(this)};D().prototype.tile=function(r){return this.throwIfDisposed(),Qe(this,r)};D().prototype.toBool=function(){return this.throwIfDisposed(),Q(this,"bool")};D().prototype.toFloat=function(){return this.throwIfDisposed(),Q(this,"float32")};D().prototype.toInt=function(){return this.throwIfDisposed(),Q(this,"int32")};D().prototype.topk=function(r,t){return this.throwIfDisposed(),cI(this,r,t)};D().prototype.transpose=function(r){return this.throwIfDisposed(),At(this,r)};D().prototype.unique=function(r){return this.throwIfDisposed(),uI(this,r)};D().prototype.unsortedSegmentSum=function(r,t){return this.throwIfDisposed(),Dh(this,r,t)};D().prototype.unstack=function(r){return this.throwIfDisposed(),ir(this,r)};D().prototype.where=function(r,t){return this.throwIfDisposed(),te(r,this,t)};D().prototype.zerosLike=function(){return this.throwIfDisposed(),gt(this)};var Zr=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},hr=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},O=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},Ct=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},qh=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}};var Np=class{constructor(t){this.maxEntries=t||100,this.cache=new Map}get(t){let e;return this.cache.has(t)&&(e=this.cache.get(t),this.cache.delete(t),this.cache.set(t,e)),e}put(t,e){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxEntries){let o=this.cache.keys().next().value;this.cache.delete(o)}this.cache.set(t,e)}getMaxEntries(){return this.maxEntries}setMaxEntries(t){if(t<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${t}.`);if(this.maxEntries>t)for(let e=0;e<this.maxEntries-t;e++){let o=this.cache.keys().next().value;this.cache.delete(o)}this.maxEntries=t}};function uo(r,t){if(Array.isArray(r)){let e=[];for(let o=0;o<t;o++)e=e.concat(r);return e}else{let e=new Array(t);return e.fill(r),e}}function Jr(r,t){if(!r)throw new qh(t)}function lw(r,t){let e=0;for(let o of r)o===t&&e++;return e}function ze(r){return r.length===1?r[0]:r}function Bt(r){return Array.isArray(r)?r:[r]}function po(r){let e=r.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return e[0]!=="_"?e:"private"+e}function us(r){return r.length<=1||r.indexOf("_")===-1?r:r.replace(/[_]+(\w|$)/g,(t,e)=>e.toUpperCase())}var co={};function Tc(r){if(r==null)return null;let t={};return t.className=r.getClassName(),t.config=r.getConfig(),t}function aw(r){if(!(r==null||typeof r!="object"))if(Array.isArray(r))r.forEach(t=>aw(t));else{let t=Object.keys(r);for(let e of t){let o=r[e];o!=null&&typeof o=="object"&&(!Array.isArray(o)&&o.type==="ndarray"&&typeof o.value=="number"?r[e]=o.value:aw(o))}}}function on(r,t={},e={},o="object",n=!1){if(typeof r=="string"){let s=r,i;if(s in e)i=e[s];else if(s in co)i=co[s];else if(i=t[s],i==null)throw new O(`Unknown ${o}: ${r}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return i}else{let s=r;if(s.className==null||s.config==null)throw new O(`${o}: Improper config format: ${JSON.stringify(s)}.
'className' and 'config' must set.`);let i=s.className,a,l;if(i in e?[a,l]=e[i]:i in co?[a,l]=co.className:i in t&&([a,l]=t[i]),a==null)throw new O(`Unknown ${o}: ${i}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(l!=null){let c={};for(let f of Object.keys(co))c[f]=co[f];for(let f of Object.keys(e))c[f]=e[f];let u=s.config;u.customObjects=c;let p=Object.assign({},co);for(let f of Object.keys(e))co[f]=e[f];aw(s.config);let m=l(a,s.config,e,n);return co=Object.assign({},p),m}else{let c=Object.assign({},co);for(let p of Object.keys(e))co[p]=e[p];let u=new a(s.config);return co=Object.assign({},c),u}}}function iB(r,t){return r<t?-1:r>t?1:0}function Tp(r,t){return-1*iB(r,t)}function mo(r){if(r==null)return r;let t=[];for(let e of r)t.indexOf(e)===-1&&t.push(e);return t}function oT(r){if(r==null)throw new O(`Invalid value in obj: ${JSON.stringify(r)}`);for(let t in r)if(r.hasOwnProperty(t))return!1;return!0}function nn(r,t,e){if(e!=null&&r.indexOf(e)<0)throw new O(`${e} is not a valid ${t}.  Valid values are ${r} or null/undefined.`)}function jh(r,t,e=0,o=1/0){return Jr(e>=0),Jr(o>=e),Array.isArray(r)&&r.length>=e&&r.length<=o&&r.every(n=>typeof n===t)}function ye(r,t){Array.isArray(r)?(y.assert(r.length>0,()=>`${t} is unexpectedly an empty array.`),r.forEach((e,o)=>ye(e,`element ${o+1} of ${t}`))):y.assert(Number.isInteger(r)&&r>0,()=>`Expected ${t} to be a positive integer, but got ${nT(r)}.`)}function nT(r){return r===null?"null":Array.isArray(r)?"["+r.map(t=>nT(t)).join(",")+"]":typeof r=="string"?`"${r}"`:`${r}`}function sT(r,t,e){let o=e!=null?e():y.now(),n;return(...i)=>{let a=e!=null?e():y.now();return a-o<t||(o=a,n=r(...i)),n}}function Xh(r){return r==="relu"?"relu":r==="linear"?"linear":r==="elu"?"elu":null}var aB=0;function Zh(){return aB++}var Yh={};function Ni(r=""){return r in Yh||(Yh[r]=0),Yh[r]+=1,r+Yh[r].toString()}var iT=["channelsFirst","channelsLast"],aT=["nearest","bilinear"],lT=["valid","same","causal"],cT=["max","avg"],uT=["sum","mul","concat","ave"];var kc=new Map;function ne(r){nn(iT,"DataFormat",r)}function mT(r){nn(aT,"InterpolationFormat",r)}function dr(r){nn(lT,"PaddingMode",r)}function cw(r){nn(cT,"PoolMode",r)}var kp=[],pT="/";function Do(r,t){kp.push(r);try{let e=t();return kp.pop(),e}catch(e){throw kp.pop(),e}}function lB(){return kp.length===0?"":kp.join(pT)+pT}function Jh(r){if(!fT(r))throw new Error("Not a valid tensor name: '"+r+"'");return lB()+r}function Qh(r){if(!fT(r))throw new Error("Not a valid tensor name: '"+r+"'");kc.has(r)||kc.set(r,0);let t=kc.get(r);if(kc.set(r,kc.get(r)+1),t>0){let e=`${r}_${t}`;return kc.set(e,1),e}else return r}var cB=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function fT(r){return!!r.match(cB)}function hT(r){return r===parseInt(r.toString(),10)}function fo(r,t,e){t==null&&(t=0),e==null&&(e=r.length);let o=1;for(let n=t;n<e;++n)o*=r[n];return o}function Aa(r){if(r.length===0)return Number.NaN;let t=Number.POSITIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o<t&&(t=o)}return t}function Ro(r){if(r.length===0)return Number.NaN;let t=Number.NEGATIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o>t&&(t=o)}return t}function gr(r,t){if(t<r)throw new O(`end (${t}) < begin (${r}) is forbidden.`);let e=[];for(let o=r;o<t;++o)e.push(o);return e}var uw;function Ee(){return uw==null&&(uw=mh().epsilon()),uw}function xr(){return"channelsLast"}function ar(r,t){return Q(r,t)}function ms(r,t=-1){let e=r.shape.slice();return t<0&&(t=e.length+t+1),e.splice(t,0,1),F(r,e)}function dT(r,t){return M(()=>{if(r.shape.length!==2)throw new O(`repeat() expects a rank-2 tensor, but received a rank-${r.shape.length} tensor.`);let e=ms(r,1);return ed(e,[1,t,1])})}function gT(r){let t=[fo(r.shape)];return F(r,t)}function xT(r){if(r.rank<=1)throw new O(`batchFlatten requires a minimum rank of 2. Got rank: ${r.rank}.`);let t=[r.shape[0],fo(r.shape,1)];return F(r,t)}function ps(r,t,e){return M(()=>{switch(r.rank){case 1:return dp(r,t,e);case 2:return Ah(r,[t,0],[e,r.shape[1]]);case 3:return gp(r,[t,0,0],[e,r.shape[1],r.shape[2]]);case 4:return dc(r,[t,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3]]);case 5:return Ot(r,[t,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4]]);case 6:return Ot(r,[t,0,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4],r.shape[5]]);default:throw new O(`sliceAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}})}function pw(r,t,e){return M(()=>{switch(r.rank){case 1:return dp(r,t,e);case 2:return Ah(r,[0,t],[r.shape[0],e]);case 3:return gp(r,[0,0,t],[r.shape[0],r.shape[1],e]);case 4:return dc(r,[0,0,0,t],[r.shape[0],r.shape[1],r.shape[2],e]);default:throw new O(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function Ep(r,t,e,o){return M(()=>{switch(r.rank){case 1:return dp(r,t,e);case 2:switch(o){case 1:return ps(r,t,e);case 2:return pw(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}case 3:switch(o){case 1:return ps(r,t,e);case 2:return gp(r,[0,t,0],[r.shape[0],e,r.shape[2]]);case 3:return pw(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}case 4:switch(o){case 1:return ps(r,t,e);case 2:return dc(r,[0,t,0,0],[r.shape[0],e,r.shape[2],r.shape[3]]);case 3:return dc(r,[0,0,t,0],[r.shape[0],r.shape[1],e,r.shape[3]]);case 4:return pw(r,t,e);default:throw new O(`The axis is not within the rank of the tensor ${o}`)}default:throw new O(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function Ec(r,t=-1){let e;return t<0&&(e=r[0].rank,e!==0?t=e:t=0),t===r[0].rank&&(t=-1),Qt(r,t)}function fw(r,t){switch(r.rank){case 1:return pb([r,t]);case 2:return mb([r,t],0);case 3:return fb([r,t],0);case 4:return hb([r,t],0);default:throw new O(`concatAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}}function ed(r,t){if(Array.isArray(t)||(t=[t]),r.rank!==t.length)throw new O(`The length of input n (${t.length}) does not match the number of dimensions in input x (${r.rank})`);return Qe(r,t)}function Ac(r,t=0,e=1,o,n){return kh(r,t,e,o,n)}function ho(r,t,e,o){if(r.rank<2||t.rank<2)throw new Ct(`dot requires both inputs to be rank >= 2 but got x shape = ${r.shape} and y shape = ${t.shape}`);if(t.rank>=3){let n=r.shape.slice(-1)[0],s=t.shape.slice(-2)[0];if(n!==s)throw new Ct(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${r.shape} and  y shape = ${t.shape}`)}if(r.rank===2&&t.rank===2)return Ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?mw(r.rank,o,xr()):null,activation:e});{let n=r.shape.slice(),s=n.pop();r=F(r,[-1,s]);let i=t.shape.slice(),a=i.pop(),l=i.pop(),c=[...i,a],u=Array.from({length:t.rank},(h,g)=>g===0?t.rank-2:g<=t.rank-2?g-1:g);t=F(At(t,u),[l,-1]);let p=[...n,...c];return F(Ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?mw(r.rank,o,xr()):null,activation:e}),p)}}function rd(r,t,e){return M(()=>(Array.isArray(t)?t=Ie(t,"int32"):t=Q(t,"int32"),fa(r,t,e)))}function $a(r){return R(r,r)}function mw(r,t,e){let o=t.shape;if(t.rank!==1&&t.rank!==r)throw new O(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${r}`);if(r===5){if(e==="channelsFirst")return o.length===1?F(t,[1,o[0],1,1,1]):F(t,[1,o[3],o[0],o[1],o[2]]);if(e==="channelsLast")return o.length===1?F(t,[1,1,1,1,o[0]]):F(t,[1].concat(o))}else if(r===4){if(e==="channelsFirst")return o.length===1?F(t,[1,o[0],1,1]):F(t,[1,o[2],o[0],o[1]]);if(e==="channelsLast")return o.length===1?F(t,[1,1,1,o[0]]):F(t,[1].concat(o))}else if(r===3){if(e==="channelsFirst")return o.length===1?F(t,[1,o[0],1]):F(t,[1,o[1],o[0]]);if(e==="channelsLast")return o.length===1?F(t,[1,1,o[0]]):F(t,[1].concat(o))}else if(r<3)return t;throw new O(`Unsupported input rank by biasAdd: ${t.rank}`)}function yr(r,t,e){return M(()=>(e==null&&(e=xr()),ne(e),J(r,mw(r.rank,t,e))))}function yT(r,t=1){if(t!==1)throw new Ct(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return as(r)}function bT(r){return M(()=>it(r,J(Te(r),1)))}function od(r,t,e,o){return M(()=>fI(r,t,e,o))}function wT(r){return M(()=>{let t=J(.5,R(.2,r));return He(t,0,1)})}function Ti(r,t,e=!1){return e?r():t()}var CT=["fanIn","fanOut","fanAvg"],ST=["normal","uniform","truncatedNormal"];function uB(r){nn(CT,"FanMode",r)}function pB(r){nn(ST,"Distribution",r)}var br=class extends j.Serializable{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}},Ap=class extends br{apply(t,e){return ee(t,e)}};Ap.className="Zeros";j.registerClass(Ap);var Da=class extends br{apply(t,e){return fr(t,e)}};Da.className="Ones";j.registerClass(Da);var $p=class extends br{constructor(t){if(super(),typeof t!="object")throw new O(`Expected argument of type ConstantConfig but got ${t}`);if(t.value===void 0)throw new O(`config must have value set but got ${t}`);this.value=t.value}apply(t,e){return M(()=>R(bt(this.value),fr(t,e)))}getConfig(){return{value:this.value}}};$p.className="Constant";j.registerClass($p);var Dp=class extends br{constructor(t){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=t.minval||this.DEFAULT_MINVAL,this.maxval=t.maxval||this.DEFAULT_MAXVAL,this.seed=t.seed}apply(t,e){return ko(t,this.minval,this.maxval,e,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}};Dp.className="RandomUniform";j.registerClass(Dp);var Rp=class extends br{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`randomNormal does not support dType ${e}.`);return Ac(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Rp.className="RandomNormal";j.registerClass(Rp);var Fp=class extends br{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`truncatedNormal does not support dType ${e}.`);return bp(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};Fp.className="TruncatedNormal";j.registerClass(Fp);var _p=class extends br{constructor(t){super(),this.gain=t.gain!=null?t.gain:1}apply(t,e){return M(()=>{if(t.length!==2||t[0]!==t[1])throw new O("Identity matrix initializer can only be used for 2D square matrices.");return R(this.gain,nc(t[0]))})}getConfig(){return{gain:this.gain}}};_p.className="Identity";j.registerClass(_p);function mB(r,t="channelsLast"){let e,o;if(ne(t),r.length===2)e=r[0],o=r[1];else if([3,4,5].indexOf(r.length)!==-1){if(t==="channelsFirst"){let n=fo(r,2);e=r[1]*n,o=r[0]*n}else if(t==="channelsLast"){let n=fo(r,0,r.length-2);e=r[r.length-2]*n,o=r[r.length-1]*n}}else{let n=fo(r);e=Math.sqrt(n),o=Math.sqrt(n)}return[e,o]}var lr=class extends br{constructor(t){if(super(),t.scale<0)throw new O(`scale must be a positive float. Got: ${t.scale}`);this.scale=t.scale==null?1:t.scale,this.mode=t.mode==null?"fanIn":t.mode,uB(this.mode),this.distribution=t.distribution==null?"normal":t.distribution,pB(this.distribution),this.seed=t.seed}apply(t,e){let o=mB(t),n=o[0],s=o[1],i=this.scale;if(this.mode==="fanIn"?i/=Math.max(1,n):this.mode==="fanOut"?i/=Math.max(1,s):i/=Math.max(1,(n+s)/2),this.distribution==="normal"){let a=Math.sqrt(i);if(e=e||"float32",e!=="float32"&&e!=="int32")throw new Ct(`${this.getClassName()} does not support dType ${e}.`);return bp(t,0,a,e,this.seed)}else{let a=Math.sqrt(3*i);return ko(t,-a,a,e,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}};lr.className="VarianceScaling";j.registerClass(lr);var $c=class extends lr{constructor(t){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return lr.className}};$c.className="GlorotUniform";j.registerClass($c);var Dc=class extends lr{constructor(t){super({scale:1,mode:"fanAvg",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return lr.className}};Dc.className="GlorotNormal";j.registerClass(Dc);var Rc=class extends lr{constructor(t){super({scale:2,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return lr.className}};Rc.className="HeNormal";j.registerClass(Rc);var Fc=class extends lr{constructor(t){super({scale:2,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return lr.className}};Fc.className="HeUniform";j.registerClass(Fc);var _c=class extends lr{constructor(t){super({scale:1,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return lr.className}};_c.className="LeCunNormal";j.registerClass(_c);var Oc=class extends lr{constructor(t){super({scale:1,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return lr.className}};Oc.className="LeCunUniform";j.registerClass(Oc);var Op=class extends br{constructor(t){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=t.gain==null?this.DEFAULT_GAIN:t.gain,this.seed=t.seed}apply(t,e){return M(()=>{if(t.length<2)throw new Ct("Shape must be at least 2D.");if(e!=="int32"&&e!=="float32"&&e!==void 0)throw new TypeError(`Unsupported data type ${e}.`);e=e;let o=y.sizeFromShape(t.slice(0,-1)),n=t[t.length-1],s=o*n;s>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${s}) elements: Slowness may result.`);let i=[Math.max(n,o),Math.min(n,o)],a=Ac(i,0,1,e,this.seed),l=LI.qr(a,!1),c=l[0],p=l[1].flatten().stridedSlice([0],[Math.min(n,o)*Math.min(n,o)],[Math.min(n,o)+1]);return c=R(c,p.sign()),o<n&&(c=c.transpose()),R(bt(this.gain),c.reshape(t))})}getConfig(){return{gain:this.gain,seed:this.seed}}};Op.className="Orthogonal";j.registerClass(Op);var IT={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function vT(r,t={}){return on(r,j.SerializationMap.getMap().classNameMap,t,"initializer")}function Jt(r){return Tc(r)}function Ht(r){if(typeof r=="string"){let t=r in IT?IT[r]:r;if(t==="GlorotNormal")return new Dc;if(t==="GlorotUniform")return new $c;if(t==="HeNormal")return new Rc;if(t==="HeUniform")return new Fc;if(t==="LeCunNormal")return new _c;if(t==="LeCunUniform")return new Oc;{let e={};return e.className=t,e.config={},vT(e)}}else return r instanceof br?r:vT(r)}function nd(r){return Array.isArray(r)&&Array.isArray(r[0])}function Lc(r){return r.length===0?[]:Array.isArray(r[0])?r:[r]}function xt(r){let t;if(Array.isArray(r)){if(r.length!==1)throw new O(`Expected Tensor length to be 1; got ${r.length}`);t=r[0]}else t=r;return t}function kt(r){if(Array.isArray(r)&&Array.isArray(r[0])){if(r.length===1)return r=r,r[0];throw new O(`Expected exactly 1 Shape; got ${r.length}`)}else return r}function Pc(r){let t=0;for(let e of r)e.shape.length===0?t+=1:t+=e.shape.reduce((o,n)=>o*n);return t}var TT="Variable",Lp=class{constructor(t,e="float32",o=TT,n=!0,s=null){this.dtype=e??"float32",this.shape=t.shape,this.id=Zh(),o=o??TT,this.originalName=Jh(o),this.name=Qh(this.originalName),this.trainable_=n,this.constraint=s,this.val=Vb(t,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(t){return this.assertNotDisposed(),hB(this.val,t),this.val.id!==t.id&&(this.val.assign(t),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(t){this.trainable_=t,this.val.trainable=t}};function hB(r,t){if(r.shape.toString()!==t.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(r.shape)+" vs. "+JSON.stringify(t.shape))}function Pp(r){return r.map(t=>t.read())}function zc(r){r.forEach(t=>{t[0].write(t[1])})}var Xt=class{constructor(t){this.dtype=t.dtype,this.shape=t.shape,t.shape!=null?this.ndim=t.shape.length:this.ndim=t.ndim,this.maxNDim=t.maxNDim,this.minNDim=t.minNDim,this.axes=t.axes||{}}},cr=class{constructor(t,e,o,n,s,i,a){this.dtype=t,this.shape=e,this.sourceLayer=o,this.inputs=n,this.callArgs=s,this.outputTensorIndex=a,this.id=Zh(),i!=null&&(this.originalName=Jh(i),this.name=Qh(this.originalName)),this.rank=e.length}},dB=0,fs=class{constructor(t,e){this.callArgs=e,this.id=dB++,this.outboundLayer=t.outboundLayer,this.inboundLayers=t.inboundLayers,this.nodeIndices=t.nodeIndices,this.tensorIndices=t.tensorIndices,this.inputTensors=t.inputTensors,this.outputTensors=t.outputTensors,this.inputMasks=t.inputMasks,this.outputMasks=t.outputMasks,this.inputShapes=t.inputShapes,this.outputShapes=t.outputShapes;for(let o of t.inboundLayers)o?.outboundNodes.push(this);t.outboundLayer.inboundNodes.push(this)}getConfig(){let t=[];for(let e of this.inboundLayers)e!=null?t.push(e.name):t.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:t,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}},gB=0,St=class extends j.Serializable{constructor(t={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=gB++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let e=t.name;if(!e){let o=this.getClassName();e=po(o)+"_"+Ni(o)}if(this.name=e,this.trainable_=t.trainable==null?!0:t.trainable,t.inputShape!=null||t.batchInputShape!=null){let o;if(t.batchInputShape!=null)o=t.batchInputShape;else if(t.inputShape!=null){let s=null;t.batchSize!=null&&(s=t.batchSize),o=[s].concat(t.inputShape)}this.batchInputShape=o;let n=t.dtype;n==null&&(n=t.inputDType),n==null&&(n="float32"),this.dtype=n}t.weights!=null?this.initialWeights=t.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(t,e){return t.name+"_ib-"+e.toString()}getNodeAtIndex(t,e){if(this.inboundNodes.length===0)throw new hr(`The layer has never been called and thus has no defined ${e}.`);if(this.inboundNodes.length<=t)throw new O(`Asked to get ${e} at node ${t}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[t]}getInputAt(t){return ze(this.getNodeAtIndex(t,"input").inputTensors)}getOutputAt(t){return ze(this.getNodeAtIndex(t,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Zr(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Zr(`Layer ${this.name} is not connected, no input to return.`);return ze(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Zr(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Zr(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return ze(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(t=>t())}get updates(){return this._updates}get built(){return this._built}set built(t){this._built=t}get trainable(){return this.trainable_}set trainable(t){this._trainableWeights.forEach(e=>e.trainable=t),this.trainable_=t}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(t=>t.trainable):[]}set trainableWeights(t){this._trainableWeights=t}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(t=>!t.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(t){this._nonTrainableWeights=t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(t){let e=Bt(t);if(this.inputSpec==null||this.inputSpec.length===0)return;let o=Bt(this.inputSpec);if(e.length!==o.length)throw new O(`Layer ${this.name} expects ${o.length} inputs, but it received ${e.length} input tensors. Input received: ${t}`);for(let n=0;n<e.length;n++){let s=e[n],i=o[n];if(i==null)continue;let a=s.rank;if(i.ndim!=null&&a!==i.ndim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${a}`);if(i.maxNDim!=null&&a>i.maxNDim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${a}`);if(i.minNDim!=null&&a<i.minNDim)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${a}.`);if(i.dtype!=null&&s.dtype!==i.dtype)throw new O(`Input ${n} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${s.dtype}.`);if(i.axes){let l=s.shape;for(let c in i.axes){let u=Number(c),p=i.axes[c],m=u>=0?l[u]:l[l.length+u];if(p!=null&&[p,null].indexOf(m)===-1)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected axis ${u} of input shape to have value ${p} but got shape ${l}.`)}}if(i.shape!=null)for(let l=0;l<i.shape.length;++l){let c=i.shape[l],u=s.shape[l];if(c!=null&&u!=null&&c!==u)throw new O(`Input ${n} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${s.shape}.`)}}}call(t,e){return t}invokeCallHook(t,e){this._callHook!=null&&this._callHook(t,e)}setCallHook(t){this._callHook=t}clearCallHook(){this._callHook=null}apply(t,e){e=e||{},this.assertNotDisposed();let o=Bt(t),n=bB(t),s=wB(t);if(n===s)throw new O("Arguments to apply() must be all SymbolicTensors or all Tensors");return Do(this.name,()=>{if(!this.built){this.assertInputCompatibility(t);let i=[];for(let a of Bt(t))i.push(a.shape);this.build(ze(i)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&s&&(this._refCount=1)}if(this.assertInputCompatibility(t),s){let i=this.call(t,e);this.supportsMasking&&this.setMaskMetadata(t,i);let a=Bt(i),l=[];for(let c of a)o.indexOf(c)!==-1&&(c=c.clone()),l.push(c);if(i=ze(l),this.activityRegularizer!=null)throw new Ct("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return i}else{let i=xB(t),a=this.computeOutputShape(i),l,c=yB(t);if(this.warnOnIncompatibleInputShape(Array.isArray(t)?i[0]:i),a!=null&&a.length>0&&Array.isArray(a[0])?l=a.map((u,p)=>new cr(c,u,this,Bt(t),e,this.name,p)):l=new cr(c,a,this,Bt(t),e,this.name),this.addInboundNode(t,l,null,null,i,a,e),this._refCount++,this.activityRegularizer!=null)throw new Ct("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return l}})}warnOnIncompatibleInputShape(t){if(this.batchInputShape!=null)if(t.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(t)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let e=!1;this.batchInputShape.forEach((o,n)=>{o!=null&&t[n]!=null&&t[n]!==o&&(e=!0)}),e&&console.warn(`The shape of the input tensor (${JSON.stringify(t)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Zr(`The layer ${this.name} has never been called and thus has no defined output shape.`);let t=[];for(let e of this.inboundNodes){let o=JSON.stringify(e.outputShapes);t.indexOf(o)===-1&&t.push(o)}if(t.length===1){let e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&e.length===1?e[0]:e}else throw new Zr(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new hr(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return Pc(this.weights)}build(t){this.built=!0}getWeights(t=!1){return Pp(t?this.trainableWeights:this.weights)}setWeights(t){M(()=>{let e=this.weights;if(e.length!==t.length)throw new O(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${t.length}, but the layer was expecting ${e.length} weights. Provided weights: ${t}...`);if(e.length===0)return;let o=[],n=Pp(e);for(let s=0;s<n.length;++s){let i=n[s],a=e[s],l=t[s];if(!y.arraysEqual(i.shape,l.shape))throw new O(`Layer weight shape ${i.shape} not compatible with provided weight shape ${l.shape}`);o.push([a,l])}zc(o)})}addWeight(t,e,o,n,s,i,a,l){if(this._addedWeightNames.indexOf(t)!==-1)throw new O(`Duplicate weight name ${t} for layer ${this.name}`);this._addedWeightNames.push(t),o==null&&(o="float32"),this.fastWeightInitDuringBuild&&(n=l!=null?l():Ht("zeros"));let c=n.apply(e,o),u=new Lp(c,o,t,i,a);return c.dispose(),s!=null&&this.addLoss(()=>s.apply(u.read())),i==null&&(i=!0),i?this._trainableWeights.push(u):this._nonTrainableWeights.push(u),u}setFastWeightInitDuringBuild(t){this.fastWeightInitDuringBuild=t}addLoss(t){t==null||Array.isArray(t)&&t.length===0||(t=Bt(t),this._losses!==void 0&&this._losses!==null&&this.losses.push(...t))}computeOutputShape(t){return t}computeMask(t,e){if(!this.supportsMasking){if(e!=null)if(Array.isArray(e))e.forEach(o=>{if(o!=null)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return e}setMaskMetadata(t,e,o){if(!this.supportsMasking)return;let n=this.computeMask(t,o),s=Bt(e),i=Bt(n);if(s.length!==i.length)throw new Error(`${this.name} outputs ${s.length} tensors but ${s.length} masks for those tensors`);for(let a=0;a<s.length;a++)s[a].kerasMask=i[a]}addInboundNode(t,e,o,n,s,i,a=null){let l=Bt(t);e=Bt(e),o=Bt(o),n=Bt(n),s=Lc(s),i=Lc(i);let c=[],u=[],p=[];for(let m of l)c.push(m.sourceLayer),u.push(m.nodeIndex),p.push(m.tensorIndex);new fs({outboundLayer:this,inboundLayers:c,nodeIndices:u,tensorIndices:p,inputTensors:l,outputTensors:e,inputMasks:o,outputMasks:n,inputShapes:s,outputShapes:i},a);for(let m=0;m<e.length;m++)e[m].sourceLayer=this,e[m].nodeIndex=this.inboundNodes.length-1,e[m].tensorIndex=m}getConfig(){let t={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(t.batchInputShape=this.batchInputShape),this.dtype!=null&&(t.dtype=this.dtype),t}disposeWeights(){return this.weights.forEach(t=>t.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let t=0;return--this._refCount===0&&(t=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:t}}};function xB(r){r=Bt(r);let t=[];for(let e of r)t.push(e.shape);return ze(t)}function yB(r){return"float32"}function hw(r,t,e){if((t==null||e!=null&&e>0)&&(t=r.sourceLayer,e=r.nodeIndex),t.inboundNodes.length===0)return[r];{let o=t.inboundNodes[e];if(o.inboundLayers.length===0)return o.inputTensors;{let n=[];for(let s=0;s<o.inboundLayers.length;s++){let i=o.inputTensors[s],a=o.inboundLayers[s],l=o.nodeIndices[s],c=hw(i,a,l);for(let u of c)n.indexOf(u)===-1&&n.push(u)}return n}}}function bB(r){let t=!0;for(let e of Bt(r))if(!(e instanceof cr)){t=!1;break}return t}function wB(r){let t=!0;for(let e of Bt(r))if(e instanceof cr){t=!1;break}return t}var sn=class extends St{constructor(t){if(super({dtype:t.dtype,name:t.name!=null?t.name:Ni("input").toString()}),t.batchSize==null&&(t.batchSize=null),t.sparse==null&&(t.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=t.sparse,t.inputShape!=null&&t.batchInputShape!=null)throw new O("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let e=t.batchInputShape;if(e==null){if(t.inputShape==null)throw new O("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");e=[t.batchSize].concat(t.inputShape)}else if(t.batchSize!=null)throw new O("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");let o=t.dtype||"float32";this.batchInputShape=e,this.dtype=o,this.inputSpec=[{shape:e}];let n=new cr(this.dtype,this.batchInputShape,this,[],{},this.name);n.nodeIndex=0,n.tensorIndex=0,new fs({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[n],outputTensors:[n],inputMasks:[null],outputMasks:[null],inputShapes:[e],outputShapes:[e]})}apply(t,e){throw new O(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}};sn.className="InputLayer";j.registerClass(sn);function dw(r){if(r.batchShape==null&&r.shape==null)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(r.batchShape!=null&&r.shape!=null)throw new O("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=r.batchShape;r.shape!=null&&t==null&&(t=[null].concat(r.shape));let e=r.dtype;return e==null&&(e="float32"),new sn({batchInputShape:t,name:r.name,dtype:e,sparse:r.sparse}).inboundNodes[0].outputTensors[0]}function CB(r,t){if(r.dtype==null||r.dtype===t.dtype)return t;try{return Q(t,r.dtype)}catch{throw new O(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${r.name}' (${r.dtype}).`)}}var an=class r{constructor(t){if(this.id2Value={},this.id2Mask={},this.name2Id={},t instanceof r)for(let e in t.id2Value)this.id2Value[e]=t.id2Value[e],e in t.id2Mask&&(this.id2Mask[e]=t.id2Mask[e]);else{if(t==null)return;for(let e of t)this.add(e.key,e.value)}}add(t,e,o){if(this.id2Value[t.id]==null)this.id2Value[t.id]=CB(t,e),this.name2Id[t.name]=t.id,o!=null&&(this.id2Mask[t.id]=o);else throw new O(`Duplicate key: name=${t.name}, id=${t.id}`);return this}addFeed(t){this.add(t.key,t.value)}hasKey(t){return this.id2Value[t.id]!=null}names(){return Object.keys(this.name2Id)}getValue(t){if(t instanceof cr){if(this.id2Value[t.id]==null)throw new O(`Nonexistent key: ${t.name}`);return this.id2Value[t.id]}else{let e=this.name2Id[t];if(e==null)throw new O(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Value[e]}}getMask(t){if(t instanceof cr){if(this.id2Value[t.id]==null)throw new O(`Nonexistent key: ${t.name}`);return this.id2Mask[t.id]}else{let e=this.name2Id[t];if(e==null)throw new O(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Mask[e]}}disposeMasks(){this.id2Mask!=null&&wt(this.id2Mask)}},sd=new Np,id=new Np;function ET(r){sd?.setMaxEntries(r),id?.setMaxEntries(r)}function Ra(r,t,e,o){let n=e==null?!1:e.training,s=Array.isArray(r),i=s?r:[r],a=i.map(h=>h.name),l=[],c=t.names();for(let h of a)c.indexOf(h)!==-1?l.push(t.getValue(h)):l.push(null);o!=null&&(o.maxNumTensors=-1/0,o.minNumTensors=1/0);let u=a.join(",")+"|"+t.names().sort().join(","),p=sd.get(u),m;if(p==null){let h=SB(i,t);p=h.sorted,m=h.recipientCounts,sd.put(u,p),id.put(u,m)}m={},n||Object.assign(m,id.get(u));let f=new an(t);for(let h=0;h<p.length;++h){if(o!=null){let _=Wu().numTensors;_>o.maxNumTensors&&(o.maxNumTensors=_),_<o.minNumTensors&&(o.minNumTensors=_)}let g=p[h],d=g.sourceLayer;if(d instanceof sn)continue;let x=[],b=[],C=[],w=!1;for(let _ of g.inputs){let L=f.getValue(_),B=f.getMask(_);x.push(L),b.push(B),B!=null&&(w=!0),n||(m[_.name]--,m[_.name]===0&&!t.hasKey(_)&&a.indexOf(_.name)===-1&&!L.isDisposed&&_.sourceLayer.stateful!==!0&&C.push(L))}w&&(e=e||{},e.mask=b[0]);let S=Bt(d.apply(x,e)),E=null;d.supportsMasking&&(E=d.computeMask(x,b));let A=vB(g),$=Array.isArray(A)?A:[A];for(let _=0;_<$.length;++_){f.hasKey($[_])||f.add($[_],S[_],Array.isArray(E)?E[0]:E);let L=a.indexOf($[_].name);L!==-1&&(l[L]=S[_])}n||wt(C)}return f.disposeMasks(),s?l:l[0]}function SB(r,t){y.assert(r!=null&&r.length>0,()=>"Expected at least one fetch, got none");let e=[],o={};if(r.length===1){let n=kT(r[0],t);e=n.sorted,o=n.recipientMap}else{let n=new Set;for(let s of r){let{sorted:i,recipientMap:a}=kT(s,t);for(let l of i)n.has(l.name)||(e.push(l),n.add(l.name));for(let l in a)o[l]==null&&(o[l]=new Set),a[l].forEach(c=>o[l].add(c))}}return{sorted:e,recipientCounts:IB(o)}}function IB(r){let t={};for(let e in r)t[e]=r[e].size;return t}function kT(r,t){let e=new Set,o=[],n={};for(let a of t.names())e.add(a);let s=[],i=[];for(s.push(r);s.length>0;){let a=s[s.length-1];if(e.has(a.name)){s.pop();continue}let l=i[i.length-1]===s.length-1;if(a.inputs.length===0||l)s.pop(),o.push(a),e.add(a.name),l&&i.pop();else{i.push(s.length-1);for(let c of a.inputs)n[c.name]==null&&(n[c.name]=new Set),n[c.name].add(a.name),!e.has(c.name)&&s.push(c)}}return{sorted:o,recipientMap:n}}function vB(r){let t;if(r.sourceLayer.inboundNodes.length===1)t=r.sourceLayer.output;else{let e=null;for(let o=0;o<r.sourceLayer.inboundNodes.length;++o)for(let n of r.sourceLayer.inboundNodes[o].outputTensors)if(n.id===r.id){e=o;break}t=r.sourceLayer.getOutputAt(e)}return t}var NB=z();NB.registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,ET);function gw(r,t){return M(()=>jt(lt(R(r,r),t,!0)))}var Fa=class extends j.Serializable{getConfig(){return{}}},zp=class extends Fa{constructor(t){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return M(()=>{let e=gw(t,this.axis),o=He(e,0,this.maxValue);return R(t,it(o,J(Ee(),e)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}};zp.className="MaxNorm";j.registerClass(zp);var Mp=class extends Fa{constructor(t){super(),this.defaultAxis=0,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return M(()=>it(t,J(Ee(),gw(t,this.axis))))}getConfig(){return{axis:this.axis}}};Mp.className="UnitNorm";j.registerClass(Mp);var Bp=class extends Fa{apply(t){return Pr(t)}};Bp.className="NonNeg";j.registerClass(Bp);var Vp=class extends Fa{constructor(t){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=t.minValue!=null?t.minValue:this.defaultMinValue,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.rate=t.rate!=null?t.rate:this.defaultRate,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return M(()=>{let e=gw(t,this.axis),o=J(R(this.rate,He(e,this.minValue,this.maxValue)),R(1-this.rate,e));return R(t,it(o,J(Ee(),e)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}};Vp.className="MinMaxNorm";j.registerClass(Vp);var AT={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function ce(r){return Tc(r)}function $T(r,t={}){return on(r,j.SerializationMap.getMap().classNameMap,t,"constraint")}function ue(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in AT?AT[r]:r,config:{}};return $T(e)}else return r instanceof Fa?r:$T(r)}async function hs(r){if(r==null)return;let t=[],e=[],o=[];for(let n in r){let s=r[n];if(typeof s!="number"){let i=s;t.push(i.data()),e.push(n),o.push(i)}}if(t.length>0){let n=await Promise.all(t);for(let s=0;s<n.length;++s)r[e[s]]=n[s][0];wt(o)}}function ad(r){if(r!=null)for(let t in r){let e=r[t];typeof e!="number"&&e.dispose()}}var DT;(function(r){r[r.SILENT=0]="SILENT",r[r.VERBOSE=1]="VERBOSE"})(DT||(DT={}));var EB=125,ki=class{constructor(){this.validationData=null}setParams(t){this.params=t}async onEpochBegin(t,e){}async onEpochEnd(t,e){}async onBatchBegin(t,e){}async onBatchEnd(t,e){}async onTrainBegin(t){}async onTrainEnd(t){}setModel(t){}},ld=class{constructor(t,e=10){t==null&&(t=[]),this.callbacks=t,this.queueLength=e}append(t){this.callbacks.push(t)}setParams(t){for(let e of this.callbacks)e.setParams(t)}setModel(t){for(let e of this.callbacks)e.setModel(t)}async onEpochBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochBegin(t,e)}async onEpochEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochEnd(t,e)}async onBatchBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchBegin(t,e)}async onBatchEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchEnd(t,e)}async onTrainBegin(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainBegin(t)}async onTrainEnd(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainEnd(t)}},xw=class extends ki{constructor(){super()}async onEpochBegin(t){this.seen=0,this.totals={}}async onBatchEnd(t,e){e==null&&(e={});let o=e.size==null?0:e.size;this.seen+=o;for(let n in e){let s=e[n];if(typeof s=="number")this.totals.hasOwnProperty(n)||(this.totals[n]=0),this.totals[n]=this.totals[n]+s*o;else{let i;n in this.totals?i=this.totals[n]:this.totals[n]=0;let a=M(()=>J(this.totals[n],R(s,o)));this.totals[n]=a,i?.dispose()}}}async onEpochEnd(t,e){if(e!=null)for(let o of this.params.metrics)this.totals[o]!=null&&(typeof this.totals[o]=="number"?e[o]=this.totals[o]/this.seen:M(()=>{let n=R(it(1,this.seen),this.totals[o]);e[o]=n,this.totals[o].dispose(),Fe(e[o])}))}},cd=class extends ki{async onTrainBegin(t){this.epoch=[],this.history={}}async onEpochEnd(t,e){e==null&&(e={}),this.epoch.push(t);for(let o in e)this.history[o]==null&&(this.history[o]=[]),this.history[o].push(e[o])}async syncData(){let t=[],e=[],o=[];for(let s in this.history){let i=this.history[s];for(let a=0;a<i.length;++a)if(typeof i[a]!="number"){let l=i[a];t.push(l.data()),e.push(s),o.push(a)}}let n=await Promise.all(t);for(let s=0;s<n.length;++s)this.history[e[s]][o[s]].dispose(),this.history[e[s]][o[s]]=n[s][0]}},ud=class extends ki{constructor(t,e){if(super(),this.currentEpoch=0,this.nowFunc=t.nowFunc,this.nextFrameFunc=t.nextFrameFunc||vp,this.yieldEvery=e||"auto",this.yieldEvery==="auto"&&(this.yieldEvery=EB),this.yieldEvery==="never"&&t.onYield!=null)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");y.isNumber(this.yieldEvery)&&(this.maybeWait=sT(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=t.onTrainBegin,this.trainEnd=t.onTrainEnd,this.epochBegin=t.onEpochBegin,this.epochEnd=t.onEpochEnd,this.batchBegin=t.onBatchBegin,this.batchEnd=t.onBatchEnd,this.yield=t.onYield}async maybeWait(t,e,o){let n=[];this.yield!=null&&(await hs(o),n.push(this.yield(t,e,o))),n.push(this.nextFrameFunc()),await Promise.all(n)}async onEpochBegin(t,e){this.currentEpoch=t,this.epochBegin!=null&&(await hs(e),await this.epochBegin(t,e))}async onEpochEnd(t,e){let o=[];this.epochEnd!=null&&(await hs(e),o.push(this.epochEnd(t,e))),this.yieldEvery==="epoch"&&o.push(this.nextFrameFunc()),await Promise.all(o)}async onBatchBegin(t,e){this.batchBegin!=null&&(await hs(e),await this.batchBegin(t,e))}async onBatchEnd(t,e){let o=[];this.batchEnd!=null&&(await hs(e),o.push(this.batchEnd(t,e))),this.yieldEvery==="batch"?o.push(this.nextFrameFunc()):y.isNumber(this.yieldEvery)&&o.push(this.maybeWait(this.currentEpoch,t,e)),await Promise.all(o)}async onTrainBegin(t){this.trainBegin!=null&&(await hs(t),await this.trainBegin(t))}async onTrainEnd(t){this.trainEnd!=null&&(await hs(t),await this.trainEnd(t))}};function pd(r,t){return r==null&&(r={}),r instanceof ki?[r]:Array.isArray(r)&&r[0]instanceof ki?r:Bt(r).map(o=>new ud(o,t))}var Gp=class r{constructor(){}static registerCallbackConstructor(t,e){y.assert(t>=0&&Number.isInteger(t),()=>`Verbosity level is expected to be an integer >= 0, but got ${t}`),r.checkForDuplicate(e),r.constructors[t]==null&&(r.constructors[t]=[]),r.constructors[t].push(e)}static checkForDuplicate(t){for(let e in r.constructors)r.constructors[+e].forEach(n=>{if(n===t)throw new O("Duplicate callback constructor.")})}static clear(){r.constructors={}}static createCallbacks(t){let e=[];for(let o in r.constructors){let n=+o;t>=n&&e.push(...r.constructors[n])}return e.map(o=>new o)}};Gp.constructors={};function md(r,t,e,o,n,s,i,a,l){let c=new cd,u=[new xw,...Gp.createCallbacks(t)];r!=null&&u.push(...r),u.push(c);let p=new ld(u);return p.setParams({epochs:e,initialEpoch:o,samples:n,steps:s,batchSize:i,verbose:t,doValidation:a,metrics:l}),{callbackList:p,history:c}}function Ir(r,t={},e=!1){return on(r,j.SerializationMap.getMap().classNameMap,t,"layer",e)}function Wp(r,t){return M(()=>{r.dtype!=="float32"&&(r=Q(r,"float32"));let e=lt($a(r),t,!0),o=ss(e.shape,Ee()),n=jt(Lr(e,o));return it(r,n)})}function _a(r,t){return M(()=>oe($a(ut(t,r)),-1))}function Hp(r,t){return M(()=>oe(Te(ut(t,r)),-1))}function Kp(r,t){return M(()=>{let e=ut(r,t),o=He(Te(r),Ee(),Number.MAX_VALUE),n=Te(it(e,o));return R(100,oe(n,-1))})}function AB(r,t){return M(()=>{let e=He(t,Ee(),Number.MAX_VALUE),o=mr(J(1,e)),n=He(r,Ee(),Number.MAX_VALUE),s=mr(J(1,n));return oe($a(ut(o,s)),-1)})}function $B(r,t){return M(()=>{let e=Lr(0,ut(1,R(r,t)));return oe($a(e),-1)})}function DB(r,t){return M(()=>{let e=Lr(0,ut(1,R(r,t)));return oe(e,-1)})}function RB(r,t){return M(()=>{let e=lt(R(r,t),-1),o=Ke(R(ut(1,r),t),-1);return Lr(0,J(1,ut(o,e)))})}function FB(r,t){return M(()=>{let e=Math.log(2),o=ut(t,r),n=ut(J(o,tn(R(-2,o))),e);return oe(n,-1)})}function Oa(r,t,e=!1){return M(()=>{if(e)t=Ca(t);else{let o=lt(t,t.shape.length-1,!0);t=it(t,o)}return t=He(t,Ee(),1-Ee()),Lt(lt(R(Q(r,"float32"),mr(t)),t.shape.length-1))})}function Mc(r,t,e=!1){return M(()=>{let o=Q(ls(gT(r)),"int32");t=He(t,Ee(),1-Ee());let n=t.shape,s=F(pc(o,n[n.length-1]),n);return Oa(s,t,e)})}function _B(r,t){if(!y.arraysEqual(r.shape,t.shape))throw new O(`logits and labels must have the same shape, but got shapes ${JSON.stringify(r.shape)} and ${JSON.stringify(t.shape)}`);return M(()=>{let e=Pr(t),o=Lt(Te(t));return J(ut(e,R(t,r)),np(Oe(o)))})}function Bc(r,t){return M(()=>{let e;return e=He(t,Ee(),1-Ee()),e=mr(it(e,ut(1,e))),oe(_B(r,e),-1)})}function OB(r,t){return M(()=>{let e=He(r,Ee(),1),o=He(t,Ee(),1);return lt(R(r,mr(it(e,o))),-1)})}function LB(r,t){return M(()=>{let e=mr(J(Ee(),t));return oe(ut(t,R(r,e)),-1)})}function fd(r,t){return M(()=>{let e=Wp(r,-1),o=Wp(t,-1),n=R(e,o);return Lt(lt(n,-1))})}var Up={meanSquaredError:_a,meanAbsoluteError:Hp,meanAbsolutePercentageError:Kp,meanSquaredLogarithmicError:AB,squaredHinge:$B,hinge:DB,categoricalHinge:RB,logcosh:FB,categoricalCrossentropy:Oa,sparseCategoricalCrossentropy:Mc,binaryCrossentropy:Bc,kullbackLeiblerDivergence:OB,poisson:LB,cosineProximity:fd};function hd(r){if(typeof r=="string"){if(r in Up)return Up[r];let t=`Unknown loss ${r}`;throw r.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${r}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new O(t)}else return r}function gd(r,t){return M(()=>{let e=R(.5,Le(t)),o=ar(de(t,e),r.dtype);return oe(pr(r,o),-1)})}function xd(r,t){return M(()=>ar(pr(os(r,-1),os(t,-1)),"float32"))}function PB(r,t){return M(()=>Q(lt(sr(pr(r,1),pr(t,1))),"float32"))}function zB(r,t){return M(()=>Q(lt(sr(pr(r,0),pr(t,1))),"float32"))}function FT(r,t){return M(()=>{let e=PB(r,t),o=zB(r,t),n=J(e,o);return Q(te(de(n,0),it(e,n),0),"float32")})}function yw(r,t){return Bc(r,t)}function bw(r,t){return r.rank===t.rank&&(r=Eo(r,[r.rank-1])),t=os(t,-1),t.dtype!==r.dtype&&(t=Q(t,r.dtype)),Q(pr(r,t),"float32")}var MB=_a,BB=_a,VB=Hp,GB=Hp,WB=Kp,UB=Kp,yd=Oa,HB=fd,ww=Mc,dd={binaryAccuracy:gd,categoricalAccuracy:xd,precision:FT,categoricalCrossentropy:yd,sparseCategoricalCrossentropy:ww,mse:MB,MSE:BB,mae:VB,MAE:GB,mape:WB,MAPE:UB,cosine:HB};function _T(r){if(typeof r=="string"&&r in dd)return dd[r];if(typeof r!="string"&&r!=null)return r;throw new O(`Unknown metric ${r}`)}function qp(r){if(Jr(r!==null,`Unknown LossOrMetricFn ${r}`),typeof r=="string")return r;{let t;for(let e of Object.keys(Up))if(Up[e]===r){t=e;break}if(t!==void 0)return t;for(let e of Object.keys(dd))if(dd[e]===r){t=e;break}return t!==void 0?t:r.name}}function LT(r){let t={Adagrad:()=>Ea.adagrad(.01),Adadelta:()=>Ea.adadelta(1,.95,Ee()),Adam:()=>Ea.adam(.001,.9,.999,Ee()),Adamax:()=>Ea.adamax(.002,.9,.999,Ee(),0),RMSProp:()=>Ea.rmsprop(.001,.9,0,Ee()),SGD:()=>Ea.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,r in t)return t[r]();throw new O(`Unknown Optimizer ${r}`)}function Sw(r,t,e=!1){if(r==null||typeof r!="object"||Object.getPrototypeOf(r)!==Object.prototype||!Cw(r))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(e){let o=JSON.stringify(r);o.length>1048576&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${o.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= 1048576.`)}}function Cw(r){if(r===null)return!0;if(typeof r=="object")if(Object.getPrototypeOf(r)===Object.prototype){let t=Object.keys(r);for(let e of t)if(typeof e!="string"||!Cw(r[e]))return!1;return!0}else if(Array.isArray(r)){for(let t of r)if(!Cw(t))return!1;return!0}else return!1;else{let t=typeof r;return t==="string"||t==="number"||t==="boolean"}}function PT(r,t,e,o=console.log){let n=jB(r),s=["Layer (type)","Input Shape","Output shape","Param #"];n?(t=t||90,e=e||[.32,.61,.89,1]):(t=t||115,e=e||[.24,.48,.7,.8,1]),e[e.length-1]<=1&&(e=e.map(u=>Math.floor(t*u)));let i;if(!n){s.push("Receives inputs"),i=[];for(let u in r.nodesByDepth)i.push(...r.nodesByDepth[u])}o("_".repeat(t)),bd(s,e,o),o("=".repeat(t));let a=r.layers;for(let u=0;u<a.length;++u)n?XB(a[u],e,o):YB(a[u],e,i,o),o((u===a.length-1?"=":"_").repeat(t));r.checkTrainableWeightsConsistency();let l=qB(r),c=Pc(r.nonTrainableWeights);o(`Total params: ${l+c}`),o(`Trainable params: ${l}`),o(`Non-trainable params: ${c}`),o("_".repeat(t))}function qB(r){let t;return r.collectedTrainableWeights!=null?t=Pc(r.collectedTrainableWeights):t=Pc(r.trainableWeights),t}function jB(r){let t=!0,e=[],o=[];for(let n in r.nodesByDepth)e.push(r.nodesByDepth[n]);for(let n of e){if(n.length>1||n.length===1&&n[0].inboundLayers.length>1){t=!1;break}o.push(...n)}if(t)for(let n of r.layers){let s=!1;for(let i of n.inboundNodes)if(o.indexOf(i)!==-1)if(s){t=!1;break}else s=!0;if(!t)break}return t}function bd(r,t,e=console.log){let o="";for(let n=0;n<r.length;++n)n>0&&(o=o.slice(0,o.length-1)+" "),o+=r[n],o=o.slice(0,t[n]),o+=" ".repeat(t[n]-o.length);e(o)}function XB(r,t,e){let o,n;try{n=r.inboundNodes.map(l=>JSON.stringify(l.inputShapes)).join(",")}catch{n="multiple"}try{o=JSON.stringify(r.outputShape)}catch{o="multiple"}let s=r.name,i=r.getClassName(),a=[`${s} (${i})`,n,o,r.countParams().toString()];bd(a,t,e)}function YB(r,t,e,o){let n,s;try{s=r.inboundNodes.map(p=>JSON.stringify(p.inputShapes)).join(",")}catch{s="multiple"}try{n=JSON.stringify(r.outputShape)}catch{n="multiple"}let i=[];for(let p of r.inboundNodes)if(!(e!=null&&e.length>0&&e.indexOf(p)===-1))for(let m=0;m<p.inboundLayers.length;++m){let f=p.inboundLayers[m].name,h=p.nodeIndices[m],g=p.tensorIndices[m];i.push(`${f}[${h}][${g}]`)}let a=r.name,l=r.getClassName(),c=i.length===0?"":i[0],u=[`${a} (${l})`,s,n,r.countParams().toString(),c];bd(u,t,o);for(let p=1;p<i.length;++p)bd(["","","","",i[p]],t,o)}function zT(r,t,e){return(r==="inboundNodes"||r==="outputLayers"||r==="inputLayers")&&t===0&&typeof e=="string"}function Vc(r,t){if(r===null)return null;if(typeof r=="string")return us(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];zT(t,n,s)?e.push(s):e.push(Vc(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o];if(o==="name"&&typeof n=="string")e[o]=n;else{let s=us(o);e[s]=Vc(n,s)}}return e}}function wd(r,t){if(r==null)return null;if(typeof r=="string")return po(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];zT(t,n,s)?e.push(s):e.push(wd(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o],s=po(o);(o==="name"||o==="className")&&typeof n=="string"?e[s]=n:e[s]=wd(n,o)}return e}}var Gc="4.22.0";var ZB=r=>{let t=Object.keys(r);if(t.length===0)return!1;let e=t[0].split("/");return!isNaN(parseInt(e[e.length-1],10))},Cd=class r extends St{constructor(t){if(super({}),this.containerNodes=new Set,this.name=t.name,this.name==null){let b=this.getClassName().toLowerCase();this.name=Ni(b)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(t.inputs)?this.inputs=t.inputs.slice():this.inputs=[t.inputs],Array.isArray(t.outputs)?this.outputs=t.outputs.slice():this.outputs=[t.outputs],mo(this.inputs).length!==this.inputs.length)throw new O(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(b=>b.name)}`);mo(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(b=>b.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(let b of this.outputs){let C=b.sourceLayer,w=b.nodeIndex,S=b.tensorIndex;this.outputLayers.push(C),this.outputLayersNodeIndices.push(w),this.outputLayersTensorIndices.push(S)}for(let b of this.inputs){let C=b.sourceLayer,w=b.nodeIndex,S=b.tensorIndex;Jr(w===0,"input layer has >1 nodes"),Jr(S===0,"input layer has >1 tensors"),this.inputLayers.push(C),this.inputLayersNodeIndices.push(w),this.inputLayersTensorIndices.push(S)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let b=0;b<this.inputLayers.length;b++){let C=this.inputLayers[b];if(!(C instanceof sn))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${t.inputs}. Input ${b} (0-based) originates from layer type ${C.getClassName()}.`);this.inputNames.push(C.name),this.feedInputShapes.push(C.batchInputShape),this.feedInputNames.push(C.name)}for(let b of this.outputLayers)this.outputNames.push(b.name);this.internalInputShapes=this.inputs.map(b=>b.shape),this.internalOutputShapes=this.outputs.map(b=>b.shape);let e={},o={},n={},s={},i={},a=[],l=(b,C,w,S,E,A)=>{(S==null||E==null||A==null)&&(S=b.sourceLayer,E=b.nodeIndex,A=b.tensorIndex);let $=S.inboundNodes[E];if(w.indexOf($)!==-1)throw new hr(`The tensor ${b.name} at layer "${S.name}" is part of a cycle.`);if(C.indexOf($)!==-1)return;this.containerNodes.add(r.nodeKey(S,E)),S.id in i||(i[S.id]=Object.keys(i).length),w.indexOf($)===-1&&w.push($);let _=$.inboundLayers.length;for(let L=0;L<_;L++){let B=$.inputTensors[L],W=$.inboundLayers[L],H=$.nodeIndices[L],K=$.tensorIndices[L];l(B,C,w,W,H,K)}for(C.push($);w.indexOf($)>=0;)w.splice(w.indexOf($),1);a.push($)},c=[],u=[];for(let b of this.outputs)l(b,c,u);let p=a.slice().reverse();for(let b of p){o[b.id]=b,b.id in e||(e[b.id]=0);let C=e[b.id],w=n[b.outboundLayer.id]==null?0:n[b.outboundLayer.id];C=Math.max(C,w),n[b.outboundLayer.id]=C,s[b.outboundLayer.id]=b.outboundLayer,e[b.id]=C;for(let S=0;S<b.inboundLayers.length;S++){let E=b.inboundLayers[S],A=b.nodeIndices[S],$=E.inboundNodes[A],_=e[$.id]==null?0:e[$.id];e[$.id]=Math.max(C+1,_),o[$.id]=$}}let m={};for(let b in e){let C=e[b];C in m||(m[C]=[]),m[C].push(o[b])}let f={};for(let b in n){let C=n[b];C in f||(f[C]=[]),f[C].push(s[b])}let h=Object.keys(f).map(b=>parseInt(b,10)).sort(Tp);this.layers=[];for(let b of h){let C=f[b];C.sort((w,S)=>{let E=i[w.id],A=i[S.id];return E<A?-1:E>A?1:0});for(let w of C)w instanceof r&&this.internalContainerRefs.push(w),this.layers.push(w)}this.layersByDepth=f,h=Object.keys(m).map(b=>parseInt(b,10)).sort(Tp);let g=this.inputs.slice(),d=[];for(let b of h)for(let C of m[b]){let w=C.outboundLayer;if(w!=null){for(let S of C.inputTensors)if(g.indexOf(S)===-1)throw new hr(`Graph disconnected: cannot obtain value for tensor ${S} at layer "${w.name}". The following previous layers were accessed without issue: ${d}`);for(let S of C.outputTensors)g.push(S);d.push(w.name)}}this.nodesByDepth=m;let x=this.layers.map(b=>b.name);for(let b of x){let C=x.filter(w=>w===b).length;if(C!==1)throw new hr(`The name "${b}" is used ${C} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(x))}this.outboundNodes=[],this.inboundNodes=[],new fs({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(b=>null),outputMasks:this.outputs.map(b=>null),inputShapes:this.inputs.map(b=>b.shape),outputShapes:this.outputs.map(b=>b.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();let t={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(let e of this.layers)t.numDisposedVariables+=e.dispose().numDisposedVariables;for(let e of this.internalContainerRefs)t.numDisposedVariables+=e.dispose().numDisposedVariables}return t.refCountAfterDispose=this._refCount,t}get trainable(){return this.trainable_}set trainable(t){this.layers.forEach(e=>{e._trainableWeights.forEach(o=>o.trainable=t)}),this.trainable_=t}get trainableWeights(){if(this._trainableWeights.length>0)throw new O("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let t=[];for(let e of this.layers)t=t.concat(e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.layers)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.layers)e.push(...o.trainableWeights);return e.concat(t)}return t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(t,e=!0){let o={},n=0,s=ZB(t);s&&this.parseWeights(t);for(let a of this.layers)for(let[l,c]of a.weights.entries()){let u=s?`${c.name.split("/").slice(0,-1).join("/")+"/"}${l}`:c.originalName;if(o[u]!=null)throw new O(`Duplicate weight name: ${u}`);o[u]=c,n++}let i=[];for(let a in t){let l=a;if(o[a]==null){let c=a.split("/");l=c.slice(0,-2).concat([c[c.length-1]]).join("/")}if(o[l]!=null)i.push([o[l],t[a]]);else if(e)throw new O(`Provided weight data has no target variable: ${a}`);delete o[l]}if(e){let a=[];for(let l in o)a.push(l);if(a.length>0)throw new O(`${a.length} of ${n} weights are not set: ${a}`)}zc(i)}parseWeights(t){for(let e in Object.keys(t)){let o=e.split("/"),n=["vars","layer_checkpoint_dependencies"],s=o.map(i=>i.startsWith("_")?i.slice(1):i).filter(i=>!n.includes(i)).join("/");s!==e&&(t[s]=t[e],delete t[e])}}updatedConfig(){let t=this.getConfig(),e={};return e.className=this.getClassName(),e.config=t,e.kerasVersion=`tfjs-layers ${Gc}`,e.backend="TensorFlow.js",e}toJSON(t,e=!0){let o=wd(this.updatedConfig());return e?JSON.stringify(o):o}call(t,e){return M(()=>{t=Bt(t);let o=new an;for(let n=0;n<this.inputs.length;++n)o.add(this.inputs[n],t[n]);return Ra(this.outputs,o,e)})}computeMask(t,e){return M(()=>{t=Bt(t);let o;return e==null?o=uo(null,t.length):o=Bt(e),this.runInternalGraph(t,o)[1]})}computeOutputShape(t){let e=Lc(t);if(e.length!==this.inputLayers.length)throw new O(`Invalid inputShape argument ${t}: model has ${this.inputLayers.length} tensor inputs.`);let o={};for(let a=0;a<e.length;a++){let l=this.inputLayers[a],c=e[a],u=l.name+"_0_0";o[u]=c}let n=Object.keys(this.nodesByDepth).map(a=>parseInt(a,10)).sort(Tp);if(n.length>1)for(let a of n){let l=this.nodesByDepth[a];for(let c of l){let u=c.outboundLayer;if(this.inputLayers.map(g=>g.id).indexOf(u.id)!==-1)continue;let p=[];for(let g=0;g<c.inboundLayers.length;g++){let d=c.inboundLayers[g],x=c.nodeIndices[g],b=c.tensorIndices[g],C=`${d.name}_${x}_${b}`,w=o[C];p.push(w)}let m=u.computeOutputShape(ze(p)),f=Lc(m),h=u.inboundNodes.indexOf(c);for(let g=0;g<f.length;g++){let d=`${u.name}_${h}_${g}`;o[d]=f[g]}}}let s=[],i=[];for(let a=0;a<this.outputLayers.length;a++){let l=this.outputLayers[a],c=this.outputLayersNodeIndices[a],u=this.outputLayersTensorIndices[a],p=`${l.name}_${c}_${u}`;i.push(p)}for(let a=0;a<i.length;a++){let l=i[a];Jr(l in o),s.push(o[l])}return ze(s)}runInternalGraph(t,e){e==null&&(e=uo(null,t.length));let o={};for(let l=0;l<this.inputs.length;++l){let c=this.inputs[l],u=t[l],p=e[l];o[c.id]=[u,p]}let n=Object.keys(this.nodesByDepth).map(l=>parseInt(l,10)).sort(Tp);for(let l of n){let c=this.nodesByDepth[l];for(let u of c){let p=u.outboundLayer,m=u.inputTensors,f=u.outputTensors,h=new Array;for(let g of m)g.id in o&&h.push(o[g.id]);if(h.length===m.length){let g={},d,x,b,C;if(u.callArgs!=null&&(g=u.callArgs),h.length===1){let[w,S]=h[0];g.mask==null&&(g.mask=S),b=Bt(p.call(w,g)),C=Bt(p.computeMask(w,S)),d=[w],x=[S]}else d=h.map(w=>w[0]),x=h.map(w=>w[1]),g.mask==null&&(g.mask=x),b=Bt(p.call(d,g)),C=Bt(p.computeMask(d,x));if(p.activityRegularizer)throw new Ct("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let w=0;w<f.length;++w){let S=f[w],E=b[w],A=C[w];o[S.id]=[E,A]}}}}let s=[],i=[],a=[];for(let l of this.outputs){Jr(l.id in o,`Could not compute output ${l.name} : ${l.id}`);let[c,u]=o[l.id];a.push(c.shape),s.push(c),i.push(u)}return[s,i,a]}buildNodeConversionMap(t){let e={},o;for(let n of this.layers){o=n instanceof r?1:0;for(let s=0;s<n.inboundNodes.length;s++){let i=r.nodeKey(n,s);this.containerNodes.has(i)&&(e[i]=o,o+=1)}}return e}getLayer(t,e){if(e!=null)return this.findLayer(e);if(t==null)throw new O("Provide either a layer name or layer index");if(typeof t=="number")return this.findLayer(t);for(let o of this.layers)if(o.name===t)return o;throw new O(`No such layer: ${t}`)}findLayer(t){if(this.layers.length<=t)throw new O(`Was asked to retrieve layer at index ${t}, but model only has ${this.layers.length} layer(s).`);return this.layers[t]}calculateLosses(){return M(()=>{let t=[];for(let e of this.layers)for(let o=0;o<e.inboundNodes.length;++o){let n=r.nodeKey(e,o);this.containerNodes.has(n)&&t.push(...e.calculateLosses())}return t})}getConfig(){let t={name:this.name},e=this.buildNodeConversionMap(this.layers),o=[];for(let i of this.layers){let a=i.getClassName(),l=i.getConfig(),c=[];for(let p=0;p<i.inboundNodes.length;p++){let m=i.inboundNodes[p],f=r.nodeKey(i,p),h={};if(this.containerNodes.has(f)){if(m.callArgs)try{JSON.stringify(m.callArgs),h=m.callArgs}catch{console.warn(`Layer ${i.name} was passed non-serializable keyword arguments: ${m.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),h={}}if(m.inboundLayers.length>0){let g=[];for(let d=0;d<m.inboundLayers.length;d++){let x=m.inboundLayers[d],b=m.nodeIndices[d],C=m.tensorIndices[d],w=r.nodeKey(x,b),S=e[w];S==null&&(S=0),g.push([x.name,S,C,h])}c.push(g)}}}let u={};u.name=i.name,u.className=a,u.config=l,u.inboundNodes=c,o.push(u)}t.layers=o;let n=[];for(let i=0;i<this.inputLayers.length;i++){let a=this.inputLayers[i],l=this.inputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.inputLayersTensorIndices[i];n.push([a.name,u,p])}t.inputLayers=n;let s=[];for(let i=0;i<this.outputLayers.length;i++){let a=this.outputLayers[i],l=this.outputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.outputLayersTensorIndices[i];s.push([a.name,u,p])}return t.outputLayers=s,t}static fromConfig(t,e,o={},n=!1){let s={},i={};function a(d,x){d.name in i?i[d.name].push(x):i[d.name]=[x]}function l(d,x){let b=[],C;for(let w of x){let S=w[0],E=w[1],A=w[2];if(C=w[3]==null?{}:w[3],!(S in s)){a(d,x);return}let $=s[S];if($.inboundNodes.length<=E){a(d,x);return}let _=$.inboundNodes[E];b.push(_.outputTensors[A])}b.length>0&&d.apply(ze(b),C)}function c(d){let x=d.name,b=Ir(d,e.customObjects!=null?e.customObjects:{});b.setFastWeightInitDuringBuild(n),s[x]=b,d.inboundNodes.forEach(w=>{if(!(w instanceof Array))throw new O(`Corrupted configuration, expected array for nodeData: ${w}`);a(b,w)})}let u=e.name,p=e.layers;for(let d of p)c(d);for(;!oT(i);)for(let d of p){let x=s[d.name];if(x.name in i){let b=i[x.name];delete i[x.name];for(let C of b)l(x,C)}}let m=[],f=[],h=e.inputLayers;for(let d of h){let x=d[0],b=d[1],C=d[2];Jr(x in s);let S=s[x].inboundNodes[b].outputTensors;m.push(S[C])}let g=e.outputLayers;for(let d of g){let x=d[0],b=d[1],C=d[2];Jr(x in s);let S=s[x].inboundNodes[b].outputTensors;f.push(S[C])}return new t({inputs:m,outputs:f,name:u})}get stateful(){if(this._stateful)throw new O("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(let t of this.layers)if(t.stateful)return!0;return!1}resetStates(){M(()=>{this.layers.forEach(t=>{t.stateful&&t.resetStates()})})}};function JB(r,t,e){let o=t.length;if(r==null||Array.isArray(r)&&r.length===0)return t.map(n=>null);if(o===1)return Array.isArray(r)&&r.length===1?r:typeof r=="object"&&t[0]in r?[r[t[0]]]:[r];if(Array.isArray(r)){if(r.length!==o)throw new Error(`Provided ${e} is an array of ${r.length} element(s), but the model has ${o} outputs. Make sure a set of weights is provided for each model output.`);return r}else if(typeof r=="object"&&Object.keys(r).length>0&&typeof r[Object.keys(r)[0]]=="object"){let n=[];return t.forEach(s=>{s in r?n.push(r[s]):n.push(null)}),n}else throw new Error(`The model has multiple (${o}) outputs, so ${e} must be either an array with ${o} elements or an object with ${t} keys. Provided ${e} not understood: ${JSON.stringify(r)}`)}function Sd(r,t){return JB(r,t,"classWeight")}async function Id(r,t,e,o){if(t!=null||o!=null)throw new Error("Support sampleWeight is not implemented yet");if(e!=null){let n=M(()=>{if(r.shape.length===1)return Fr(r);if(r.shape.length===2){if(r.shape[1]>1)return os(r,1);if(r.shape[1]===1)return F(r,[r.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${r.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}else throw new Error(`Unexpected rank of target (y) tensor (${r.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),s=Array.from(await n.data());wt(n);let i=[];return s.forEach(a=>{if(e[a]==null)throw new Error(`classWeight must contain all classes in the training data. The class ${a} exists in the data but not in classWeight`);i.push(e[a])}),Ie(i,"float32")}else return null}function MT(r,t){return R(r,t)}var QB=32;function GT(r,t){let e,o,n=t;e=n.xs,o=n.ys,y.assert(e!=null&&o!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);let s=BT("input",r.inputNames,e),i=BT("output",r.outputNames,o),a=s[0].shape[0];y.assert(s.length===r.inputs.length,()=>`LayersModel has ${r.inputs.length} inputs, but the dataset provides ${s.length} inputs.  (Expected input keys: ${JSON.stringify(r.inputNames)})`),y.assert(i.length===r.outputs.length,()=>`LayersModel has ${r.outputs.length} outputs, but the dataset provides ${i.length} outputs.  (Expected output keys: ${JSON.stringify(r.outputNames)})`);for(let l=0;l<s.length;l++)y.assert(s[l].shape[0]===a,()=>`Batch size mismatch: input ${r.inputNames[l]} has ${s[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);for(let l=0;l<i.length;l++)y.assert(i[l].shape[0]===a,()=>`Batch size mismatch: output ${r.outputNames[l]} has ${i[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);return{xs:s,ys:i}}function BT(r,t,e){if(e instanceof _t)return[e];if(Array.isArray(e))return y.assert(e.length===t.length,()=>`Received an array of ${e.length} Tensors, but expected ${t.length} to match the ${r} keys ${t}.`),e;{let o=[];for(let n of t){if(e[n]==null)throw new O(`The feature data generated by the dataset lacks the required ${r} key '${n}'.`);o.push(e[n])}return o}}function tV(r){if(r.length===3)throw new Ct("Validation with sample weights is not implemented yet.");return{xs:r[0],ys:r[1]}}async function WT(r,t,e){let o=e.batchesPerEpoch!=null;if(y.assert(r.optimizer!=null,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),y.assert(e!=null,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),y.assert(e.epochs!=null&&e.epochs>0&&Number.isInteger(e.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${e.epochs}`),y.assert(!o||e.batchesPerEpoch>0&&Number.isInteger(e.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${e.batchesPerEpoch}`),y.assert(e.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),r.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");r.isTraining=!0;try{let n=e.validationData!=null,s,i;if(n)if(VT(e.validationData))y.assert(e.validationBatches==null||e.validationBatches>0&&Number.isInteger(e.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${e.validationBatches}`);else{let d=tV(e.validationData);s=d.xs,i=d.ys}let a=r.makeTrainFunction(),l=r.getDedupedMetricsNames(),c;n?c=l.slice().concat(l.map(d=>"val_"+d)):c=l.slice();let u=pd(e.callbacks,e.yieldEvery),p=e.verbose==null?1:e.verbose,{callbackList:m,history:f}=md(u,p,e.epochs,null,null,eV(t,e),null,n,c);m.setModel(r),r.history=f,await m.onTrainBegin(),r.stopTraining_=!1;let h=e.initialEpoch==null?0:e.initialEpoch,g=await t.iterator();for(;h<e.epochs;){let d={};await m.onEpochBegin(h);let x=0,b=0;for(o||(g=await t.iterator());!o||x<e.batchesPerEpoch;){let C=await g.next();if(o&&C.done){console.warn(`You provided \`batchesPerEpoch\` as ${e.batchesPerEpoch}, but your dataset iterator ran out of data after ${x} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${e.batchesPerEpoch*e.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(C.value!=null){let{xs:w,ys:S}=GT(r,C.value),E={};E.batch=b,E.size=w[0].shape[0],await m.onBatchBegin(b,E);let A=[];if(e.classWeight!=null){let L=Sd(e.classWeight,r.outputNames);for(let B=0;B<L.length;++B)A.push(await Id(S[B],null,L[B]))}let $=w.concat(S).concat(A),_=a($);wt($);for(let L=0;L<l.length;++L){let B=l[L],W=_[L];E[B]=W,Fe(W)}await m.onBatchEnd(b,E),ad(E),b++,x++}if(o?x>=e.batchesPerEpoch:C.done){if(n){let w;VT(e.validationData)?w=Bt(await r.evaluateDataset(e.validationData,{batches:e.validationBatches})):w=Bt(r.evaluate(s,i,{batchSize:e.validationBatchSize==null?QB:e.validationBatchSize,verbose:0}));for(let S=0;S<r.metricsNames.length;++S)d[`val_${r.metricsNames[S]}`]=w[S]}break}if(r.stopTraining_)break}if(await m.onEpochEnd(h,d),h++,r.stopTraining_)break}return await m.onTrainEnd(),await r.history.syncData(),r.history}finally{r.isTraining=!1}}function eV(r,t){let e=null;return t.batchesPerEpoch!=null?e=t.batchesPerEpoch:Number.isFinite(r.size)&&(e=r.size),e}function VT(r){return typeof r.iterator=="function"}function rV(r){return typeof r.next=="function"}async function UT(r,t,e){e=e||{};let o=e.batches!=null,n=r.testFunction,s=[];if(e.verbose>0)throw new Ct("Verbose mode is not implemented yet.");y.assert(!o||e.batches>0&&Number.isInteger(e.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(e.batches)}`);let i=rV(t)?t:await t.iterator(),a=0,l=0;for(;!o||l<e.batches;){let c=await i.next();if(s=M(()=>{if(c.value){let{xs:u,ys:p}=GT(r,c.value),m=u.concat(p),f=M(()=>n(m));if(wt(m),l===0)for(let g=0;g<f.length;++g)s.push(bt(0));let h=m[0].shape[0];for(let g=0;g<f.length;++g){let d=f[g],x=s[g];s[g]=M(()=>J(s[g],R(h,d))),l>0&&wt(x)}wt(f),a+=h,++l}return s}),c.done){o&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${e.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let c=0;c<s.length;++c){let u=s[c];s[c]=it(s[c],a),wt(u)}return ze(s)}function vd(r){y.assert(r>0&&Number.isInteger(r),()=>`batchSize is required to be a positive integer, but got ${r}`)}function Wc(r,t,e){return r==null?[null]:Array.isArray(r)?r.map(o=>ps(o,t,e-t)):ps(r,t,e-t)}function Nd(r,t){return M(()=>r==null?null:Array.isArray(r)?r.map(e=>Nd(e,t)):rd(r,t.dtype==="int32"?t:Q(t,"int32")))}function Td(r,t){let e=[],o=0,n=null;for(;o<r;)n=o+t,n>=r&&(n=r),e.push([o,n]),o=n;return e}function Iw(r){let t=[];r instanceof _t&&(r=[r]);for(let e=0;e<r.length;++e){let o=r[e];if(o.rank===1)t.push(ms(o,1));else{if(o.rank===0)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");t.push(o)}}return t}function go(r,t){if(r==null)return;let e=[];if(t instanceof _t)e.push(t.id);else if(Array.isArray(t))t.forEach(n=>e.push(n.id));else if(t!=null)for(let n in t){let s=t[n];e.push(s.id)}let o=[];if(r instanceof _t)e.indexOf(r.id)===-1&&o.push(r);else if(Array.isArray(r))r.forEach(n=>{e.indexOf(n.id)===-1&&o.push(n)});else if(r!=null)for(let n in r){let s=r[n];e.indexOf(s.id)===-1&&o.push(s)}o.forEach(n=>{n.isDisposed||n.dispose()})}function oV(r){return r instanceof _t}function vw(r){return Array.isArray(r)}function HT(r){return!oV(r)&&!vw(r)}function KT(r,t,e,o=!0,n=""){if(t==null||t.length===0){if(r!=null){let i=!1;if(vw(r)&&r.length>0)i=!0;else if(HT(r)){for(let a in r)if(r.hasOwnProperty(a)){i=!0;break}}else i=!0;if(i)throw new O(`Error when checking model ${n} expected no data, but got ${r}`)}return[]}if(r==null)return t.map(i=>null);let s;if(HT(r)){r=r,s=[];for(let i of t){if(r[i]==null)throw new O(`No data provided for "${i}". Need data for each key in: ${t}`);s.push(r[i])}}else if(vw(r)){if(r=r,r.length!==t.length)throw new O(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${r}`);s=r}else{if(r=r,t.length>1)throw new O(`The model ${n} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${r.shape}`);s=[r]}if(s=Iw(s),e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new O(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s). but got array with shape ${a.shape}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u>=0&&c!==u)throw new O(`${n} expected a batch of elements where each example has shape [${e[i].slice(1,e[i].length)}] (i.e.,tensor shape [*,${e[i].slice(1,e[i].length)}]) but the ${n} received an input with ${a.shape[0]} examples, each with shape [${a.shape.slice(1,a.shape.length)}] (tensor shape [${a.shape}])`)}}return s}function nV(r,t,e){let o=mo(r.map(s=>s.shape[0]));o.sort();let n=mo(t.map(s=>s.shape[0]));if(n.sort(),o.length>1)throw new O(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(r.map(s=>s.shape))}`);if(n.length>1)throw new O(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(s=>s.shape))}`);if(o.length>0&&n.length>0&&!y.arraysEqual(o,n))throw new O(`Input Tensors should have the same number of samples as target Tensors. Found ${o[0]} input sample(s) and ${n[0]} target sample(s).`)}function sV(r,t,e){let o=[_a,Bc,Oa];for(let n=0;n<r.length;++n){let s=r[n],i=t[n],a=e[n];if(i!=null){if(i===Oa&&s.shape[s.shape.length-1]===1)throw new O(`You are passing a target array of shape ${s.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(o.indexOf(i)!==-1){let l=s.shape.slice(1),c=a.slice(1);for(let u=0;u<l.length;++u){let p=l[u],m=c[u];if(m!=null&&p!==m)throw new O(`A target Tensor with shape ${s.shape} was passed for an output of shape ${a}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}function qT(r,t,e,o=!0,n=""){let s;if(Array.isArray(r)){if(r.length!==t.length)throw new O(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${r.length} Tensors(s).`);s=r}else{if(t.length>1)throw new O(`The model expects ${t.length} ${n} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(r.shape)}.`);s=[r]}if(e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new O(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s), but got array with shape ${JSON.stringify(a.shape)}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u!==c)throw new O(`Error when checking ${n}: expected ${t[i]} to have shape ${JSON.stringify(e[i])} but got array with shape ${JSON.stringify(a.shape)}.`)}}}function iV(r,t){if(r==null||Array.isArray(r)&&r.length===0)return t.map(o=>[]);let e;if(typeof r=="string"||typeof r=="function")e=[r];else if(Array.isArray(r)||typeof r=="object")e=r;else throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${r}`);if(Array.isArray(e))return t.map(o=>e);{let o=[];for(let n of t){let s=e.hasOwnProperty(n)?e[n]:[];Array.isArray(s)||(s=[s]),o.push(s)}return o}}var aV="layers-model",xo=class extends Cd{constructor(t){super(t),this.isTraining=!1}summary(t,e,o=console.log){if(!this.built)throw new O("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");PT(this,t,e,o)}compile(t){if(t.loss==null&&(t.loss=[]),this.loss=t.loss,typeof t.optimizer=="string")this.optimizer_=LT(t.optimizer),this.isOptimizerOwned=!0;else{if(!(t.optimizer instanceof tr))throw new O("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=t.optimizer,this.isOptimizerOwned=!1}let e=[];if(!Array.isArray(t.loss)&&typeof t.loss!="string"&&typeof t.loss!="function"){t.loss=t.loss;for(let i in t.loss)if(this.outputNames.indexOf(i)===-1)throw new O(`Unknown entry in loss dictionary: "${i}". Only expected the following keys: ${this.outputNames}`);for(let i of this.outputNames)t.loss[i]==null&&console.warn(`Output "${i}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${i} during training`),e.push(hd(t.loss[i]))}else if(Array.isArray(t.loss)){if(t.loss.length!==this.outputs.length)throw new O(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${t.loss}.`);e=t.loss.map(a=>hd(a))}else{let i=hd(t.loss);this.outputs.forEach(a=>{e.push(i)})}this.lossFunctions=e,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let i=0;i<this.outputs.length;++i){let a=this.internalOutputShapes[i],l=this.outputNames[i];this.feedOutputNames.push(l),this.feedOutputShapes.push(a),this.feedLossFns.push(this.lossFunctions[i])}let o=[];this.metrics=t.metrics,this.metricsNames=["loss"],this.metricsTensors=[],Do("loss",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=this.lossFunctions[i];this.outputs.length>1&&(this.metricsTensors.push([a,i]),this.metricsNames.push(this.outputNames[i]+"_loss"))}});let n=iV(t.metrics,this.outputNames),s=(i,a,l)=>{this.outputNames.length>1&&(a=this.outputNames[i]+"_"+a),this.metricsNames.push(a),this.metricsTensors.push([l,i])};Do("metric",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=n[i];(c=>{let p,m,f;for(let h of c){if(typeof h=="string"&&["accuracy","acc","crossentropy","ce"].indexOf(h)!==-1){let d=this.internalOutputShapes[i];d[d.length-1]===1||this.lossFunctions[i]===Bc?["accuracy","acc"].indexOf(h)!==-1?m=gd:["crossentropy","ce"].indexOf(h)!==-1&&(m=yw):this.lossFunctions[i]===Mc?["accuracy","acc"].indexOf(h)!==-1?m=bw:["crossentropy","ce"].indexOf(h)!==-1&&(m=ww):["accuracy","acc"].indexOf(h)!==-1?m=xd:["crossentropy","ce"].indexOf(h)!==-1&&(m=yd);let x;["accuracy","acc"].indexOf(h)!==-1?x="acc":["crossentropy","ce"].indexOf(h)!==-1&&(x="ce"),f=m,p=""+x}else f=_T(h),p=""+qp(h);let g;Do(p,()=>{g=f}),s(i,p,g)}})(a)}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(t,e,o={}){let n=o.batchSize==null?32:o.batchSize;vd(n);let i=this.standardizeUserDataXY(t,e,!0,n);try{let a=i[0].concat(i[1]);this.makeTestFunction();let l=this.testFunction,c=this.testLoop(l,a,n,o.verbose,o.steps);return ze(c)}finally{go(i[0],t),go(i[1],e)}}async evaluateDataset(t,e){return this.makeTestFunction(),UT(this,t,e)}checkNumSamples(t,e,o,n="steps"){let s;if(o!=null){if(s=null,e!=null)throw new O(`If ${n} is set, batchSize must be null or undefined.Got batchSize = ${e}`)}else if(t!=null)Array.isArray(t)?s=t[0].shape[0]:s=t.shape[0];else throw new O(`Either the input data should have a defined shape, or ${n} shoud be specified.`);return s}execute(t,e){if(Array.isArray(e)&&e.length===0)throw new O("`outputs` is an empty Array, which is not allowed.");let o=Array.isArray(e),n=o?e:[e],s=this.retrieveSymbolicTensors(n),i=new an;if(t instanceof _t&&(t=[t]),Array.isArray(t)){if(t.length!==this.inputs.length)throw new O(`The number of inputs provided (${t.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let l=0;l<this.inputs.length;++l)i.add(this.inputs[l],t[l])}else for(let l of this.inputs){let c=t[l.name];if(c==null)throw new O(`No value is provided for the model's input ${l.name}`);i.add(l,c)}let a=Ra(s,i);return o?a:a[0]}retrieveSymbolicTensors(t){let e=uo(null,t.length),o=t.length;for(let n of this.layers){let s=Array.isArray(n.output)?n.output:[n.output],i=s.map(a=>a.name);for(let a=0;a<t.length;++a){let l=i.indexOf(t[a]);if(l!==-1&&(e[a]=s[l],o--),o===0)break}if(o===0)break}if(o>0){let n=[];throw e.forEach((s,i)=>{s==null&&n.push(t[i])}),new O(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(n)}`)}return e}predictLoop(t,e=32,o=!1){return M(()=>{let n=this.checkNumSamples(t);if(o)throw new Ct("Verbose predictLoop() is not implemented yet.");let s=Td(n,e),i=this.outputs.map(a=>[]);for(let a=0;a<s.length;++a)M(()=>{let c=s[a][0],u=s[a][1],p=Wc(t,c,u),m=[];if(Array.isArray(p))for(let h=0;h<p.length;++h)m.push({key:this.inputs[h],value:p[h]});else m.push({key:this.inputs[0],value:p});let f=new an(m);return Ra(this.outputs,f)}).forEach((c,u)=>i[u].push(c));return ze(i.map(a=>Qt(a,0)))})}predict(t,e={}){let o=Iw(t);qT(o,this.inputNames,this.feedInputShapes,!1);try{let n=e.batchSize==null?32:e.batchSize;return vd(n),this.predictLoop(o,n)}finally{go(o,t)}}predictOnBatch(t){qT(t,this.inputNames,this.feedInputShapes,!0);let e=(Array.isArray(t)?t[0]:t).shape[0];return this.predictLoop(t,e)}standardizeUserDataXY(t,e,o=!0,n){if(this.optimizer_==null)throw new hr("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");let s=[];for(let i=0;i<this.feedOutputShapes.length;++i){let a=this.feedOutputShapes[i];this.feedLossFns[i]===Mc?s.push(a.slice(0,a.length-1).concat([1])):s.push(a)}if(t=KT(t,this.feedInputNames,this.feedInputShapes,!1,"input"),e=KT(e,this.feedOutputNames,s,!1,"target"),nV(t,e,null),sV(e,this.feedLossFns,this.feedOutputShapes),this.stateful&&n!=null&&n>0&&t[0].shape[0]%n!==0)throw new O(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${n}. Found: ${t[0].shape[0]} sample(s).`);return[t,e]}async standardizeUserData(t,e,o,n,s=!0,i){let[a,l]=this.standardizeUserDataXY(t,e,s,i);if(o!=null)throw new Error("sample weight is not supported yet.");let c=null;if(n!=null){let u=Sd(n,this.outputNames);c=[];for(let p=0;p<u.length;++p)c.push(await Id(l[p],null,u[p]))}return[a,l,c]}testLoop(t,e,o,n=0,s){return M(()=>{let i=this.checkNumSamples(e,o,s,"steps"),a=[];if(n>0)throw new Ct("Verbose mode is not implemented yet.");if(s!=null)throw new Ct("steps mode in testLoop() is not implemented yet");{let l=Td(i,o),c=Ie(gr(0,i));for(let u=0;u<l.length;++u){let p=l[u][0],m=l[u][1],f=ps(c,p,m-p),h=Nd(e,f),g=t(h);if(u===0)for(let d=0;d<g.length;++d)a.push(bt(0));for(let d=0;d<g.length;++d){let x=g[d];a[d]=J(a[d],R(m-p,x))}}for(let u=0;u<a.length;++u)a[u]=it(a[u],i)}return a})}getDedupedMetricsNames(){let t=this.metricsNames,e=[];for(let o=0;o<t.length;++o){let n=t[o],s=n;if(lw(t,n)>1){let i=lw(t.slice(0,o),n);s+=`_${i}`}e.push(s)}return e}makeTrainFunction(){return t=>{let e=[],o=t.slice(0,this.inputs.length),n=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),s=t.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),i=[],a=()=>{let p=[];for(let g=0;g<this.inputs.length;++g)p.push({key:this.inputs[g],value:o[g]});let m=new an(p),f=Ra(this.outputs,m,{training:!0}),h;for(let g=0;g<this.lossFunctions.length;++g){let d=this.lossFunctions[g],x=d(n[g],f[g]);s[g]!=null&&(x=MT(x,s[g]));let b=oe(x);e.push(b),g===0?h=x:h=J(h,x)}for(let g=0;g<this.metricsTensors.length;++g){let d;if(this.outputs.length>1&&g<this.outputs.length)d=e[g];else{let x=this.metricsTensors[g][0],b=this.metricsTensors[g][1];d=oe(x(n[b],f[b]))}Fe(d),i.push(d)}return h=oe(h),this.calculateLosses().forEach(g=>{h=J(h,g)}),h},l=this.collectedTrainableWeights.map(p=>p.read());return[this.optimizer_.minimize(a,!0,l)].concat(i)}}makeTestFunction(){this.testFunction=t=>M(()=>{let e=[],o,n=t.slice(0,this.inputs.length),s=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=[];for(let c=0;c<this.inputs.length;++c)i.push({key:this.inputs[c],value:n[c]});let a=new an(i),l=Ra(this.outputs,a);for(let c=0;c<this.lossFunctions.length;++c){let u=this.lossFunctions[c],p=oe(u(s[c],l[c]));c===0?o=p:o=J(o,p),e.push(o)}for(let c=0;c<this.metricsTensors.length;++c){let u=this.metricsTensors[c][0],p=this.metricsTensors[c][1],m=oe(u(s[p],l[p]));e.push(m)}return e})}async fit(t,e,o={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");this.isTraining=!0;let n,s,i,a,l,c,u,p,m;try{let f=o.batchSize==null?32:o.batchSize;vd(f);let g=await this.standardizeUserData(t,e,o.sampleWeight,o.classWeight,!1,f);n=g[0],s=g[1],m=g[2];let d=!1,x;if(o.validationData!=null&&o.validationData.length>0){if(d=!0,o.validationData.length===2)l=o.validationData[0],c=o.validationData[1];else throw o.validationData.length===3?new Ct("validationData including sample weights is not supported yet."):new O(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${o.validationData} is invalid.`);let L=await this.standardizeUserData(l,c,null,null,!0,f);u=L[0],p=L[1],x=u.concat(p)}else if(o.validationSplit!=null&&o.validationSplit>0&&o.validationSplit<1){d=!0;let _=Math.floor(n[0].shape[0]*(1-o.validationSplit)),L=n[0].shape[0];u=Wc(n,_,L),i=n,n=Wc(n,0,_),p=Wc(s,_,L),a=s,s=Wc(s,0,_),x=u.concat(p)}else o.validationSteps!=null&&(d=!0);let b=n.concat(s).concat(m);this.checkTrainableWeightsConsistency();let C=this.makeTrainFunction(),w=this.getDedupedMetricsNames(),S,E;d?(this.makeTestFunction(),S=this.testFunction,E=w.slice().concat(w.map(_=>"val_"+_))):(S=null,x=[],E=w.slice());let A=pd(o.callbacks,o.yieldEvery);return await this.fitLoop(C,b,w,f,o.epochs,o.verbose,A,S,x,o.shuffle,E,o.initialEpoch,null,null)}finally{this.isTraining=!1,go(n,t),go(s,e),go(i,t),go(a,e),go(u,l),go(p,c),m!=null&&wt(m)}}async fitLoop(t,e,o,n,s,i,a,l,c,u,p,m,f,h){n==null&&(n=32),s==null&&(s=1),u==null&&(u=!0),m==null&&(m=0);let g=!1;if(l!=null&&c!=null&&(g=!0),h!=null&&(g=!0,f==null))throw new O("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");let d=this.checkNumSamples(e,n,f,"steps_per_epoch"),x;d!=null&&(x=gr(0,d)),i==null&&(i=1);let{callbackList:b,history:C}=md(a,i,s,m,d,f,n,g,p);b.setModel(this),this.history=C,await b.onTrainBegin(),this.stopTraining_=!1;for(let w=m;w<s;++w){await b.onEpochBegin(w);let S={};if(f!=null)throw new Ct("stepsPerEpoch mode is not implemented yet.");{if(u==="batch")throw new Ct("batch shuffling is not implemneted yet");u&&y.shuffle(x);let E=Ie(x),A=Td(d,n);for(let $=0;$<A.length;++$){let _={};if(await b.onBatchBegin($,_),M(()=>{let L=A[$][0],B=A[$][1],W=ps(E,L,B-L);_.batch=$,_.size=B-L;let H=Nd(e,W),K=t(H);for(let U=0;U<o.length;++U){let X=o[U],et=K[U];_[X]=et,Fe(et)}if($===A.length-1&&g){let U=this.testLoop(l,c,n);for(let X=0;X<o.length;++X){let et=o[X],Y=U[X];Fe(Y),S["val_"+et]=Y}}}),await b.onBatchEnd($,_),ad(_),this.stopTraining_)break}E.dispose()}if(await b.onEpochEnd(w,S),this.stopTraining_)break}return await b.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(t,e){return WT(this,t,e)}async trainOnBatch(t,e){let o=await this.standardizeUserData(t,e),n=o[0],s=o[1],a=this.makeTrainFunction()(n.concat(s)),l=[];for(let c of a){let u=await c.data();l.push(u[0])}return wt(a),go(o[0],t),go(o[1],e),ze(l)}getNamedWeights(t){let e=[],o=t!=null&&t.trainableOnly,n=o?this.trainableWeights:this.weights,s=this.getWeights(o);for(let i=0;i<n.length;++i)o&&!n[i].trainable||e.push({name:n[i].originalName,tensor:s[i]});return e}set stopTraining(t){this.stopTraining_=t}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(t){this.optimizer_!==t&&(this.optimizer_=t,this.isOptimizerOwned=!1)}dispose(){let t=super.dispose();if(t.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){let e=Wu().numTensors;this.optimizer_.dispose(),t.numDisposedVariables+=e-Wu().numTensors}return t}getLossIdentifiers(){let t;if(typeof this.loss=="string")t=po(this.loss);else if(Array.isArray(this.loss)){for(let e of this.loss)if(typeof e!="string")throw new Error("Serialization of non-string loss is not supported.");t=this.loss.map(e=>po(e))}else{let e=Object.keys(this.loss);t={};let o=this.loss;for(let n of e)if(typeof o[n]=="string")t[n]=po(o[n]);else throw new Error("Serialization of non-string loss is not supported.")}return t}getMetricIdentifiers(){if(typeof this.metrics=="string"||typeof this.metrics=="function")return[po(qp(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(t=>po(qp(t)));{let t={};for(let e in this.metrics)t[e]=po(qp(this.metrics[e]));return t}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(t){if(t.weighted_metrics!=null)throw new Error("Loading weight_metrics is not supported yet.");if(t.loss_weights!=null)throw new Error("Loading loss_weights is not supported yet.");if(t.sample_weight_mode!=null)throw new Error("Loading sample_weight_mode is not supported yet.");let e=Vc(t.optimizer_config),o=Ir(e),n;if(typeof t.loss=="string")n=us(t.loss);else if(Array.isArray(t.loss))n=t.loss.map(i=>us(i));else if(t.loss!=null){n={};for(let i in t.loss)n[i]=us(t.loss[i])}let s;if(Array.isArray(t.metrics))s=t.metrics.map(i=>us(i));else if(t.metrics!=null){s={};for(let i in t.metrics)s[i]=us(t.metrics[i])}this.compile({loss:n,metrics:s,optimizer:o})}async save(t,e){if(typeof t=="string"){let c=lo.getSaveHandlers(t);if(c.length===0)throw new O(`Cannot find any save handlers for URL '${t}'`);if(c.length>1)throw new O(`Found more than one (${c.length}) save handlers for URL '${t}'`);t=c[0]}if(t.save==null)throw new O("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");let o=await lo.encodeWeights(this.getNamedWeights(e)),a={modelTopology:this.toJSON(null,!1),format:aV,generatedBy:`TensorFlow.js tfjs-layers v${Gc}`,convertedBy:null};if((e==null?!1:e.includeOptimizer)&&this.optimizer!=null){a.trainingConfig=this.getTrainingConfig();let c="optimizer",{data:u,specs:p}=await lo.encodeWeights(await this.optimizer.getWeights(),c);o.specs.push(...p),o.data=lo.concatenateArrayBuffers([o.data,u])}return this.userDefinedMetadata!=null&&(Sw(this.userDefinedMetadata,this.name,!0),a.userDefinedMetadata=this.userDefinedMetadata),a.weightData=o.data,a.weightSpecs=o.specs,t.save(a)}setUserDefinedMetadata(t){Sw(t,this.name),this.userDefinedMetadata=t}getUserDefinedMetadata(){return this.userDefinedMetadata}};xo.className="Model";j.registerClass(xo);var kd=class extends xo{};kd.className="Functional";j.registerClass(kd);async function Ed(r,t){if(t==null&&(t={}),typeof r=="string"){let e=lo.getLoadHandlers(r,t);if(e.length===0)e.push(lo.browserHTTPRequest(r,t));else if(e.length>1)throw new O(`Found more than one (${e.length}) load handlers for URL '${r}'`);r=e[0]}return lV(r,void 0,t)}async function lV(r,t,e){if(e==null&&(e={}),r.load==null)throw new O("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let o=await r.load(),n=o.modelTopology;n.model_config!=null&&(n=n.model_config);let s=e.strict==null?!0:e.strict,i=o.weightData!=null&&o.weightSpecs!=null&&s,a=Ir(Vc(n),t,i),l=o.trainingConfig;if(l!=null&&a.loadTrainingConfig(l),o.userDefinedMetadata!=null&&a.setUserDefinedMetadata(o.userDefinedMetadata),o.weightData!=null){if(o.weightSpecs==null)throw new O("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");let{modelWeights:c,optimizerWeights:u}=cV(o.weightData,o.weightSpecs);a.loadWeights(c,s),a.optimizer!=null&&u.length>0&&await a.optimizer.setWeights(u),wt(c),wt(u.map(p=>p.tensor))}return a}function cV(r,t){let e=lo.decodeWeights(r,t),o={},n=[];return t.forEach(s=>{s.group==="optimizer"?n.push({name:s.name,tensor:e[s.name]}):o[s.name]=e[s.name]}),{modelWeights:o,optimizerWeights:n}}var Uc=class r extends xo{constructor(t){if(super({inputs:[],outputs:[]}),t=t||{},this.trainable=!0,this.built=!1,this.name=t.name!=null?t.name:Ni("sequential_"),t.layers!=null)for(let e of t.layers)this.add(e)}checkShape(t){if(t.inboundNodes[0].outputTensors[0].shape.some(o=>o<0))throw new O(`Negative dimension size caused by adding layer ${t.name} with input shape [${t.inboundNodes[0].inputTensors[0].shape}]`)}add(t){let e=t instanceof r||t instanceof xo,o;if(e){if(o=t,o.outputs.length!==1)throw new O("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(o.inputs.length!==1)throw new O("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(this.outputs.length===0){if(t.inboundNodes.length===0){if(t.batchInputShape==null)throw new O("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let n=dw({batchShape:t.batchInputShape,dtype:t.dtype,name:t.name+"_input"});t.apply(n)}if(e)this.outputs=o.outputs,this.inputs=o.inputs;else{if(t.inboundNodes.length!==1)throw new O(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${t.name} which has ${t.inboundNodes.length} pre-existing inbound connections.`);if(t.inboundNodes[0].outputTensors.length!==1)throw new O("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[t.inboundNodes[0].outputTensors[0]],this.inputs=hw(this.outputs[0])}this.inboundNodes=[],new fs({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:uo(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(n=>n.shape),outputShapes:this.outputs[0].shape})}else{let n=t.apply(this.outputs[0]);if(Array.isArray(n))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[n],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(t),this.built=!1}pop(){if(this.layers.length===0)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let t=this.layers.length-1;this.layers[t].outboundNodes=[],this.outputs=[this.layers[t].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(t,e){return this.model==null&&this.build(),this.model.call(t,e)}build(t){if(kt(t),this.inputs.length===0||this.outputs.length===0)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new xo({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(t,e,o=console.log){this.built||this.build(),super.summary(t,e,o)}setWeights(t){this.model==null&&this.build(),this.model.setWeights(t)}evaluate(t,e,o={}){if(!this.built)throw new hr("The model needs to be compiled before being used.");return this.model.evaluate(t,e,o)}async evaluateDataset(t,e){if(!this.built)throw new hr("The model needs to be compiled before being used.");return this.model.evaluateDataset(t,e)}predict(t,e={}){return this.model==null&&this.build(),this.model.predict(t,e)}predictOnBatch(t){return this.model==null&&this.build(),this.model.predictOnBatch(t)}compile(t){this.build(),this.model.compile(t),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(t){this.model.optimizer=t}async fit(t,e,o={}){if(!this.built)throw new hr("The model needs to be compiled before being used.");return this.model.fit(t,e,o)}async fitDataset(t,e){if(!this.built)throw new hr("The model needs to be compiled before being used.");return this.model.fitDataset(t,e)}async trainOnBatch(t,e){return this.model.trainOnBatch(t,e)}static fromConfig(t,e,o={},n=!1){let s,i={};if(e instanceof Array){if(e[0].className==null||e[0].className==="Merge")throw new O("Legacy serialization format not supported yet.");s=e}else y.assert(e.layers!=null,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),s=e.layers,delete e.layers,i=e;let a=new t(i);if(!(a instanceof r))throw new Ct(`Sequential.fromConfig called on non-Sequential input: ${a}`);for(let l of s){let u=Ir(l,void 0,n);n&&u.setFastWeightInitDuringBuild(!0),a.add(u)}return a}set stopTraining(t){if(this.model==null)throw new O("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=t}get stopTraining(){if(this.model==null)throw new O("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){let t=[];for(let e of this.layers){let o={};o.className=e.getClassName(),o.config=e.getConfig(),t.push(o)}return{name:this.name,layers:t}}};Uc.className="Sequential";j.registerClass(Uc);var qe=class extends j.Serializable{getConfig(){return{}}},Ad=class extends qe{apply(t,e=1){return yT(t,e)}};Ad.className="elu";j.registerClass(Ad);var $d=class extends qe{apply(t){return pp(t)}};$d.className="selu";j.registerClass($d);var Dd=class extends qe{apply(t){return Pr(t)}};Dd.className="relu";j.registerClass(Dd);var Rd=class extends qe{apply(t){return M(()=>en(6,Pr(t)))}};Rd.className="relu6";j.registerClass(Rd);var Fd=class extends qe{apply(t){return t}};Fd.className="linear";j.registerClass(Fd);var _d=class extends qe{apply(t){return so(t)}};_d.className="sigmoid";j.registerClass(_d);var Od=class extends qe{apply(t){return wT(t)}};Od.className="hardSigmoid";j.registerClass(Od);var Ld=class extends qe{apply(t){return tn(t)}};Ld.className="softplus";j.registerClass(Ld);var Pd=class extends qe{apply(t){return bT(t)}};Pd.className="softsign";j.registerClass(Pd);var zd=class extends qe{apply(t){return ua(t)}};zd.className="tanh";j.registerClass(zd);var Hc=class extends qe{apply(t,e=-1){return Ca(t,e)}};Hc.className="softmax";j.registerClass(Hc);var Md=class extends qe{apply(t,e=-1){return ip(t,e)}};Md.className="logSoftmax";j.registerClass(Md);var Bd=class extends qe{apply(t){return M(()=>M(()=>{let e=Math.sqrt(2),o=R(.5,J(1,Ju(it(t,e))));return R(t,o)}))}};Bd.className="gelu";j.registerClass(Bd);var Vd=class extends qe{apply(t){return M(()=>R(.5,R(t,J(1,ua(R(jt(it(2,Math.PI)),J(t,R(.044715,Cr(t,3)))))))))}};Vd.className="gelu_new";j.registerClass(Vd);var Gd=class extends qe{apply(t){return M(()=>R(t,ua(tn(t))))}};Gd.className="mish";j.registerClass(Gd);var Wd=class extends qe{apply(t,e=1){return M(()=>R(so(R(t,e)),t))}};Wd.className="swish";j.registerClass(Wd);function Fo(r){return r.getClassName()}function Nw(r,t={}){return on(r,j.SerializationMap.getMap().classNameMap,t,"activation")}function _o(r){if(r==null){let t={};return t.className="linear",t.config={},Nw(t)}if(typeof r=="string"){let t={};return t.className=r,t.config={},Nw(t)}else return r instanceof qe?r:Nw(r)}function uV(r){if(r!=null&&typeof r!="object")throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${r}`)}var Ud=class extends j.Serializable{},jp=class extends Ud{constructor(t){super(),uV(t),this.l1=t==null||t.l1==null?.01:t.l1,this.l2=t==null||t.l2==null?.01:t.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(t){return M(()=>{let e=ee([1]);return this.hasL1&&(e=J(e,lt(R(this.l1,Te(t))))),this.hasL2&&(e=J(e,lt(R(this.l2,$a(t))))),F(e,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(t,e){return new t({l1:e.l1,l2:e.l2})}};jp.className="L1L2";j.registerClass(jp);var jT={l1l2:"L1L2"};function Gt(r){return Tc(r)}function XT(r,t={}){return on(r,j.SerializationMap.getMap().classNameMap,t,"regularizer")}function Yt(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in jT?jT[r]:r,config:{}};return XT(e)}else return r instanceof Ud?r:XT(r)}var Xp=class extends St{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null&&(this.maxValue=t.maxValue)}call(t,e){t=xt(t);let o=Pr(t);return this.maxValue!=null&&(o=He(o,0,this.maxValue)),o}computeOutputShape(t){return t}getConfig(){let t={maxValue:this.maxValue},e=super.getConfig();return Object.assign(t,e),t}};Xp.className="ReLU";j.registerClass(Xp);var Yp=class extends St{constructor(t){super(t??{}),this.DEFAULT_ALPHA=.3,t==null&&(t={}),this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=xt(t);return ha(o,this.alpha)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};Yp.className="LeakyReLU";j.registerClass(Yp);var Zp=class extends St{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA_INITIALIZER="zeros",t==null&&(t={}),this.supportsMasking=!0,this.alphaInitializer=Ht(t.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=Yt(t.alphaRegularizer),this.alphaConstraint=ue(t.alphaConstraint),t.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(t.sharedAxes))this.sharedAxes=t.sharedAxes;else if(typeof t.sharedAxes=="number")this.sharedAxes=[t.sharedAxes];else throw new O(`Expected sharedAxes to be a number or an array of numbers, but got ${t.sharedAxes}`)}build(t){t=kt(t);let e=t.slice(1);if(this.sharedAxes!=null)for(let n of this.sharedAxes)e[n-1]=1;this.alpha=this.addWeight("alpha",e,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let o={};if(this.sharedAxes!=null)for(let n=1;n<t.length;++n)o[n]=t[n];this.inputSpec=[new Xt({ndim:t.length,axes:o})],this.built=!0}call(t,e){return t=xt(t),ya(t,this.alpha.read())}getConfig(){let t={alphaInitializer:Jt(this.alphaInitializer),alphaRegularizer:Gt(this.alphaRegularizer),alphaConstraint:ce(this.alphaConstraint),sharedAxes:this.sharedAxes},e=super.getConfig();return Object.assign(t,e),t}};Zp.className="PReLU";j.registerClass(Zp);var Jp=class extends St{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA=1,t==null&&(t={}),t.alpha!=null&&t.alpha!==this.DEFAULT_ALPHA)throw new Ct(`Non-default alpha value (${t.alpha}) is not supported by the ELU layer yet.`);this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=xt(t);return as(o)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};Jp.className="ELU";j.registerClass(Jp);var Qp=class extends St{constructor(t){super(t??{}),this.DEFAULT_THETA=1,t==null&&(t={}),this.theta=t.theta==null?this.DEFAULT_THETA:t.theta}call(t,e){let o=xt(t);return R(o,Q(de(o,this.theta),"float32"))}computeOutputShape(t){return t}getConfig(){let t={theta:this.theta},e=super.getConfig();return Object.assign(t,e),t}};Qp.className="ThresholdedReLU";j.registerClass(Qp);var tm=class extends St{constructor(t){super(t??{}),this.DEFAULT_AXIS=1,t==null&&(t={}),this.softmax=new Hc().apply,this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis}call(t,e){return M(()=>{let o=xt(t),n=e.mask;if(n!=null){let s=R(ut(fr(o.shape),Q(n,o.dtype)),bt(-1e9));o=J(o,s)}return this.axis instanceof Array?this.axis.length>1?Oe(ut(o,ap(o,this.axis,!0))):this.softmax(o,this.axis[0]):this.softmax(o,this.axis)})}computeOutputShape(t){return t}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};tm.className="Softmax";j.registerClass(tm);function Ei(r,t,e){if(typeof r=="number")return uo(r,t);if(r.length!==t)throw new O(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${r.length} elements.`);for(let o=0;o<t;++o){let n=r[o];if(!hT(n))throw new O(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(r)} including a non-integer number ${n}`)}return r}function vr(r,t,e,o,n=1){if(r==null)return r;let s=t+(t-1)*(n-1),i;return e==="same"?i=r:i=r-s+1,Math.floor((i+o-1)/o)}function Oo(r,t,e,o){if(r==null)return null;if(o==="valid")r=r*t+Ro([e-t,0]);else if(o==="same")r=r*t;else throw new O(`Unsupport padding mode: ${o}.`);return r}function lm(r,t){return M(()=>(ne(t),t==="channelsFirst"?At(r,[0,2,3,1]):r))}function Tw(r,t){return M(()=>(ne(t),t==="channelsFirst"?At(r,[0,2,3,4,1]):r))}function mV(r,t,e,o=1,n="valid",s,i=1){return M(()=>{if(s==null&&(s=xr()),ne(s),r.shape.length!==3)throw new O(`The input of a conv1dWithBias operation should be 3, but is ${r.shape.length} instead.`);if(t.shape.length!==3)throw new O(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(e!=null&&e.shape.length!==1)throw new O(`The bias for a conv1dWithBias operation should be 1, but is ${e.shape.length} instead`);if(s==="channelsFirst"&&(r=At(r,[0,2,1])),n==="causal")throw new Ct("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let a=ju(r,t,o,n==="same"?"same":"valid","NWC",i);return e!=null&&(a=yr(a,e)),a})}function YT(r,t,e,o=[1,1],n="valid",s,i,a=null){return M(()=>{if(s==null&&(s=xr()),ne(s),r.rank!==3&&r.rank!==4)throw new O(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${r.rank}.`);if(t.rank!==3&&t.rank!==4)throw new O(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${r.rank}.`);let l=lm(r,s);if(n==="causal")throw new Ct("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=Ta.conv2d({x:l,filter:t,strides:o,pad:n==="same"?"same":"valid",dilations:i,dataFormat:"NHWC",bias:e,activation:a}),s==="channelsFirst"&&(l=At(l,[0,3,1,2])),l})}function fV(r,t,e,o=[1,1,1],n="valid",s,i){return M(()=>{if(s==null&&(s=xr()),ne(s),r.rank!==4&&r.rank!==5)throw new O(`conv3dWithBias expects input to be of rank 4 or 5, but received ${r.rank}.`);if(t.rank!==4&&t.rank!==5)throw new O(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${r.rank}.`);let a=Tw(r,s);if(n==="causal")throw new Ct("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return a=db(a,t,o,n==="same"?"same":"valid","NDHWC",i),e!=null&&(a=yr(a,e)),s==="channelsFirst"&&(a=At(a,[0,4,1,2,3])),a})}var em=class r extends St{constructor(t,e){if(super(e),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",r.verifyArgs(e),this.rank=t,ye(this.rank,"rank"),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new Ct(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=Ei(e.kernelSize,t,"kernelSize"),this.strides=Ei(e.strides==null?1:e.strides,t,"strides"),this.padding=e.padding==null?"valid":e.padding,dr(this.padding),this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,ne(this.dataFormat),this.activation=_o(e.activation),this.useBias=e.useBias==null?!0:e.useBias,this.biasInitializer=Ht(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=ue(e.biasConstraint),this.biasRegularizer=Yt(e.biasRegularizer),this.activityRegularizer=Yt(e.activityRegularizer),this.dilationRate=Ei(e.dilationRate==null?1:e.dilationRate,t,"dilationRate"),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new O(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new O(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new O(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(t){if(Jr("kernelSize"in t,"required key 'kernelSize' not in config"),typeof t.kernelSize!="number"&&!jh(t.kernelSize,"number",1,3))throw new O(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(t.kernelSize)}.`)}getConfig(){let t={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:Fo(this.activation),useBias:this.useBias,biasInitializer:Jt(this.biasInitializer),biasRegularizer:Gt(this.biasRegularizer),activityRegularizer:Gt(this.activityRegularizer),biasConstraint:ce(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}},Kc=class r extends em{constructor(t,e){super(t,e),this.kernel=null,r.verifyArgs(e),this.filters=e.filters,ye(this.filters,"filters"),this.kernelInitializer=Ht(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=ue(e.kernelConstraint),this.kernelRegularizer=Yt(e.kernelRegularizer)}build(t){t=kt(t);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O(`The channel dimension of the input should be defined. Found ${t[e]}`);let o=t[e],n=this.kernelSize.concat([o,this.filters]);this.kernel=this.addWeight("kernel",n,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[e]:o}}],this.built=!0}call(t,e){return M(()=>{t=xt(t);let o,n=this.bias==null?null:this.bias.read(),s=Xh(this.activation.getClassName());if(s!=null&&this.rank===2)o=YT(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate,s);else{if(this.rank===1)o=mV(t,this.kernel.read(),n,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)o=YT(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)o=fV(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new Ct("convolutions greater than 3D are not implemented yet.");this.activation!=null&&(o=this.activation.apply(o))}return o})}computeOutputShape(t){t=kt(t);let e=[],o=this.dataFormat==="channelsLast"?t.slice(1,t.length-1):t.slice(2);for(let s=0;s<o.length;++s){let i=vr(o[s],this.kernelSize[s],this.padding,this.strides[s],typeof this.dilationRate=="number"?this.dilationRate:this.dilationRate[s]);e.push(i)}let n=[t[0]];return this.dataFormat==="channelsLast"?(n=n.concat(e),n.push(this.filters)):(n.push(this.filters),n=n.concat(e)),n}getConfig(){let t={filters:this.filters,kernelInitializer:Jt(this.kernelInitializer),kernelRegularizer:Gt(this.kernelRegularizer),kernelConstraint:ce(this.kernelConstraint)},e=super.getConfig();return Object.assign(t,e),t}static verifyArgs(t){if(!("filters"in t)||typeof t.filters!="number"||t.filters<1)throw new O(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(t.filters)}`)}},qc=class r extends Kc{constructor(t){super(2,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!jh(t.kernelSize,"number",1,2))throw new O(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(t.kernelSize)}.`)}};qc.className="Conv2D";j.registerClass(qc);var jc=class r extends Kc{constructor(t){super(3,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!(Array.isArray(t.kernelSize)&&(t.kernelSize.length===1||t.kernelSize.length===3)))throw new O(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(t.kernelSize)}.`)}};jc.className="Conv3D";j.registerClass(jc);var rm=class extends qc{constructor(t){if(super(t),this.inputSpec=[new Xt({ndim:4})],this.padding!=="same"&&this.padding!=="valid")throw new O(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=kt(t),t.length!==4)throw new O("Input should have rank 4; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Xt({ndim:4,axes:{[e]:o}})],this.built=!0}call(t,e){return M(()=>{let o=xt(t);if(o.shape.length!==4)throw new O(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a;this.dataFormat==="channelsFirst"?(i=2,a=3):(i=1,a=2);let l=n[i],c=n[a],u=this.kernelSize[0],p=this.kernelSize[1],m=this.strides[0],f=this.strides[1],h=Oo(l,m,u,this.padding),g=Oo(c,f,p,this.padding),d=[s,h,g,this.filters];this.dataFormat!=="channelsLast"&&(o=At(o,[0,2,3,1]));let x=Xu(o,this.kernel.read(),d,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(x=At(x,[0,3,1,2])),this.bias!=null&&(x=yr(x,this.bias.read(),this.dataFormat)),this.activation!=null&&(x=this.activation.apply(x)),x})}computeOutputShape(t){t=kt(t);let e=t.slice(),o,n,s;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3):(o=3,n=1,s=2);let i=this.kernelSize[0],a=this.kernelSize[1],l=this.strides[0],c=this.strides[1];return e[o]=this.filters,e[n]=Oo(e[n],l,i,this.padding),e[s]=Oo(e[s],c,a,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};rm.className="Conv2DTranspose";j.registerClass(rm);var om=class extends jc{constructor(t){if(super(t),this.inputSpec=[new Xt({ndim:5})],this.padding!=="same"&&this.padding!=="valid")throw new O(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=kt(t),t.length!==5)throw new O("Input should have rank 5; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new O("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Xt({ndim:5,axes:{[e]:o}})],this.built=!0}call(t,e){return M(()=>{let o=xt(t);if(o.shape.length!==5)throw new O(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a,l;this.dataFormat==="channelsFirst"?(l=2,i=3,a=4):(l=1,i=2,a=3);let c=n[l],u=n[i],p=n[a],m=this.kernelSize[0],f=this.kernelSize[1],h=this.kernelSize[2],g=this.strides[0],d=this.strides[1],x=this.strides[2],b=Oo(c,g,m,this.padding),C=Oo(u,d,f,this.padding),w=Oo(p,x,h,this.padding),S=[s,b,C,w,this.filters];this.dataFormat!=="channelsLast"&&(o=At(o,[0,2,3,4,1]));let E=gb(o,this.kernel.read(),S,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(E=At(E,[0,4,1,2,3])),this.bias!==null&&(E=yr(E,this.bias.read(),this.dataFormat)),this.activation!==null&&(E=this.activation.apply(E)),E})}computeOutputShape(t){t=kt(t);let e=t.slice(),o,n,s,i;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3,i=4):(o=4,n=1,s=2,i=3);let a=this.kernelSize[0],l=this.kernelSize[1],c=this.kernelSize[2],u=this.strides[0],p=this.strides[1],m=this.strides[2];return e[o]=this.filters,e[n]=Oo(e[n],u,a,this.padding),e[s]=Oo(e[s],p,l,this.padding),e[i]=Oo(e[i],m,c,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};om.className="Conv3DTranspose";j.registerClass(om);var Hd=class extends Kc{constructor(t,e){if(super(t,e),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,e.filters==null)throw new O("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(e.kernelInitializer!=null||e.kernelRegularizer!=null||e.kernelConstraint!=null)throw new O("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(e.padding!=null&&e.padding!=="same"&&e.padding!=="valid")throw new O(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(e.padding)}`);this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=Ht(e.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=Yt(e.depthwiseRegularizer),this.depthwiseConstraint=ue(e.depthwiseConstraint),this.pointwiseInitializer=Ht(e.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=Yt(e.pointwiseRegularizer),this.pointwiseConstraint=ue(e.pointwiseConstraint)}build(t){if(t=kt(t),t.length<this.rank+2)throw new O(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(t)}`);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null||t[e]<0)throw new O(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(t[e])}`);let o=t[e],n=this.kernelSize.concat([o,this.depthMultiplier]),s=[];for(let a=0;a<this.rank;++a)s.push(1);s.push(o*this.depthMultiplier,this.filters);let i=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",n,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,i,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",s,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,i,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,i,this.biasConstraint):this.bias=null,this.inputSpec=[new Xt({ndim:this.rank+2,axes:{[e]:o}})],this.built=!0}call(t,e){return M(()=>{t=xt(t);let o;if(this.rank===1)throw new Ct("1D separable convolution is not implemented yet.");return this.rank===2&&(this.dataFormat==="channelsFirst"&&(t=At(t,[0,2,3,1])),o=mp(t,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(o=yr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),this.dataFormat==="channelsFirst"&&(o=At(o,[0,3,1,2])),o})}getConfig(){let t=super.getConfig();return delete t.rank,delete t.kernelInitializer,delete t.kernelRegularizer,delete t.kernelConstraint,t.depthwiseInitializer=Jt(this.depthwiseInitializer),t.pointwiseInitializer=Jt(this.pointwiseInitializer),t.depthwiseRegularizer=Gt(this.depthwiseRegularizer),t.pointwiseRegularizer=Gt(this.pointwiseRegularizer),t.depthwiseConstraint=ce(this.depthwiseConstraint),t.pointwiseConstraint=ce(this.pointwiseConstraint),t}};Hd.className="SeparableConv";var nm=class extends Hd{constructor(t){super(2,t)}};nm.className="SeparableConv2D";j.registerClass(nm);var sm=class r extends Kc{constructor(t){super(1,t),r.verifyArgs(t),this.inputSpec=[{ndim:3}]}getConfig(){let t=super.getConfig();return delete t.rank,delete t.dataFormat,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!jh(t.kernelSize,"number",1,1))throw new O(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(t.kernelSize)}.`)}};sm.className="Conv1D";j.registerClass(sm);var im=class extends St{constructor(t){super(t),typeof t.cropping=="number"?this.cropping=[[t.cropping,t.cropping],[t.cropping,t.cropping]]:typeof t.cropping[0]=="number"?this.cropping=[[t.cropping[0],t.cropping[0]],[t.cropping[1],t.cropping[1]]]:this.cropping=t.cropping,this.dataFormat=t.dataFormat===void 0?"channelsLast":t.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(t){return this.dataFormat==="channelsFirst"?[t[0],t[1],t[2]-this.cropping[0][0]-this.cropping[0][1],t[3]-this.cropping[1][0]-this.cropping[1][1]]:[t[0],t[1]-this.cropping[0][0]-this.cropping[0][1],t[2]-this.cropping[1][0]-this.cropping[1][1],t[3]]}call(t,e){return M(()=>{if(t=xt(t),this.dataFormat==="channelsLast"){let o=Ep(t,this.cropping[0][0],t.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return Ep(o,this.cropping[1][0],t.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}else{let o=Ep(t,this.cropping[0][0],t.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return Ep(o,this.cropping[1][0],t.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){let t={cropping:this.cropping,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};im.className="Cropping2D";j.registerClass(im);var am=class extends St{constructor(t){super(t),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=t.size==null?this.DEFAULT_SIZE:t.size,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ne(this.dataFormat),this.interpolation=t.interpolation==null?"nearest":t.interpolation,mT(this.interpolation)}computeOutputShape(t){if(this.dataFormat==="channelsFirst"){let e=t[2]==null?null:this.size[0]*t[2],o=t[3]==null?null:this.size[1]*t[3];return[t[0],t[1],e,o]}else{let e=t[1]==null?null:this.size[0]*t[1],o=t[2]==null?null:this.size[1]*t[2];return[t[0],e,o,t[3]]}}call(t,e){return M(()=>{let o=xt(t),n=o.shape;if(this.dataFormat==="channelsFirst"){o=At(o,[0,2,3,1]);let s=this.size[0]*n[2],i=this.size[1]*n[3],a=this.interpolation==="nearest"?zr.resizeNearestNeighbor(o,[s,i]):zr.resizeBilinear(o,[s,i]);return At(a,[0,3,1,2])}else{let s=this.size[0]*n[1],i=this.size[1]*n[2];return this.interpolation==="nearest"?zr.resizeNearestNeighbor(o,[s,i]):zr.resizeBilinear(o,[s,i])}})}getConfig(){let t={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}};am.className="UpSampling2D";j.registerClass(am);function hV(r,t,e=[1,1],o="valid",n,s){return M(()=>{n==null&&(n=xr()),ne(n);let i=lm(r,n);if(r.rank!==4)throw new O(`Input for depthwiseConv2d is required to be 4-D, but is instead ${r.rank}-D`);if(t.rank!==4)throw new O(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return i=is(i,t,e,o==="same"?"same":"valid","NHWC",s),n==="channelsFirst"&&(i=At(i,[0,3,1,2])),i})}var cm=class extends em{constructor(t){super(2,t),this.depthwiseKernel=null,this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=Ht(t.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=ue(t.depthwiseConstraint),this.depthwiseRegularizer=Yt(t.depthwiseRegularizer)}build(t){if(t=kt(t),t.length<4)throw new O(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(t)}.`);let e=this.dataFormat==="channelsFirst"?1:3;if(t[e]==null||t[e]<0)throw new O(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${t[e]}).`);let o=t[e],n=[this.kernelSize[0],this.kernelSize[1],o,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",n,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[o*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return M(()=>{t=xt(t);let o=hV(t,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(o=yr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),o})}computeOutputShape(t){t=kt(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[1]*this.depthMultiplier:t[3]*this.depthMultiplier,s=vr(e,this.kernelSize[0],this.padding,this.strides[0]),i=vr(o,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat==="channelsFirst"?[t[0],n,s,i]:[t[0],s,i,n]}getConfig(){let t=super.getConfig();return t.depthMultiplier=this.depthMultiplier,t.depthwiseInitializer=Jt(this.depthwiseInitializer),t.depthwiseRegularizer=Gt(this.depthwiseRegularizer),t.depthwiseConstraint=ce(this.depthwiseRegularizer),t}};cm.className="DepthwiseConv2D";j.registerClass(cm);function kw(r,t,e,o){if(Array.isArray(r)){if(t!=null||e!=null)throw new O("When inputs is an array, neither initialState or constants should be provided");o!=null&&(e=r.slice(r.length-o,r.length),r=r.slice(0,r.length-o)),r.length>1&&(t=r.slice(1,r.length)),r=r[0]}function n(s){return s==null||Array.isArray(s)?s:[s]}return t=n(t),e=n(e),{inputs:r,initialState:t,constants:e}}function Ew(r,t,e,o=!1,n,s,i=!1,a=!1){return M(()=>{let l=t.shape.length;if(l<3)throw new O(`Input should be at least 3D, but is ${l}D.`);let c=[1,0].concat(gr(2,l));if(t=At(t,c),s!=null)throw new Ct("The rnn() functoin of the deeplearn.js backend does not support constants yet.");i&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),n!=null&&(n=Q(Q(n,"bool"),"float32"),n.rank===l-1&&(n=Se(n,-1)),n=At(n,c)),o&&(t=Yr(t,0),n!=null&&(n=Yr(n,0)));let u=[],p,m=e,f=t.shape[0],h=ir(t),g;n!=null&&(g=ir(n));for(let x=0;x<f;++x){let b=h[x],C=M(()=>r(b,m));if(n==null)p=C[0],m=C[1];else{let w=M(()=>{let S=g[x],E=ut(Le(S),S),A=J(R(C[0],S),R(m[0],E)),$=m.map((_,L)=>J(R(C[1][L],S),R(_,E)));return{output:A,newStates:$}});p=w.output,m=w.newStates}a&&u.push(p)}let d;return a&&(d=ke(u,1)),[p,d,m]})}var Lo=class r extends St{constructor(t){super(t);let e;if(t.cell==null)throw new O("cell property is missing for the constructor of RNN.");if(Array.isArray(t.cell)?e=new Zc({cells:t.cell}):e=t.cell,e.stateSize==null)throw new O("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=e,this.returnSequences=t.returnSequences==null?!1:t.returnSequences,this.returnState=t.returnState==null?!1:t.returnState,this.goBackwards=t.goBackwards==null?!1:t.goBackwards,this._stateful=t.stateful==null?!1:t.stateful,this.unroll=t.unroll==null?!1:t.unroll,this.supportsMasking=!0,this.inputSpec=[new Xt({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;return gr(0,t).map(e=>null)}else return this.states_}setStates(t){this.states_=t}computeOutputShape(t){nd(t)&&(t=t[0]),t=t;let e=this.cell.stateSize;Array.isArray(e)||(e=[e]);let o=e[0],n;if(this.returnSequences?n=[t[0],t[1],o]:n=[t[0],o],this.returnState){let s=[];for(let i of e)s.push([t[0],i]);return[n].concat(s)}else return n}computeMask(t,e){return M(()=>{Array.isArray(e)&&(e=e[0]);let o=this.returnSequences?e:null;if(this.returnState){let n=this.states.map(s=>null);return[o].concat(n)}else return o})}get states(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,e=[];for(let o=0;o<t;++o)e.push(null);return e}else return this.states_}set states(t){this.states_=t}build(t){if(this.numConstants!=null)throw new Ct("Constants support is not implemented in RNN yet.");nd(t)&&(t=t[0]),t=t;let o=this.stateful?t[0]:null,n=t.slice(2);this.inputSpec[0]=new Xt({shape:[o,null,...n]});let s=[t[0]].concat(t.slice(2));this.cell.build(s);let i;if(Array.isArray(this.cell.stateSize)?i=this.cell.stateSize:i=[this.cell.stateSize],this.stateSpec!=null){if(!y.arraysEqual(this.stateSpec.map(a=>a.shape[a.shape.length-1]),i))throw new O(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=i.map(a=>new Xt({shape:[null,a]}));this.stateful&&this.resetStates()}resetStates(t,e=!1){M(()=>{if(!this.stateful)throw new Zr("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape[0];if(o==null)throw new O("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>ee([o,n])):this.states_=[ee([o,this.cell.stateSize])];else if(t==null)wt(this.states_),this.keptStates!=null&&(wt(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>ee([o,n])):this.states_[0]=ee([o,this.cell.stateSize]);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new O(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e===!0?this.keptStates.push(this.states_.slice()):wt(this.states_);for(let n=0;n<this.states_.length;++n){let s=t[n],i=Array.isArray(this.cell.stateSize)?this.cell.stateSize[n]:this.cell.stateSize,a=[o,i];if(!y.arraysEqual(s.shape,a))throw new O(`State ${n} is incompatible with layer ${this.name}: expected shape=${a}, received shape=${s.shape}`);this.states_[n]=s}}this.states_=this.states_.map(n=>Fe(n.clone()))})}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=kw(t,o,n,this.numConstants);t=s.inputs,o=s.initialState,n=s.constants;let i=[],a=[];if(o!=null){e.initialState=o,i=i.concat(o),this.stateSpec=[];for(let c of o)this.stateSpec.push(new Xt({shape:c.shape}));a=a.concat(this.stateSpec)}if(n!=null&&(e.constants=n,i=i.concat(n),this.numConstants=n.length),i[0]instanceof cr){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let m=super.apply(c,e);return this.inputSpec=p,m}else return super.apply(t,e)}call(t,e){return M(()=>{let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;t=xt(t),s==null&&(this.stateful?s=this.states_:s=this.getInitialState(t));let i=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(s.length!==i)throw new O(`RNN Layer has ${i} state(s) but was passed ${s.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");let a={training:n},c=Ew((h,g)=>{let d=this.cell.call([h].concat(g),a);return[d[0],d.slice(1)]},t,s,this.goBackwards,o,null,this.unroll,this.returnSequences),u=c[0],p=c[1],m=c[2];this.stateful&&this.resetStates(m,n);let f=this.returnSequences?p:u;return this.returnState?[f].concat(m):f})}getInitialState(t){return M(()=>{let e=ee(t.shape);return e=lt(e,[1,2]),e=ms(e),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(o=>o>1?ed(e,[1,o]):e):this.cell.stateSize>1?[ed(e,[1,this.cell.stateSize])]:[e]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(t)}getConfig(){let t=super.getConfig(),e={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(e.numConstants=this.numConstants);let o=this.cell.getConfig();return this.getClassName()===r.className&&(e.cell={className:this.cell.getClassName(),config:o}),Object.assign(Object.assign(Object.assign({},o),t),e)}static fromConfig(t,e,o={}){let n=e.cell,s=Ir(n,o);return new t(Object.assign(e,{cell:s}))}};Lo.className="RNN";j.registerClass(Lo);var Ai=class extends St{},Xc=class extends Ai{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,ye(this.units,"units"),this.activation=_o(t.activation==null?this.DEFAULT_ACTIVATION:t.activation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Ht(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Ht(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Ht(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Yt(t.kernelRegularizer),this.recurrentRegularizer=Yt(t.recurrentRegularizer),this.biasRegularizer=Yt(t.biasRegularizer),this.kernelConstraint=ue(t.kernelConstraint),this.recurrentConstraint=ue(t.recurrentConstraint),this.biasConstraint=ue(t.biasConstraint),this.dropout=Aa([1,Ro([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Aa([1,Ro([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=kt(t),this.kernel=this.addWeight("kernel",[t[t.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return M(()=>{if(t=t,t.length!==2)throw new O(`SimpleRNNCell expects 2 input Tensors, got ${t.length}.`);let o=t[1];t=t[0];let n=e.training==null?!1:e.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ds({ones:()=>Le(t),rate:this.dropout,training:n,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ds({ones:()=>Le(o),rate:this.recurrentDropout,training:n,dropoutFunc:this.dropoutFunc}));let s,i=this.dropoutMask,a=this.recurrentDropoutMask;i!=null?s=ho(R(t,i),this.kernel.read()):s=ho(t,this.kernel.read()),this.bias!=null&&(s=yr(s,this.bias.read())),a!=null&&(o=R(o,a));let l=J(s,ho(o,this.recurrentKernel.read()));return this.activation!=null&&(l=this.activation.apply(l)),[l,l]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:Fo(this.activation),useBias:this.useBias,kernelInitializer:Jt(this.kernelInitializer),recurrentInitializer:Jt(this.recurrentInitializer),biasInitializer:Jt(this.biasInitializer),kernelRegularizer:Gt(this.kernelRegularizer),recurrentRegularizer:Gt(this.recurrentRegularizer),biasRegularizer:Gt(this.biasRegularizer),activityRegularizer:Gt(this.activityRegularizer),kernelConstraint:ce(this.kernelConstraint),recurrentConstraint:ce(this.recurrentConstraint),biasConstraint:ce(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},t),e)}};Xc.className="SimpleRNNCell";j.registerClass(Xc);var um=class extends Lo{constructor(t){t.cell=new Xc(t),super(t)}call(t,e){return M(()=>{this.cell.dropoutMask!=null&&(wt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(wt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return new t(e)}};um.className="SimpleRNN";j.registerClass(um);var Yc=class extends Ai{constructor(t){if(super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.resetAfter)throw new O("GRUCell does not support reset_after parameter set to true.");this.units=t.units,ye(this.units,"units"),this.activation=_o(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=_o(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Ht(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Ht(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Ht(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Yt(t.kernelRegularizer),this.recurrentRegularizer=Yt(t.recurrentRegularizer),this.biasRegularizer=Yt(t.biasRegularizer),this.kernelConstraint=ue(t.kernelConstraint),this.recurrentConstraint=ue(t.recurrentConstraint),this.biasConstraint=ue(t.biasConstraint),this.dropout=Aa([1,Ro([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Aa([1,Ro([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=kt(t);let e=t[t.length-1];this.kernel=this.addWeight("kernel",[e,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return M(()=>{if(t=t,t.length!==2)throw new O(`GRUCell expects 2 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training==null?!1:e.training,n=t[1];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ds({ones:()=>Le(t),rate:this.dropout,training:o,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ds({ones:()=>Le(n),rate:this.recurrentDropout,training:o,count:3,dropoutFunc:this.dropoutFunc}));let s=this.dropoutMask,i=this.recurrentDropoutMask,a,l,c;0<this.dropout&&this.dropout<1&&(t=R(t,s[0]));let u=ho(t,this.kernel.read());this.useBias&&(u=yr(u,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(n=R(n,i[0]));let p=this.recurrentKernel.read(),[m,f]=De(p,[2*this.units,this.units],p.rank-1),h=ho(n,m),[g,d,x]=De(u,3,u.rank-1),[b,C]=De(h,2,h.rank-1);a=this.recurrentActivation.apply(J(g,b)),l=this.recurrentActivation.apply(J(d,C));let w=ho(R(l,n),f);c=this.activation.apply(J(x,w));let S=J(R(a,n),R(J(1,Lt(a)),c));return[S,S]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:Fo(this.activation),recurrentActivation:Fo(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Jt(this.kernelInitializer),recurrentInitializer:Jt(this.recurrentInitializer),biasInitializer:Jt(this.biasInitializer),kernelRegularizer:Gt(this.kernelRegularizer),recurrentRegularizer:Gt(this.recurrentRegularizer),biasRegularizer:Gt(this.biasRegularizer),activityRegularizer:Gt(this.activityRegularizer),kernelConstraint:ce(this.kernelConstraint),recurrentConstraint:ce(this.recurrentConstraint),biasConstraint:ce(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},t),e)}};Yc.className="GRUCell";j.registerClass(Yc);var pm=class extends Lo{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new Yc(t),super(t)}call(t,e){return M(()=>{this.cell.dropoutMask!=null&&(wt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(wt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};pm.className="GRU";j.registerClass(pm);var $i=class extends Ai{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,ye(this.units,"units"),this.activation=_o(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=_o(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Ht(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Ht(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Ht(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=t.unitForgetBias,this.kernelRegularizer=Yt(t.kernelRegularizer),this.recurrentRegularizer=Yt(t.recurrentRegularizer),this.biasRegularizer=Yt(t.biasRegularizer),this.kernelConstraint=ue(t.kernelConstraint),this.recurrentConstraint=ue(t.recurrentConstraint),this.biasConstraint=ue(t.biasConstraint),this.dropout=Aa([1,Ro([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=Aa([1,Ro([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){var e;t=kt(t);let o=t[t.length-1];this.kernel=this.addWeight("kernel",[o,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint);let n;if(this.useBias){if(this.unitForgetBias){let s=this.biasInitializer,i=this.units;n=new(e=class extends br{apply(l,c){let u=s.apply([i]),p=new Da().apply([i]),m=s.apply([i*2]);return fw(fw(u,p),m)}},e.className="CustomInit",e)}else n=this.biasInitializer;this.bias=this.addWeight("bias",[this.units*4],null,n,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(t,e){return M(()=>{let o=e.training==null?!1:e.training;if(t=t,t.length!==3)throw new O(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let n=t[1],s=t[2];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ds({ones:()=>Le(t),rate:this.dropout,training:o,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ds({ones:()=>Le(n),rate:this.recurrentDropout,training:o,count:4,dropoutFunc:this.dropoutFunc}));let i=this.dropoutMask,a=this.recurrentDropoutMask,l,c,u,p;0<this.dropout&&this.dropout<1&&(t=R(t,i[0]));let m=ho(t,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(n=R(n,a[0])),m=J(m,ho(n,this.recurrentKernel.read())),this.useBias&&(m=yr(m,this.bias.read()));let[f,h,g,d]=De(m,4,m.rank-1);l=this.recurrentActivation.apply(f),c=this.recurrentActivation.apply(h),u=J(R(c,s),R(l,this.activation.apply(g))),p=this.recurrentActivation.apply(d);let x=R(p,this.activation.apply(u));return[x,x,u]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:Fo(this.activation),recurrentActivation:Fo(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Jt(this.kernelInitializer),recurrentInitializer:Jt(this.recurrentInitializer),biasInitializer:Jt(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:Gt(this.kernelRegularizer),recurrentRegularizer:Gt(this.recurrentRegularizer),biasRegularizer:Gt(this.biasRegularizer),activityRegularizer:Gt(this.activityRegularizer),kernelConstraint:ce(this.kernelConstraint),recurrentConstraint:ce(this.recurrentConstraint),biasConstraint:ce(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},t),e)}};$i.className="LSTMCell";j.registerClass($i);var mm=class extends Lo{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new $i(t),super(t)}call(t,e){return M(()=>{this.cell.dropoutMask!=null&&(wt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(wt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};mm.className="LSTM";j.registerClass(mm);var Zc=class extends Ai{constructor(t){super(t),this.cells=t.cells}get stateSize(){let t=[];for(let e of this.cells.slice().reverse())Array.isArray(e.stateSize)?t.push(...e.stateSize):t.push(e.stateSize);return t}call(t,e){return M(()=>{t=t;let o=t.slice(1),n=[];for(let a of this.cells.slice().reverse())Array.isArray(a.stateSize)?n.push(o.splice(0,a.stateSize.length)):n.push(o.splice(0,1));n.reverse();let s=[],i;for(let a=0;a<this.cells.length;++a){let l=this.cells[a];o=n[a],a===0?i=[t[0]].concat(o):i=[i[0]].concat(o),i=l.call(i,e),s.push(i.slice(1))}o=[];for(let a of s.slice().reverse())o.push(...a);return[i[0]].concat(o)})}build(t){nd(t)&&(t=t[0]),t=t;let e;this.cells.forEach((o,n)=>{Do(`RNNCell_${n}`,()=>{o.build(t),Array.isArray(o.stateSize)?e=o.stateSize[0]:e=o.stateSize,t=[t[0],e]})}),this.built=!0}getConfig(){let t=super.getConfig(),e=s=>({className:s.getClassName(),config:s.getConfig()}),n={cells:this.cells.map(e)};return Object.assign(Object.assign({},t),n)}static fromConfig(t,e,o={}){let n=[];for(let s of e.cells)n.push(Ir(s,o));return new t({cells:n})}get trainableWeights(){if(!this.trainable)return[];let t=[];for(let e of this.cells)t.push(...e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.cells)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.cells)e.push(...o.trainableWeights);return e.concat(t)}return t}getWeights(){let t=[];for(let e of this.cells)t.push(...e.weights);return Pp(t)}setWeights(t){let e=[];for(let o of this.cells){let n=o.weights.length,s=t.splice(n);for(let i=0;i<o.weights.length;++i)e.push([o.weights[i],s[i]])}zc(e)}};Zc.className="StackedRNNCells";j.registerClass(Zc);function ds(r){let{ones:t,rate:e,training:o=!1,count:n=1,dropoutFunc:s}=r,i=()=>s!=null?s(t(),e):od(t(),e),a=()=>Ti(i,t,o);return!n||n<=1?Fe(a().clone()):Array(n).fill(void 0).map(a).map(c=>Fe(c.clone()))}var dV=function(r,t){var e={};for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&t.indexOf(o)<0&&(e[o]=r[o]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,o=Object.getOwnPropertySymbols(r);n<o.length;n++)t.indexOf(o[n])<0&&Object.prototype.propertyIsEnumerable.call(r,o[n])&&(e[o[n]]=r[o[n]]);return e};var Kd=class extends Lo{constructor(t){if(t.unroll)throw new Ct("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(t.cell))throw new Ct("It is not possible at the moment to stack convolutional cells.");super(t),this.inputSpec=[new Xt({ndim:5})]}call(t,e){return M(()=>{if(this.cell.dropoutMask!=null&&(wt(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(wt(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),e&&e.constants)throw new O("ConvRNN2D cell does not support constants");let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}computeOutputShape(t){let e=this.computeSingleOutputShape(t);return this.returnSequences||(e=[e[0],...e.slice(2)]),this.returnState&&(e=[e,...Array(2).fill([t[0],...e.slice(-3)])]),e}getInitialState(t){return M(()=>{let{stateSize:e}=this.cell,o=t.shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)],i=ee(s);return Array.isArray(e)?Array(e.length).fill(i):[i]})}resetStates(t,e=!1){M(()=>{if(!this.stateful)throw new Zr("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)];if(o[0]==null)throw new O("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ee(s)):this.states_=[ee(s)];else if(t==null)wt(this.states_),this.keptStates!=null&&(wt(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>ee(s)):this.states_[0]=ee(s);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new O(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e?this.keptStates.push(this.states_.slice()):wt(this.states_);for(let a=0;a<this.states_.length;++a){let l=t[a],c=s;if(!y.arraysEqual(l.shape,c))throw new O(`State ${a} is incompatible with layer ${this.name}: expected shape=${c}, received shape=${l.shape}`);this.states_[a]=l}}this.states_=this.states_.map(a=>Fe(a.clone()))})}computeSingleOutputShape(t){let{dataFormat:e,filters:o,kernelSize:n,padding:s,strides:i,dilationRate:a}=this.cell,l=e==="channelsFirst",c=t[l?3:2],u=t[l?4:3],p=vr(c,n[0],s,i[0],a[0]),m=vr(u,n[1],s,i[1],a[1]);return[...t.slice(0,2),...l?[o,p,m]:[p,m,o]]}};Kd.className="ConvRNN2D";var Jc=class extends $i{constructor(t){let{filters:e,kernelSize:o,strides:n,padding:s,dataFormat:i,dilationRate:a}=t;super(Object.assign(Object.assign({},t),{units:e})),this.filters=e,ye(this.filters,"filters"),this.kernelSize=Ei(o,2,"kernelSize"),this.kernelSize.forEach(l=>ye(l,"kernelSize")),this.strides=Ei(n||1,2,"strides"),this.strides.forEach(l=>ye(l,"strides")),this.padding=s||"valid",dr(this.padding),this.dataFormat=i||"channelsLast",ne(this.dataFormat),this.dilationRate=Ei(a||1,2,"dilationRate"),this.dilationRate.forEach(l=>ye(l,"dilationRate"))}build(t){var e;t=kt(t);let o=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[o]==null)throw new O(`The channel dimension of the input should be defined. Found ${t[o]}`);let n=t[o],s=4,i=this.kernelSize.concat([n,this.filters*s]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let a=this.kernelSize.concat([this.filters,this.filters*s]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",a,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let l;if(this.unitForgetBias){let c=this.biasInitializer,u=this.filters;l=new(e=class extends br{apply(m,f){let h=c.apply([u]),g=fr([u]),d=c.apply([u*2]);return Ec([h,g,d])}},e.className="CustomInit",e)}else l=this.biasInitializer;this.bias=this.addWeight("bias",[this.filters*s],null,l,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(t,e){return M(()=>{if(t.length!==3)throw new O(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training||!1,n=t[0],s=t[1],i=t[2],a=4;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=ds({ones:()=>Le(n),rate:this.dropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let l=this.dropoutMask,c=(nt,P,V)=>!P||!P[V]?nt:R(P[V],nt),u=c(n,l,0),p=c(n,l,1),m=c(n,l,2),f=c(n,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=ds({ones:()=>Le(s),rate:this.recurrentDropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let h=this.recurrentDropoutMask,g=c(s,h,0),d=c(s,h,1),x=c(s,h,2),b=c(s,h,3),C=3,[w,S,E,A]=De(this.kernel.read(),a,C),[$,_,L,B]=this.useBias?De(this.bias.read(),a):[null,null,null,null];u=this.inputConv(u,w,$,this.padding),p=this.inputConv(p,S,_,this.padding),m=this.inputConv(m,E,L,this.padding),f=this.inputConv(f,A,B,this.padding);let[W,H,K,U]=De(this.recurrentKernel.read(),a,C);g=this.recurrentConv(g,W),d=this.recurrentConv(d,H),x=this.recurrentConv(x,K),b=this.recurrentConv(b,U);let X=this.recurrentActivation.apply(J(u,g)),et=this.recurrentActivation.apply(J(p,d)),Y=J(R(et,i),R(X,this.activation.apply(J(m,x)))),rt=R(this.recurrentActivation.apply(J(f,b)),this.activation.apply(Y));return[rt,rt,Y]})}getConfig(){let t=super.getConfig(),{units:e}=t,o=dV(t,["units"]),n={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},o),n)}inputConv(t,e,o,n){let s=_r(t,e,this.strides,n||"valid",this.dataFormat==="channelsFirst"?"NCHW":"NHWC",this.dilationRate);return o?yr(s,o,this.dataFormat):s}recurrentConv(t,e){return _r(t,e,1,"same",this.dataFormat==="channelsFirst"?"NCHW":"NHWC")}};Jc.className="ConvLSTM2DCell";j.registerClass(Jc);var fm=class extends Kd{constructor(t){let e=new Jc(t);super(Object.assign(Object.assign({},t),{cell:e}))}static fromConfig(t,e){return new t(e)}};fm.className="ConvLSTM2D";j.registerClass(fm);var Qc=class extends St{constructor(t){super(t),this.rate=Math.max(Math.min(t.rate,1),0),this.noiseShape=t.noiseShape,this.seed=t.seed,this.supportsMasking=!0}getNoiseShape(t){if(this.noiseShape==null)return this.noiseShape;let e=t.shape,o=[];for(let n=0;n<this.noiseShape.length;++n)o.push(this.noiseShape[n]==null?e[n]:this.noiseShape[n]);return o}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);if(0<this.rate&&this.rate<1){let n=e.training==null?!1:e.training,s=this.getNoiseShape(o);return Ti(()=>od(o,this.rate,s,this.seed),()=>o,n)}return t})}getConfig(){let t={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},e=super.getConfig();return Object.assign(t,e),t}dispose(){return super.dispose()}};Qc.className="Dropout";j.registerClass(Qc);var hm=class extends Qc{constructor(t){super(t),this.inputSpec=[{ndim:3}]}getNoiseShape(t){let e=t.shape;return[e[0],1,e[2]]}};hm.className="SpatialDropout1D";j.registerClass(hm);var dm=class extends St{constructor(t){if(super(t),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.batchInputShape==null&&t.inputShape==null&&t.inputDim!=null){let e=null;t.batchSize!=null&&(e=t.batchSize),this.batchInputShape=[e,t.inputDim]}this.units=t.units,ye(this.units,"units"),this.activation=_o(t.activation),t.useBias!=null&&(this.useBias=t.useBias),this.kernelInitializer=Ht(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=Ht(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=ue(t.kernelConstraint),this.biasConstraint=ue(t.biasConstraint),this.kernelRegularizer=Yt(t.kernelRegularizer),this.biasRegularizer=Yt(t.biasRegularizer),this.activityRegularizer=Yt(t.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(t){t=kt(t);let e=t[t.length-1];this.kernel==null&&(this.kernel=this.addWeight("kernel",[e,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:e}}],this.built=!0}computeOutputShape(t){t=kt(t);let e=t.slice();return e[e.length-1]=this.units,e}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t),n=Xh(this.activation.getClassName()),s;return n!=null?s=ho(o,this.kernel.read(),n,this.bias?this.bias.read():null):(s=ho(o,this.kernel.read()),this.bias!=null&&(s=yr(s,this.bias.read())),this.activation!=null&&(s=this.activation.apply(s))),s})}getConfig(){let t={units:this.units,activation:Fo(this.activation),useBias:this.useBias,kernelInitializer:Jt(this.kernelInitializer),biasInitializer:Jt(this.biasInitializer),kernelRegularizer:Gt(this.kernelRegularizer),biasRegularizer:Gt(this.biasRegularizer),activityRegularizer:Gt(this.activityRegularizer),kernelConstraint:ce(this.kernelConstraint),biasConstraint:ce(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}};dm.className="Dense";j.registerClass(dm);var gm=class extends St{constructor(t){t=t||{},super(t),this.inputSpec=[{minNDim:3}],this.dataFormat=t.dataFormat}computeOutputShape(t){t=kt(t);for(let e of t.slice(1))if(e==null)throw new O(`The shape of the input to "Flatten" is not fully defined (got ${t.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[t[0],fo(t,1)]}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);if(this.dataFormat==="channelsFirst"&&o.rank>1){let n=[0];for(let s=2;s<o.rank;++s)n.push(s);n.push(1),o=At(o,n)}return xT(o)})}getConfig(){let t={};this.dataFormat!=null&&(t.dataFormat=this.dataFormat);let e=super.getConfig();return Object.assign(t,e),t}};gm.className="Flatten";j.registerClass(gm);var xm=class extends St{constructor(t){super(t),this.supportsMasking=!0,this.activation=_o(t.activation)}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);return this.activation.apply(o)})}getConfig(){let t={activation:Fo(this.activation)},e=super.getConfig();return Object.assign(t,e),t}};xm.className="Activation";j.registerClass(xm);var ym=class extends St{constructor(t){super(t),this.n=t.n,this.inputSpec=[{ndim:2}]}computeOutputShape(t){return[t[0],this.n,t[1]]}call(t,e){return M(()=>(t=xt(t),dT(t,this.n)))}getConfig(){let t={n:this.n},e=super.getConfig();return Object.assign(t,e),t}};ym.className="RepeatVector";j.registerClass(ym);var bm=class extends St{constructor(t){super(t),this.targetShape=t.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(t){return t<0||t==null}fixUnknownDimension(t,e){let o="Total size of new array must be unchanged.",n=e.slice(),s=1,i=null;for(let l=0;l<n.length;++l){let c=n[l];if(this.isUnknown(c))if(i===null)i=l;else throw new O("Can only specifiy one unknown dimension.");else s*=c}let a=fo(t);if(i!==null){if(s===0||a%s!==0)throw new O(o);n[i]=a/s}else if(a!==s)throw new O(o);return n}computeOutputShape(t){let e=!1;for(let o=0;o<t.length;++o)if(this.isUnknown(t[o])){e=!0;break}return e?t.slice(0,1).concat(this.targetShape):t.slice(0,1).concat(this.fixUnknownDimension(t.slice(1),this.targetShape))}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t),n=o.shape,s=n.slice(0,1).concat(this.fixUnknownDimension(n.slice(1),this.targetShape));return F(o,s)})}getConfig(){let t={targetShape:this.targetShape},e=super.getConfig();return Object.assign(t,e),t}};bm.className="Reshape";j.registerClass(bm);var wm=class extends St{constructor(t){if(super(t),t.dims==null)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(t.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${t.dims} instead.`);let e=gr(1,t.dims.length+1);if(!y.arraysEqual(t.dims.slice().sort(),e))throw new Error("Invalid permutation `dims`: "+JSON.stringify(t.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=t.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new Xt({ndim:this.dims.length+1})]}computeOutputShape(t){t=kt(t);let e=t.slice();return this.dims.forEach((o,n)=>{e[n+1]=t[o]}),e}call(t,e){return At(xt(t),this.dimsIncludingBatch)}getConfig(){let t={dims:this.dims},e=super.getConfig();return Object.assign(t,e),t}};wm.className="Permute";j.registerClass(wm);var Cm=class extends St{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null?this.maskValue=t.maskValue==null?0:t.maskValue:this.maskValue=0}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={maskValue:this.maskValue};return Object.assign(e,t),e}computeMask(t,e){let o=xt(t);return Xl(Ii(o,this.maskValue),-1)}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t),i=Xl(Ii(o,this.maskValue),-1,!0);return R(o,Q(i,o.dtype))})}};Cm.className="Masking";j.registerClass(Cm);var Sm=class extends St{constructor(t){if(super(t),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",t.batchInputShape==null&&t.inputShape==null){let e=null;t.batchSize!=null&&(e=t.batchSize),t.inputLength==null?this.batchInputShape=[e,null]:this.batchInputShape=[e].concat(Bt(t.inputLength))}this.inputDim=t.inputDim,ye(this.inputDim,"inputDim"),this.outputDim=t.outputDim,ye(this.outputDim,"outputDim"),this.embeddingsInitializer=Ht(t.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=Yt(t.embeddingsRegularizer),this.activityRegularizer=Yt(t.activityRegularizer),this.embeddingsConstraint=ue(t.embeddingsConstraint),this.maskZero=t.maskZero,this.supportsMasking=t.maskZero,this.inputLength=t.inputLength}build(t){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(t){}computeMask(t,e){return M(()=>this.maskZero?(t=xt(t),Ii(t,gt(t))):null)}computeOutputShape(t){if(t=kt(t),this.inputLength==null)return[...t,this.outputDim];let e=Bt(this.inputLength);if(e.length!==t.length-1)throw new O(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);{let o=0;for(let n=0;n<e.length;++n){let s=e[n],i=t[n+1];if(s!=null&&i!=null&&s!==i)throw new O(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);s==null&&(e[o]=i),o++}}return[t[0],...e,this.outputDim]}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);o.dtype!=="int32"&&(o=ar(o,"int32"));let n=rd(this.embeddings.read(),F(o,[o.size]));return F(n,kt(this.computeOutputShape(o.shape)))})}getConfig(){let t={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:Jt(this.embeddingsInitializer),embeddingsRegularizer:Gt(this.embeddingsRegularizer),activityRegularizer:Gt(this.activityRegularizer),embeddingsConstraint:ce(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},e=super.getConfig();return Object.assign(t,e),t}};Sm.className="Embedding";j.registerClass(Sm);var gs=class extends St{constructor(t){super(t||{}),this.supportsMasking=!0}mergeFunction(t){throw new Ct}computeElementwiseOpOutputShape(t,e){if(t==null||e==null)return null;if(t.length<e.length)return this.computeElementwiseOpOutputShape(e,t);if(e.length===0)return t;let o=t.slice(0,t.length-e.length);for(let n=0;n<e.length;++n){let s=t[t.length-e.length+n],i=e[n];if(s==null||i==null||s<0||i<0)o.push(null);else if(s===1)o.push(i);else if(i===1)o.push(s);else{if(s!==i)throw new O("Operands could not be broadcast together with shapes "+JSON.stringify(t)+" "+JSON.stringify(e));o.push(s)}}return o}build(t){if(Array.isArray(t)&&!Array.isArray(t[0])&&(t=[kt(t)]),t=t,t.length<2)throw new O(`A merge layer should be called on an Array of at least 2 inputs. Got ${t.length} input(s).`);let e=[];for(let s of t)s!=null&&s[0]!==null&&e.push(s[0]);if(e=mo(e),e.length>1)throw new O(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(t)}.`);let o=t[0]==null?null:t[0].slice(1);for(let s=1;s<t.length;++s){let i=t[s]==null?null:t[s].slice(1);o=this.computeElementwiseOpOutputShape(o,i)}let n=t.map(s=>s.length);t.indexOf(null)===-1&&mo(n).length===1?this.reshapeRequired=!1:this.reshapeRequired=!0}call(t,e){return M(()=>{if(t=t,this.reshapeRequired){let o=[],n=t.map(s=>s.rank);if(n.indexOf(null)===-1){let s=Ro(n);for(let i of t){let a=i.rank;for(let l=0;l<s-a;++l)i=ms(i,1);o.push(i)}return this.mergeFunction(o)}else{let s=!1;for(let l of t){let c=l.rank;if(c==null){let u=l.shape,p=u[0],m=u.slice(1).concat([p]),f=F(l,[p].concat(fo(u.slice(1))));f=At(f,[1,0]),f=F(f,m),o.push(f),s=!0}else if(c>1){let u=gr(1,c).concat([0]);o.push(At(l,u)),s=!0}else o.push(l)}let i=this.mergeFunction(o),a=i.rank;if(s){if(a==null){let l=i.shape,c=l.length,u=l[c-1],p=[u].concat(l.slice(0,l.length-1));i=F(At(F(i,[-1,u]),[1,0]),p)}else if(a>1){let l=[a-1].concat(gr(0,a-1));i=At(i,l)}}return i}}else return this.mergeFunction(t)})}computeOutputShape(t){t=t;let e;t[0]==null?e=null:e=t[0].slice(1);for(let n=1;n<t.length;++n){let s=t[n]==null?null:t[n].slice(1);e=this.computeElementwiseOpOutputShape(e,s)}let o=[];for(let n of t)n!=null&&n[0]!==null&&o.push(n[0]);return o=mo(o),o.length===1?e=o.concat(e):e=[null].concat(e),e}computeMask(t,e){return M(()=>{if(e==null)return null;if(!Array.isArray(e))throw new O("`mask` should be an Array");if(!Array.isArray(t))throw new O("`inputs` should be an Array");if(e.length!==t.length)throw new O(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${t.length} vs ${e.length})`);if(e.every(n=>n==null))return null;e=e.map(n=>n==null?n:Se(n,0));let o=e[0];for(let n=1;n<e.length-1;++n)o=sr(o,e[n]);return o})}},vm=class extends gs{constructor(t){super(t)}mergeFunction(t){return M(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=J(e,t[o]);return e})}};vm.className="Add";j.registerClass(vm);var Nm=class extends gs{constructor(t){super(t)}mergeFunction(t){return M(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=R(e,t[o]);return e})}};Nm.className="Multiply";j.registerClass(Nm);var Tm=class extends gs{constructor(t){super(t)}mergeFunction(t){return M(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=J(e,t[o]);return R(1/t.length,e)})}};Tm.className="Average";j.registerClass(Tm);var km=class extends gs{constructor(t){super(t)}mergeFunction(t){return M(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=Lr(e,t[o]);return e})}};km.className="Maximum";j.registerClass(km);var Em=class extends gs{constructor(t){super(t)}mergeFunction(t){return M(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=en(e,t[o]);return e})}};Em.className="Minimum";j.registerClass(Em);var Am=class extends gs{constructor(t){super(t),this.DEFAULT_AXIS=-1,t==null&&(t={}),this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){if(!(Array.isArray(t)&&Array.isArray(t[0]))||t.length===1)throw new O("A `Concatenate` layer should be called on a list of at least 2 inputs");t=t;let e=!0;for(let n of t)if(n!=null){e=!1;break}if(e)return;let o=[];for(let n=0;n<t.length;++n){let s=t[n].slice();s.splice(this.axis,1);let i=!1;for(let a of o)if(y.arraysEqual(a,s)){i=!0;break}i||o.push(s)}if(o.length>1)throw new O("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(t))}mergeFunction(t){return M(()=>Ec(t,this.axis))}computeOutputShape(t){if(!(Array.isArray(t)&&Array.isArray(t[0])))throw new O("A `Concatenate` layer should be called on a list of inputs.");let e=t,o=e[0].slice(),n=this.axis<0?o.length+this.axis:this.axis;for(let s of e.slice(1)){if(o[n]==null||s[n]==null){o[n]=null;break}o[n]+=s[n]}return o}computeMask(t,e){if(e==null)return null;if(!Array.isArray(e))throw new O("`mask` should be an array for Concatenate");if(!Array.isArray(t))throw new O("`inputs` should be an array for Concatenate");if(e.length!==t.length)throw new O(`Mismatch in the length of mask (${e.length}) and the legnth of inputs (${t.length})`);return M(()=>{let o=!0;if(e.forEach(i=>{if(i!=null){o=!1;return}}),o)return null;let n=[];for(let i=0;i<t.length;++i)e[i]==null?n.push(Q(Le(t[i]),"bool")):e[i].rank<t[i].rank?n.push(Se(e[i],-1)):n.push(e[i]);let s=Qt(n,this.axis);return Hu(s,-1,!1)})}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};Am.className="Concatenate";j.registerClass(Am);function Im(r,t){for(;r<0;)r+=t;return r}function gV(r,t,e){if(r.shape.length>3||t.shape.length>3)throw new Ct("batchDot is not implemented for tensors of 4D or higher rank yet");if(y.assert(r.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${r.shape.length}`),y.assert(r.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),typeof e=="number"&&(e=[e,e]),r.dtype==="complex64"||t.dtype==="complex64")throw new Ct("batchDot is not implemented for complex64-type Tensors yet.");let o=r.shape.length,n=t.shape.length;e==null&&(e=[o-1,n-2]);let s=e;return M(()=>{let i;if(o>n){i=o-n;let l=[];for(let c=0;c<i;++c)l.push(1);t=F(t,t.shape.concat(l))}else if(n>o){i=n-o;let l=[];for(let c=0;c<i;++c)l.push(1);r=F(r,r.shape.concat(l))}else i=0;let a;if(r.shape.length===2&&t.shape.length===2)s[0]===s[1]?a=lt(R(r,t),s[0]):a=lt(R(At(r,[1,0]),t),s[1]);else{let l=s[0]!==r.shape.length-1,c=s[1]===t.shape.length-1;a=Mt(r,t,l,c)}if(i>0){let l;o>n?l=o+n-3:l=o-1;let c=[];for(let u=l;u<l+i;++u)c.push(u);a=Eo(a,c)}return a.shape.length===1&&(a=Se(a,1)),a})}var $m=class extends gs{constructor(t){super(t),this.axes=t.axes,this.normalize=t.normalize==null?!1:t.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){y.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0],o=t[1];if(e.length>3||o.length>3)throw new Ct("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);if(e[n[0]]!==o[n[1]])throw new O(`Dimension incompatibility: ${e[n[0]]} !== ${o[n[1]]}`)}mergeFunction(t){if(t.length!==2)throw new O(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${t.length} input(s).`);let e=t[0],o=t[1],n;return Array.isArray(this.axes)?n=this.axes.map((s,i)=>Im(s,t[i].shape.length)):n=[Im(this.axes,e.shape.length),Im(this.axes,o.shape.length)],this.normalize&&(e=Wp(e,n[0]),o=Wp(o,n[1])),gV(e,o,n)}interpretAxes(t,e){let o;return Array.isArray(this.axes)?o=this.axes:o=[Im(this.axes,t.length),Im(this.axes,e.length)],o}computeOutputShape(t){y.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0].slice(),o=t[1].slice();if(e.length>3||o.length>3)throw new Ct("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);e.splice(n[0],1),o.splice(n[1],1),o.splice(0,1);let s=e.concat(o);return s.length===1&&s.push(1),s}computeMask(t,e){return null}getConfig(){let t={axes:this.axes,normalize:this.normalize},e=super.getConfig();return Object.assign(t,e),t}};$m.className="Dot";j.registerClass($m);var Dm=class extends St{constructor(t){super(t),this.supportsMasking=!0,this.stddev=t.stddev}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={stddev:this.stddev};return Object.assign(e,t),e}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);return Ti(()=>J(Ac(o.shape,0,this.stddev),o),()=>o,e.training||!1)})}};Dm.className="GaussianNoise";j.registerClass(Dm);var Rm=class extends St{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return M(()=>{this.invokeCallHook(t,e);let o=xt(t);return this.rate>0&&this.rate<1?Ti(()=>{let s=Math.sqrt(this.rate/(1-this.rate));return R(o,Ac(o.shape,1,s))},()=>o,e.training||!1):o})}};Rm.className="GaussianDropout";j.registerClass(Rm);var Fm=class extends St{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate,this.noiseShape=t.noiseShape}_getNoiseShape(t){return this.noiseShape||xt(t).shape}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return M(()=>{if(this.rate<1&&this.rate>0){let o=this._getNoiseShape(t);return Ti(()=>{let s=xt(t),l=-1.6732632423543772*1.0507009873554805,c=Sr(ko(o),this.rate);c=ar(c,"float32");let u=((1-this.rate)*(1+this.rate*l**2))**-.5,p=-u*l*this.rate,m=J(R(s,c),R(J(c,-1),l));return J(R(m,u),p)},()=>xt(t),e.training||!1)}return t})}};Fm.className="AlphaDropout";j.registerClass(Fm);function _m(r,t,e,o,n,s=.001){let i;if(r.rank===2)i=ab(r,t,e,o,n,s);else if(r.rank===3)i=lb(r,t,e,o,n,s);else if(r.rank===4)i=cb(r,t,e,o,n,s);else throw new Ct(`batchNormalization is not implemented for array of rank ${r.rank} yet`);return i}function xV(r,t,e,o,n=.001){return M(()=>{let s=uc(r,o),i=s.mean,a=s.variance;return[_m(r,i,a,e,t,n),i,a]})}function yV(r,t,e,o,n=.001){return M(()=>{let s=uc(r,o),i=s.mean,a=s.variance,l=[];for(let h of gr(0,r.rank))o.indexOf(h)!==-1?l.push(1):l.push(r.shape[h]);let c=F(i,l),u=F(a,l),p=t==null?null:F(t,l),m=e==null?null:F(e,l);return[_m(r,c,u,m,p,n),i,a]})}function bV(r,t,e,o,n=.001){return y.arraysEqual(o.slice().sort(),gr(0,r.rank-1))?xV(r,t,e,o,n):yV(r,t,e,o,n)}var Om=class extends St{constructor(t){t==null&&(t={}),super(t),this.supportsMasking=!0,this.axis=t.axis==null?-1:t.axis,this.momentum=t.momentum==null?.99:t.momentum,this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Ht(t.betaInitializer||"zeros"),this.gammaInitializer=Ht(t.gammaInitializer||"ones"),this.movingMeanInitializer=Ht(t.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=Ht(t.movingVarianceInitializer||"ones"),this.betaConstraint=ue(t.betaConstraint),this.gammaConstraint=ue(t.gammaConstraint),this.betaRegularizer=Yt(t.betaRegularizer),this.gammaRegularizer=Yt(t.gammaRegularizer)}build(t){t=kt(t);let e=this.axis>=0?this.axis:this.axis+t.length,o=t[e];if(o==null)throw new O(`Axis ${e} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(t)}.`);this.inputSpec=[new Xt({ndim:t.length,axes:{[e]:o}})];let n=[o];this.scale&&(this.gamma=this.addWeight("gamma",n,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",n,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",n,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",n,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(t,e){return M(()=>{let o=e.training==null?!1:e.training,n=xt(t),s=n.shape,i=s.length,a=gr(0,i),l=this.axis>=0?this.axis:this.axis+i;a.splice(l,1);let c=uo(1,i);c[l]=s[l];let u=a.slice();u.sort();let p=!y.arraysEqual(u,gr(0,i).slice(0,i-1)),m=()=>{if(p){let b=F(this.movingMean.read(),c),C=F(this.movingVariance.read(),c),w=this.center?F(this.beta.read(),c):null,S=this.scale?F(this.gamma.read(),c):null;return _m(n,b,C,w,S,this.epsilon)}else return _m(n,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!o)return m();let[f,h,g]=bV(n,this.gamma.read(),this.beta.read(),a,this.epsilon),d=(b,C,w)=>{M(()=>{let S=1-w,E=b.read(),A=R(ut(E,C),S);b.write(ut(E,A))})};return d(this.movingMean,h,this.momentum),d(this.movingVariance,g,this.momentum),f})}getConfig(){let t={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Jt(this.betaInitializer),gammaInitializer:Jt(this.gammaInitializer),movingMeanInitializer:Jt(this.movingMeanInitializer),movingVarianceInitializer:Jt(this.movingVarianceInitializer),betaRegularizer:Gt(this.betaRegularizer),gammaRegularizer:Gt(this.gammaRegularizer),betaConstraint:ce(this.betaConstraint),gammaConstraint:ce(this.gammaConstraint)},e=super.getConfig();return Object.assign(t,e),t}};Om.className="BatchNormalization";j.registerClass(Om);var Lm=class extends St{constructor(t){if(t==null&&(t={}),super(t),this.axis=t.axis==null?-1:t.axis,typeof this.axis=="number"){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(let e of this.axis)if(!Number.isInteger(e))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Ht(t.betaInitializer||"zeros"),this.gammaInitializer=Ht(t.gammaInitializer||"ones"),this.betaRegularizer=Yt(t.betaRegularizer),this.gammaRegularizer=Yt(t.gammaRegularizer),this.supportsMasking=!0}build(t){t=kt(t);let e=t.length;typeof this.axis=="number"&&(this.axis=[this.axis]);for(let s=0;s<this.axis.length;++s)this.axis[s]<0&&(this.axis[s]+=e);for(let s of this.axis)if(s<0||s>=e)throw new Error(`Invalid axis: ${s}`);if(this.axis.length!==mo(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);let o=this.axis.map(s=>t[s]),n=!0;this.scale?this.gamma=this.addWeight("gamma",o,"float32",this.gammaInitializer,this.gammaRegularizer,n):this.gamma=null,this.center?this.beta=this.addWeight("beta",o,"float32",this.betaInitializer,this.betaRegularizer,n):this.beta=null,this.built=!0}call(t,e){let o=xt(t),n=o.shape,s=n.length;return M(()=>{let{mean:a,variance:l}=uc(o,this.axis,!0),c=uo(1,s);for(let g of this.axis)c[g]=n[g];let u=g=>g!=null&&g.shape.length!==s?F(g,c):g,p=this.scale?u(this.gamma.read()):null,m=this.center?u(this.beta.read()):null,f=[],h=[];for(let g=0;g<s;++g)this.axis.indexOf(g)!==-1?(f.push(n[g]),h.push(1)):(f.push(1),h.push(n[g]));return a=Qe(a,f),l=Qe(l,f),p!=null&&(p=Qe(p,h)),m!=null&&(m=Qe(m,h)),_m(o,a,l,m,p,this.epsilon)})}getConfig(){let t={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Jt(this.betaInitializer),gammaInitializer:Jt(this.gammaInitializer),betaRegularizer:Gt(this.betaRegularizer),gammaRegularizer:Gt(this.gammaRegularizer)},e=super.getConfig();return Object.assign(t,e),t}};Lm.className="LayerNormalization";j.registerClass(Lm);function wV(r,t,e){return M(()=>{if(r.rank!==4)throw new O(`temporalPadding expects input tensor to be 4-D, but received a ${r.rank}-D tensor.`);if(t==null&&(t=[[1,1],[1,1]]),t.length!==2||t[0].length!==2||t[1].length!==2)throw new O("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(e==null&&(e=xr()),e!=="channelsLast"&&e!=="channelsFirst")throw new O(`Unknown data format: ${e}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let o;return e==="channelsFirst"?o=[[0,0],[0,0],t[0],t[1]]:o=[[0,0],t[0],t[1],[0,0]],xa(r,o)})}var Pm=class extends St{constructor(t){if(t==null&&(t={}),super(t),this.dataFormat=t.dataFormat==null?xr():t.dataFormat,t.padding==null)this.padding=[[1,1],[1,1]];else if(typeof t.padding=="number")this.padding=[[t.padding,t.padding],[t.padding,t.padding]];else{if(t.padding=t.padding,t.padding.length!==2)throw new O(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${t.padding.length} array.`);let e,o;if(typeof t.padding[0]=="number")e=[t.padding[0],t.padding[0]],o=[t.padding[1],t.padding[1]];else{if(t.padding=t.padding,t.padding[0].length!==2)throw new O(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${t.padding[0].length} array.`);if(e=t.padding[0],t.padding[1].length!==2)throw new O(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${t.padding[1].length} array.`);o=t.padding[1]}this.padding=[e,o]}this.inputSpec=[new Xt({ndim:4})]}computeOutputShape(t){t=kt(t);let e,o;return this.dataFormat==="channelsFirst"?(t[2]!=null&&t[2]>=0?e=t[2]+this.padding[0][0]+this.padding[0][1]:e=null,t[3]!=null&&t[3]>=0?o=t[3]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],t[1],e,o]):(t[1]!=null&&t[1]>=0?e=t[1]+this.padding[0][0]+this.padding[0][1]:e=null,t[2]!=null&&t[2]>=0?o=t[2]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],e,o,t[3]])}call(t,e){return M(()=>wV(xt(t),this.padding,this.dataFormat))}getConfig(){let t={padding:this.padding,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};Pm.className="ZeroPadding2D";j.registerClass(Pm);function Jd(r,t,e,o,n,s){return M(()=>{ne(n),cw(s),dr(o),e==null&&(e=[1,1]),o==null&&(o="valid"),n==null&&(n=xr()),s==null&&(s="max"),r=lm(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=ga(r,t,e,a):i=ca(r,t,e,a),n==="channelsFirst"&&(i=At(i,[0,3,1,2])),i})}function ZT(r,t,e,o,n,s){return M(()=>{ne(n),cw(s),dr(o),e==null&&(e=[1,1,1]),o==null&&(o="valid"),n==null&&(n=xr()),s==null&&(s="max"),r=Tw(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=kb(r,t,e,a):i=ib(r,t,e,a),n==="channelsFirst"&&(i=At(i,[0,4,1,2,3])),i})}var qd=class extends St{constructor(t){if(t.poolSize==null&&(t.poolSize=2),super(t),typeof t.poolSize=="number")this.poolSize=[t.poolSize];else if(Array.isArray(t.poolSize)&&t.poolSize.length===1&&typeof t.poolSize[0]=="number")this.poolSize=t.poolSize;else throw new O(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.poolSize)}`);if(ye(this.poolSize,"poolSize"),t.strides==null)this.strides=this.poolSize;else if(typeof t.strides=="number")this.strides=[t.strides];else if(Array.isArray(t.strides)&&t.strides.length===1&&typeof t.strides[0]=="number")this.strides=t.strides;else throw new O(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.strides)}`);ye(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,dr(this.padding),this.inputSpec=[new Xt({ndim:3})]}computeOutputShape(t){t=kt(t);let e=vr(t[1],this.poolSize[0],this.padding,this.strides[0]);return[t[0],e,t[2]]}call(t,e){return M(()=>{this.invokeCallHook(t,e),t=ms(xt(t),2);let o=this.poolingFunction(xt(t),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return Eo(o,[2])})}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides},e=super.getConfig();return Object.assign(t,e),t}},zm=class extends qd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),Jd(t,e,o,n,s,"max")}};zm.className="MaxPooling1D";j.registerClass(zm);var Mm=class extends qd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),Jd(t,e,o,n,s,"avg")}};Mm.className="AveragePooling1D";j.registerClass(Mm);var jd=class extends St{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==2)throw new O(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides];ye(this.poolSize,"poolSize"),ye(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ne(this.dataFormat),dr(this.padding),this.inputSpec=[new Xt({ndim:4})]}computeOutputShape(t){t=kt(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2];return e=vr(e,this.poolSize[0],this.padding,this.strides[0]),o=vr(o,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o]:[t[0],e,o,t[3]]}call(t,e){return M(()=>(this.invokeCallHook(t,e),this.poolingFunction(xt(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},Bm=class extends jd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),Jd(t,e,o,n,s,"max")}};Bm.className="MaxPooling2D";j.registerClass(Bm);var Vm=class extends jd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),Jd(t,e,o,n,s,"avg")}};Vm.className="AveragePooling2D";j.registerClass(Vm);var Xd=class extends St{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==3)throw new O(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides,t.strides];ye(this.poolSize,"poolSize"),ye(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ne(this.dataFormat),dr(this.padding),this.inputSpec=[new Xt({ndim:5})]}computeOutputShape(t){t=kt(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[4]:t[3];return e=vr(e,this.poolSize[0],this.padding,this.strides[0]),o=vr(o,this.poolSize[1],this.padding,this.strides[1]),n=vr(n,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o,n]:[t[0],e,o,n,t[4]]}call(t,e){return M(()=>(this.invokeCallHook(t,e),this.poolingFunction(xt(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},Gm=class extends Xd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),ZT(t,e,o,n,s,"max")}};Gm.className="MaxPooling3D";j.registerClass(Gm);var Wm=class extends Xd{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ne(s),dr(n),ZT(t,e,o,n,s,"avg")}};Wm.className="AveragePooling3D";j.registerClass(Wm);var Yd=class extends St{constructor(t){super(t),this.inputSpec=[new Xt({ndim:3})]}computeOutputShape(t){return[t[0],t[2]]}call(t,e){throw new Ct}},Um=class extends Yd{constructor(t){super(t||{})}call(t,e){return M(()=>{let o=xt(t);return oe(o,1)})}};Um.className="GlobalAveragePooling1D";j.registerClass(Um);var Hm=class extends Yd{constructor(t){super(t||{})}call(t,e){return M(()=>{let o=xt(t);return Ke(o,1)})}};Hm.className="GlobalMaxPooling1D";j.registerClass(Hm);var Zd=class extends St{constructor(t){super(t),this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ne(this.dataFormat),this.inputSpec=[new Xt({ndim:4})]}computeOutputShape(t){return t=t,this.dataFormat==="channelsLast"?[t[0],t[3]]:[t[0],t[1]]}call(t,e){throw new Ct}getConfig(){let t={dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},Km=class extends Zd{call(t,e){return M(()=>{let o=xt(t);return this.dataFormat==="channelsLast"?oe(o,[1,2]):oe(o,[2,3])})}};Km.className="GlobalAveragePooling2D";j.registerClass(Km);var qm=class extends Zd{call(t,e){return M(()=>{let o=xt(t);return this.dataFormat==="channelsLast"?Ke(o,[1,2]):Ke(o,[2,3])})}};qm.className="GlobalMaxPooling2D";j.registerClass(qm);var Qd=class extends St{constructor(t){super(t),this.layer=t.layer}build(t){this.built=!0}get trainable(){return this.layer!=null?this.layer.trainable:!1}set trainable(t){this.layer!=null&&(this.layer.trainable=t)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(t){this.layer.setWeights(t)}getConfig(){let t={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},e=super.getConfig();return Object.assign(t,e),t}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(t)}static fromConfig(t,e,o={}){let n=e.layer,s=Ir(n,o);delete e.layer;let i={layer:s};return Object.assign(i,e),new t(i)}},jm=class extends Qd{constructor(t){super(t),this.supportsMasking=!0}build(t){if(t=kt(t),t.length<3)throw new O(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(t)}`);this.inputSpec=[{shape:t}];let e=[t[0]].concat(t.slice(2));this.layer.built||(this.layer.build(e),this.layer.built=!0),super.build(t)}computeOutputShape(t){t=kt(t);let e=[t[0]].concat(t.slice(2)),o=this.layer.computeOutputShape(e),n=t[1];return[o[0],n].concat(o.slice(1))}call(t,e){return M(()=>(t=xt(t),Ew((i,a)=>[xt(this.layer.call(i,e)),[]],t,[],!1,null,null,!1,!0)[1]))}};jm.className="TimeDistributed";j.registerClass(jm);function CV(r){nn(uT,"BidirectionalMergeMode",r)}var SV="concat",Xm=class extends Qd{constructor(t){super(t);let e=t.layer.getConfig(),o={};o.className=t.layer.getClassName(),o.config=e,this.forwardLayer=Ir(o),e.goBackwards=e.goBackwards!==!0;let n={};if(n.className=t.layer.getClassName(),n.config=e,this.backwardLayer=Ir(n),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=t.mergeMode===void 0?SV:t.mergeMode,CV(this.mergeMode),t.weights)throw new Ct("weights support is not implemented for Bidirectional layer yet.");this._stateful=t.layer.stateful,this.returnSequences=t.layer.returnSequences,this.returnState=t.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=t.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(t){this._trainable=t,this.forwardLayer!=null&&(this.forwardLayer.trainable=t),this.backwardLayer!=null&&(this.backwardLayer.trainable=t)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(t){let e=t.length,o=Math.floor(e/2);this.forwardLayer.setWeights(t.slice(0,o)),this.backwardLayer.setWeights(t.slice(o))}computeOutputShape(t){let e=this.forwardLayer.computeOutputShape(t);Array.isArray(e)&&Array.isArray(e[0])||(e=[e]),e=e;let o,n,s;return this.returnState&&(s=e.slice(1)),o=e[0],o=o,this.mergeMode==="concat"?(o[o.length-1]*=2,n=[o]):this.mergeMode==null?n=[o,o.slice()]:n=[o],this.returnState?this.mergeMode==null?n.concat(s).concat(s.slice()):[o].concat(s).concat(s.slice()):ze(n)}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=kw(t,o,n,this.numConstants);if(t=s.inputs,o=s.initialState,n=s.constants,Array.isArray(t)&&(o=t.slice(1),t=t[0]),(o==null||o.length===0)&&n==null)return super.apply(t,e);let i=[],a=[];if(o!=null){let c=o.length;if(c%2>0)throw new O("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");e.initialState=o,i.push(...o);let u=o.map(p=>new Xt({shape:p.shape}));this.forwardLayer.stateSpec=u.slice(0,c/2),this.backwardLayer.stateSpec=u.slice(c/2),a.push(...u)}if(n!=null)throw new Ct("Support for constants in Bidirectional layers is not implemented yet.");let l=i[0]instanceof cr;for(let c of i)if(c instanceof cr!==l)throw new O("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(l){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let m=super.apply(c,e);return this.inputSpec=p,m}else return super.apply(t,e)}call(t,e){return M(()=>{let o=e.initialState,n,s;if(o==null)n=this.forwardLayer.call(t,e),s=this.backwardLayer.call(t,e);else{let l=o.slice(0,o.length/2),c=o.slice(o.length/2);n=this.forwardLayer.call(t,Object.assign(e,{initialState:l})),s=this.backwardLayer.call(t,Object.assign(e,{initialState:c}))}let i;this.returnState&&(Array.isArray(n)&&(i=n.slice(1).concat(s.slice(1))),n=n[0],s=s[0]),this.returnSequences&&(s=Yr(s,1));let a;return this.mergeMode==="concat"?a=Ec([n,s]):this.mergeMode==="sum"?a=J(n,s):this.mergeMode==="ave"?a=R(.5,J(n,s)):this.mergeMode==="mul"?a=R(n,s):this.mergeMode==null&&(a=[n,s]),this.returnState?this.mergeMode==null?a.concat(i):[a].concat(i):a})}resetStates(t){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(t){Do(this.forwardLayer.name,()=>{this.forwardLayer.build(t)}),Do(this.backwardLayer.name,()=>{this.backwardLayer.build(t)}),this.built=!0}computeMask(t,e){Array.isArray(e)&&(e=e[0]);let o;if(this.returnSequences?this.mergeMode==null?o=[e,e]:o=e:this.mergeMode==null?o=[null,null]:o=null,this.returnState){let s=this.forwardLayer.states.map(i=>null);return Array.isArray(o)?o.concat(s).concat(s):[o].concat(s).concat(s)}else return o}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(t),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(t)}getConfig(){let t={mergeMode:this.mergeMode},e=super.getConfig();return Object.assign(t,e),t}static fromConfig(t,e){let o=Ir(e.layer);if(delete e.layer,e.numConstants!=null)throw new Ct("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");let n=e;return n.layer=o,new t(n)}};Xm.className="Bidirectional";j.registerClass(Xm);var Ym=class extends St{constructor(t){super(t),this.scale=t.scale,t.offset?this.offset=t.offset:this.offset=0}getConfig(){let t={scale:this.scale,offset:this.offset},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return M(()=>(t=xt(t),t.dtype!=="float32"&&(t=ar(t,"float32")),J(R(t,this.scale),this.offset)))}};Ym.className="Rescaling";j.registerClass(Ym);var{resizeBilinear:IV,cropAndResize:vV}=zr,Zm=class extends St{constructor(t){super(t),this.height=t.height,this.width=t.width}centerCrop(t,e,o,n,s,i,a,l){return M(()=>{let c,u=!1,p=e/i,m=o/a,f=(n+e)/i,h=(s+o)/a,g=[p,m,f,h],d=[];t.rank===3?(u=!0,c=ke([t])):c=t;for(let S=0;S<c.shape[0];S++)d.push(g);let x=Rr(d,[d.length,4]),b=cs(0,d.length,1,"int32"),w=vV(c,x,b,[n,s],"nearest");return u?ar(xt(ir(w)),l):ar(w,l)})}upsize(t,e,o,n){return M(()=>{let s=IV(t,[e,o]);return ar(s,n)})}call(t,e){return M(()=>{let o=xt(t),n=o.dtype,s=o.shape,i=s[s.length-3],a=s[s.length-2],l=0;i!==this.height&&(l=Math.floor((i-this.height)/2));let c=0;return a!==this.width&&(c=Math.floor((a-this.width)/2),c===0&&(c=1)),l>=0&&c>=0?this.centerCrop(o,l,c,this.height,this.width,i,a,n):this.upsize(t,this.height,this.width,n)})}getConfig(){let t={height:this.height,width:this.width},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=kt(t);let e=t.length-3,o=t.length-2;return t[e]=this.height,t[o]=this.width,t}};Zm.className="CenterCrop";j.registerClass(Zm);function JT(r,t,e,o){let n=xt(r);if(n.dtype!=="int32"&&(n=ar(n,"int32")),t==="int")return n;let s=n.shape;if(n.rank===0&&(n=Se(n,-1)),t==="oneHot"&&n.shape[n.shape.length-1]!==1&&(n=Se(n,-1)),n.rank>2)throw new O(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${s} which would result in output rank ${n.rank}.`);let i=["multiHot","oneHot"].includes(t),a=n,l;if(typeof o<"u"&&t==="count"?l=Ih(a,o,e,i):l=Ih(a,[],e,i),t!=="tfIdf")return l;if(o)return R(l,o);throw new O("When outputMode is 'tfIdf', weights must be provided.")}var Jm=class extends St{constructor(t){super(t),this.numTokens=t.numTokens,t.outputMode?this.outputMode=t.outputMode:this.outputMode="multiHot"}getConfig(){let t={numTokens:this.numTokens,outputMode:this.outputMode},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){return t=kt(t),t==null?[this.numTokens]:this.outputMode==="oneHot"&&t[t.length-1]!==1?(t.push(this.numTokens),t):(t[t.length-1]=this.numTokens,t)}call(t,e){return M(()=>{t=xt(t),t.dtype!=="int32"&&(t=ar(t,"int32"));let o;if(typeof e.countWeights<"u"){if(this.outputMode!=="count")throw new O(`countWeights is not used when outputMode !== count.
              Received countWeights=${e.countWeights}`);o=xt(e.countWeights)}let n=Ke(t),s=Ci(t),i=de(this.numTokens,n).bufferSync().get(0),a=Sr(s,0).bufferSync().get(0);if(!(i&&a))throw new O(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return JT(t,this.outputMode,this.numTokens,o)})}};Jm.className="CategoryEncoding";j.registerClass(Jm);var TV=["bilinear","nearest"],QT=new Set(TV),Qm=class extends St{constructor(t){if(super(t),this.height=t.height,this.width=t.width,t.interpolation)if(QT.has(t.interpolation))this.interpolation=t.interpolation;else throw new O(`Invalid interpolation parameter: ${t.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!t.cropToAspectRatio}computeOutputShape(t){t=kt(t);let e=t[2];return[this.height,this.width,e]}getConfig(){let t={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return M(()=>{let o=[this.height,this.width];if(this.interpolation==="bilinear")return zr.resizeBilinear(t,o,!this.cropToAspectRatio);if(this.interpolation==="nearest")return zr.resizeNearestNeighbor(t,o,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...QT]} are supported`)})}};Qm.className="Resizing";j.registerClass(Qm);var tf=class{constructor(t){this.seed=t}next(){if(this.seed!==void 0)return this.seed++}};tf.className="RandomSeed";var ef=class extends St{constructor(t){super(t),this.randomGenerator=new tf(t.seed)}getConfig(){let t={seed:this.randomGenerator.seed},e=super.getConfig();return Object.assign(t,e),t}};ef.className="BaseRandomLayer";var kV=["bilinear","nearest"],tk=new Set(kV),rf=class extends ef{constructor(t){super(t);let{factor:e,interpolation:o="bilinear"}=t;if(this.factor=e,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new O(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new O(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new O(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(o)if(tk.has(o))this.interpolation=o;else throw new O(`Invalid interpolation parameter: ${o} is not implemented`)}getConfig(){let t={factor:this.factor,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=kt(t);let e=t[2];return[this.imgHeight,-1,e]}call(t,e){return M(()=>{let o=xt(t);this.imgHeight=o.shape[o.shape.length-3];let n=o.shape[o.shape.length-2];this.widthFactor=ko([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let s=this.widthFactor.dataSync()[0]*n;s=Math.round(s);let i=[this.imgHeight,s];switch(this.interpolation){case"bilinear":return zr.resizeBilinear(t,i);case"nearest":return zr.resizeNearestNeighbor(t,i);default:throw new Error(`Interpolation is ${this.interpolation}
          but only ${[...tk]} are supported`)}})}};rf.className="RandomWidth";j.registerClass(rf);var FV=z();FV.registerFlag("KEEP_INTERMEDIATE_TENSORS",()=>!1,r=>{r&&console.warn("Keep intermediate tensors is ON. This will print the values of all intermediate tensors during model inference. Not all models support this mode. For details, check e2e/benchmarks/ model_config.js. This significantly impacts performance.")});var Aw;(function(r){r[r.DT_INVALID=0]="DT_INVALID",r[r.DT_FLOAT=1]="DT_FLOAT",r[r.DT_DOUBLE=2]="DT_DOUBLE",r[r.DT_INT32=3]="DT_INT32",r[r.DT_UINT8=4]="DT_UINT8",r[r.DT_INT16=5]="DT_INT16",r[r.DT_INT8=6]="DT_INT8",r[r.DT_STRING=7]="DT_STRING",r[r.DT_COMPLEX64=8]="DT_COMPLEX64",r[r.DT_INT64=9]="DT_INT64",r[r.DT_BOOL=10]="DT_BOOL",r[r.DT_QINT8=11]="DT_QINT8",r[r.DT_QUINT8=12]="DT_QUINT8",r[r.DT_QINT32=13]="DT_QINT32",r[r.DT_BFLOAT16=14]="DT_BFLOAT16",r[r.DT_QINT16=15]="DT_QINT16",r[r.DT_QUINT16=16]="DT_QUINT16",r[r.DT_UINT16=17]="DT_UINT16",r[r.DT_COMPLEX128=18]="DT_COMPLEX128",r[r.DT_HALF=19]="DT_HALF",r[r.DT_RESOURCE=20]="DT_RESOURCE",r[r.DT_VARIANT=21]="DT_VARIANT",r[r.DT_UINT32=22]="DT_UINT32",r[r.DT_UINT64=23]="DT_UINT64",r[r.DT_FLOAT_REF=101]="DT_FLOAT_REF",r[r.DT_DOUBLE_REF=102]="DT_DOUBLE_REF",r[r.DT_INT32_REF=103]="DT_INT32_REF",r[r.DT_UINT8_REF=104]="DT_UINT8_REF",r[r.DT_INT16_REF=105]="DT_INT16_REF",r[r.DT_INT8_REF=106]="DT_INT8_REF",r[r.DT_STRING_REF=107]="DT_STRING_REF",r[r.DT_COMPLEX64_REF=108]="DT_COMPLEX64_REF",r[r.DT_INT64_REF=109]="DT_INT64_REF",r[r.DT_BOOL_REF=110]="DT_BOOL_REF",r[r.DT_QINT8_REF=111]="DT_QINT8_REF",r[r.DT_QUINT8_REF=112]="DT_QUINT8_REF",r[r.DT_QINT32_REF=113]="DT_QINT32_REF",r[r.DT_BFLOAT16_REF=114]="DT_BFLOAT16_REF",r[r.DT_QINT16_REF=115]="DT_QINT16_REF",r[r.DT_QUINT16_REF=116]="DT_QUINT16_REF",r[r.DT_UINT16_REF=117]="DT_UINT16_REF",r[r.DT_COMPLEX128_REF=118]="DT_COMPLEX128_REF",r[r.DT_HALF_REF=119]="DT_HALF_REF",r[r.DT_RESOURCE_REF=120]="DT_RESOURCE_REF",r[r.DT_VARIANT_REF=121]="DT_VARIANT_REF",r[r.DT_UINT32_REF=122]="DT_UINT32_REF",r[r.DT_UINT64_REF=123]="DT_UINT64_REF"})(Aw||(Aw={}));var ek;(function(r){let t;(function(e){e[e.LEGACY=0]="LEGACY",e[e.V1=1]="V1",e[e.V2=2]="V2"})(t=r.CheckpointFormatVersion||(r.CheckpointFormatVersion={}))})(ek||(ek={}));var mk=ku(lp());var ck=ku(lp());function ok(r,t){return nk(r,t)}function nk(r,t,e=new Map,o=new Set){if(r==null)return null;if(typeof Blob=="function"&&r instanceof Blob)return r.slice();if(o.has(r))throw new Error("Circular references are not supported.");if(e.has(r))return e.get(r);let n=t(r);if(n.recurse&&n.value!==null)throw new Error("A deep map function may not return both a value and recurse=true.");if(n.recurse)if(tu(r)){let s=Array.isArray(r)?[]:{};o.add(r);for(let i in r){let a=r[i],l=nk(a,t,e,o);s[i]=l}return o.delete(r),r.__proto__&&(s.__proto__=r.__proto__),s}else throw new Error(`Can't recurse into non-iterable type: ${r}`);else return e.set(r,n.value),n.value}function sk(r,t=$w){return ik(r,t)}function ik(r,t,e=new Set){let o=r[0];if(e.has(o))throw new Error("Circular references are not supported.");let n=t(r);if(n.recurse&&n.value!==null)throw new Error("A deep zip function may not return both a value and recurse=true.");if(n.recurse)if(tu(o)){let s=Array.isArray(o)?[]:{};e.add(o);for(let i in o){let a=r.map(c=>c[i]),l=ik(a,t,e);s[i]=l}return e.delete(o),s}else throw new Error(`Can't recurse into non-iterable type: ${o}`);else return n.value}function $w(r){return r===null?null:tu(r[0])?{value:null,recurse:!0}:{value:r,recurse:!1}}function tu(r){let t=!1;if(z().get("IS_BROWSER"))t=r instanceof TextDecoder;else{let{StringDecoder:e}=rk();t=r instanceof e}return r!=null&&!ArrayBuffer.isView(r)&&(Array.isArray(r)||typeof r=="object"&&!(r instanceof _t)&&!(r instanceof Promise)&&!t)}function ak(r){return r==null||TG(r)||Array.isArray(r)||typeof r=="object"&&r instanceof _t||y.isTypedArray(r)}function TG(r){return r===null||typeof r!="object"&&typeof r!="function"}function lk(r){return ok(r,kG)}function kG(r){return r instanceof _t?{value:r.clone(),recurse:!1}:tu(r)?{value:null,recurse:!0}:{value:r,recurse:!1}}var eu=class{constructor(t){if(this.capacity=t,this.begin=0,this.end=0,t==null)throw new RangeError("Can't create a ring buffer of unknown capacity.");if(t<1)throw new RangeError("Can't create ring buffer of capacity < 1.");this.data=new Array(t),this.doubledCapacity=2*t}wrap(t){for(;t<0;)t+=this.doubledCapacity;return t%this.doubledCapacity}get(t){if(t<0)throw new RangeError("Can't get item at a negative index.");return this.data[t%this.capacity]}set(t,e){if(t<0)throw new RangeError("Can't set item at a negative index.");this.data[t%this.capacity]=e}length(){let t=this.end-this.begin;return t<0&&(t=this.doubledCapacity+t),t}isFull(){return this.length()===this.capacity}isEmpty(){return this.length()===0}push(t){if(this.isFull())throw new RangeError("Ring buffer is full.");this.set(this.end,t),this.end=this.wrap(this.end+1)}pushAll(t){for(let e of t)this.push(e)}pop(){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");this.end=this.wrap(this.end-1);let t=this.get(this.end);return this.set(this.end,void 0),t}unshift(t){if(this.isFull())throw new RangeError("Ring buffer is full.");this.begin=this.wrap(this.begin-1),this.set(this.begin,t)}shift(){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");let t=this.get(this.begin);return this.set(this.begin,void 0),this.begin=this.wrap(this.begin+1),t}shuffleExcise(t){if(this.isEmpty())throw new RangeError("Ring buffer is empty.");let e=this.wrap(this.begin+t),o=this.get(e);return this.set(e,this.pop()),o}};var of=class r extends eu{constructor(){super(r.INITIAL_CAPACITY)}isFull(){return!1}push(t){super.isFull()&&this.expand(),super.push(t)}unshift(t){super.isFull()&&this.expand(),super.unshift(t)}expand(){let t=this.capacity*2,e=new Array(t),o=this.length();for(let n=0;n<o;n++)e[n]=this.get(this.wrap(this.begin+n));this.data=e,this.capacity=t,this.doubledCapacity=2*this.capacity,this.begin=0,this.end=o}};of.INITIAL_CAPACITY=32;function uk(r){return new Dw(r)}function Ww(r){return new Rw(r)}function pk(r,t){return new rg(r,t)}var je=class{async toArray(){let t=[],e=await this.next();for(;!e.done;)t.push(e.value),e=await this.next();return t}async toArrayForTest(){let t=this.prefetch(100),e=[],o=await t.next();for(;!o.done;)e.push(o.value),o=await t.next();return e}async resolveFully(){let t=await this.next();for(;!t.done;)t=await this.next()}async resolveWhile(t){let e=await this.next(),o=t(e.value);for(;!e.done&&o;)e=await this.next(),o=t(e.value)}handleErrors(t){return new Mw(this,t)}filter(t){return new Pw(this,t)}map(t){return new zw(this,t)}mapAsync(t){return new eg(this,t)}serialMapAsync(t){return new eg(this,t).serial()}flatmap(t){return new Bw(this,t)}async forEachAsync(t){return this.map(t).resolveFully()}async serialForEach(t){return this.serialMapAsync(t).resolveWhile(e=>e===!0)}rowMajorBatch(t,e=!0){return new Lw(this,t,e)}columnMajorBatch(t,e=!0,o=$w){return this.rowMajorBatch(t,e).map(s=>sk(s,o))}concatenate(t,e){return new rg(uk([this,t]),e)}take(t){return t<0||t==null?this:new Ow(this,t)}skip(t){return t<0||t==null?this:new _w(this,t)}prefetch(t){return new og(this,t)}shuffle(t,e){return new Gw(this,t,e)}serial(){return new Fw(this)}},Dw=class extends je{constructor(t){super(),this.items=t,this.trav=0}summary(){return`Array of ${this.items.length} items`}async next(){if(this.trav>=this.items.length)return{value:null,done:!0};let t=this.items[this.trav];return this.trav++,{value:lk(t),done:!1}}},Rw=class extends je{constructor(t){super(),this.nextFn=t}summary(){return"Function call"}async next(){try{return this.nextFn()}catch(t){throw t.message=`Error thrown while iterating through a dataset: ${t.message}`,t}}},Fw=class extends je{constructor(t){super(),this.upstream=t,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Serial`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){return this.upstream.next()}},_w=class extends je{constructor(t,e){super(),this.upstream=t,this.maxCount=e,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Skip`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.count++<this.maxCount;){let t=await this.upstream.next();if(t.done)return t;wt(t.value)}return this.upstream.next()}},Ow=class extends je{constructor(t,e){super(),this.upstream=t,this.maxCount=e,this.count=0}summary(){return`${this.upstream.summary()} -> Take`}async next(){return this.count++>=this.maxCount?{value:null,done:!0}:this.upstream.next()}},Lw=class extends je{constructor(t,e,o=!0){super(),this.upstream=t,this.batchSize=e,this.enableSmallLastBatch=o,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> RowMajorBatch`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){let t=[];for(;t.length<this.batchSize;){let e=await this.upstream.next();if(e.done)return this.enableSmallLastBatch&&t.length>0?{value:t,done:!1}:{value:null,done:!0};t.push(e.value)}return{value:t,done:!1}}},Pw=class extends je{constructor(t,e){super(),this.upstream=t,this.predicate=e,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> Filter`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;){let t=await this.upstream.next();if(t.done||this.predicate(t.value))return t;wt(t.value)}}},zw=class extends je{constructor(t,e){super(),this.upstream=t,this.transform=e}summary(){return`${this.upstream.summary()} -> Map`}async next(){let t=await this.upstream.next();if(t.done)return{value:null,done:!0};let e=oo.getTensorsInContainer(t.value),o=this.transform(t.value),n=oo.getTensorsInContainer(o);for(let s of e)oo.isTensorInList(s,n)||s.dispose();return{value:o,done:!1}}},Mw=class extends je{constructor(t,e){super(),this.upstream=t,this.handler=e,this.count=0,this.lastRead=Promise.resolve({value:null,done:!1})}summary(){return`${this.upstream.summary()} -> handleErrors`}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;;)try{return await this.upstream.next()}catch(t){if(!this.handler(t))return{value:null,done:!0}}}},eg=class extends je{constructor(t,e){super(),this.upstream=t,this.transform=e}summary(){return`${this.upstream.summary()} -> AsyncMap`}async next(){let t=await this.upstream.next();if(t.done)return{value:null,done:!0};let e=oo.getTensorsInContainer(t.value),o=await this.transform(t.value),n=oo.getTensorsInContainer(o);for(let s of e)oo.isTensorInList(s,n)||s.dispose();return{value:o,done:!1}}},nf=class extends je{constructor(){super(),this.outputQueue=new of,this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}async serialNext(){for(;this.outputQueue.length()===0;)if(!await this.pump())return{value:null,done:!0};return{value:this.outputQueue.shift(),done:!1}}},Bw=class extends nf{constructor(t,e){super(),this.upstream=t,this.transform=e}summary(){return`${this.upstream.summary()} -> Flatmap`}async pump(){let t=await this.upstream.next();if(t.done)return!1;let e=oo.getTensorsInContainer(t.value),o=this.transform(t.value),n=oo.getTensorsInContainer(o);this.outputQueue.pushAll(o);for(let s of e)oo.isTensorInList(s,n)||s.dispose();return!0}},rg=class extends je{constructor(t,e){super(),this.baseErrorHandler=e,this.lastRead=null,this.iterator=null,this.moreIterators=t}summary(){return"TODO: fill in upstream of chained summaries -> Chained"}async next(){return this.lastRead=this.readFromChain(this.lastRead),this.lastRead}async readFromChain(t){if(await t,this.iterator==null){let o=await this.moreIterators.next();if(o.done)return{value:null,done:!0};this.iterator=o.value,this.baseErrorHandler!=null&&(this.iterator=this.iterator.handleErrors(this.baseErrorHandler))}let e=await this.iterator.next();return e.done?(this.iterator=null,this.readFromChain(t)):e}},Vw;(function(r){r[r.FAIL=0]="FAIL",r[r.SHORTEST=1]="SHORTEST",r[r.LONGEST=2]="LONGEST"})(Vw||(Vw={}));var og=class extends je{constructor(t,e){super(),this.upstream=t,this.bufferSize=e,this.buffer=new eu(e)}summary(){return`${this.upstream.summary()} -> Prefetch`}refill(){for(;!this.buffer.isFull();){let t=this.upstream.next();this.buffer.push(t)}}next(){return this.refill(),this.buffer.shift()}},Gw=class extends og{constructor(t,e,o){super(t,e),this.upstream=t,this.windowSize=e,this.upstreamExhausted=!1,this.random=ck.alea(o||y.now().toString()),this.lastRead=Promise.resolve({value:null,done:!1})}async next(){return this.lastRead=this.lastRead.then(()=>this.serialNext()),this.lastRead}randomInt(t){return Math.floor(this.random()*t)}chooseIndex(){return this.randomInt(this.buffer.length())}async serialNext(){for(this.upstreamExhausted||this.refill();!this.buffer.isEmpty();){let t=this.chooseIndex(),e=await this.buffer.shuffleExcise(t);if(e.done)this.upstreamExhausted=!0;else return this.refill(),e}return{value:null,done:!0}}};var La=class{constructor(){this.size=null}batch(t,e=!0){let o=this;y.assert(t>0,()=>`batchSize needs to be positive, but it is
      ${t}`);let n;return this.size===1/0||this.size==null?n=this.size:e?n=Math.ceil(this.size/t):n=Math.floor(this.size/t),Po(async()=>(await o.iterator()).columnMajorBatch(t,e,AG),n)}concatenate(t){let e=this,o;return this.size===1/0||t.size===1/0?o=1/0:this.size!=null&&t.size!=null?o=this.size+t.size:o=null,Po(async()=>(await e.iterator()).concatenate(await t.iterator()),o)}filter(t){let e=this,o;return this.size===1/0?o=1/0:o=null,Po(async()=>(await e.iterator()).filter(n=>M(()=>t(n))),o)}async forEachAsync(t){return(await this.iterator()).forEachAsync(t)}map(t){let e=this;return Po(async()=>(await e.iterator()).map(o=>M(()=>t(o))),this.size)}mapAsync(t){let e=this;return Po(async()=>(await e.iterator()).mapAsync(t),this.size)}prefetch(t){if(t==null)throw new RangeError("`Dataset.prefetch()` requires bufferSize to be specified.");let e=this;return Po(async()=>(await e.iterator()).prefetch(t),this.size)}repeat(t){let e=this,o;return this.size!=null&&t>0?o=this.size*t:t===0?o=0:this.size!=null&&(t===void 0||t<0)?o=1/0:o=null,Po(async()=>{let n=Ww(async()=>({value:await e.iterator(),done:!1}));return pk(n.take(t))},o)}skip(t){let e=this,o;return this.size!=null&&t>=0&&this.size>=t?o=this.size-t:this.size!=null&&(this.size<t||t===void 0||t<0)?o=0:o=null,Po(async()=>(await e.iterator()).skip(t),o)}shuffle(t,e,o=!0){if(t==null||t<0)throw this.size==null?new RangeError("`Dataset.shuffle()` requires bufferSize to be specified."):new RangeError(`\`Dataset.shuffle()\` requires bufferSize to be specified.  If your data fits in main memory (for regular JS objects), and/or GPU memory (for \`tf.Tensor\`s), consider setting bufferSize to the dataset size (${this.size} elements)`);let n=this,s=mk.alea(e||y.now().toString());return Po(async()=>{let i=s.int32();return o&&(i+=s.int32()),(await n.iterator()).shuffle(t,i.toString())},this.size)}take(t){let e=this,o;return this.size!=null&&this.size>t?o=t:this.size!=null&&this.size<=t?o=this.size:o=null,Po(async()=>(await e.iterator()).take(t),o)}async toArray(){if(this.size===1/0)throw new Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArray()}async toArrayForTest(){if(this.size===1/0)throw new Error("Can not convert infinite data stream to array.");return(await this.iterator()).toArrayForTest()}};La.MAX_BUFFER_SIZE=1e4;function Po(r,t=null){return new class extends La{constructor(){super(...arguments),this.size=t}async iterator(){return r()}}}function AG(r){if(r===null)return null;let t=r[0];return ak(t)?{value:$G(r),recurse:!1}:{value:null,recurse:!0}}function $G(r){if(r.length===0)throw new Error("Can't make a batch of zero elements.");return r[0]instanceof _t?ke(r):Rr(r)}function tt(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}var BG=er.whereImpl,sf=class r extends dn{nextDataId(){return r.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new Mi(this,no())}write(t,e,o){this.firstUse&&(this.firstUse=!1,z().get("IS_NODE")&&I.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(i=>y.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return I.mergeRealAndImagArrays(n,s)}return y.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return dt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return dt(t.shape,t.dtype,e)}makeOutput(t,e,o){return no().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=y.now();return t(),{kernelMs:y.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){tt([t],"where");let e=this.readSync(t.dataId);return BG(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};sf.nextDataId=0;var w0={};Hr(w0,{addImpl:()=>Kw,bincountImpl:()=>nu,bincountReduceImpl:()=>ng,bitwiseAndImpl:()=>qw,castImpl:()=>Hw,ceilImpl:()=>jw,concatImpl:()=>sg,equalImpl:()=>Xw,expImpl:()=>Zw,expm1Impl:()=>Qw,floorDivImpl:()=>e0,floorImpl:()=>t0,gatherNdImpl:()=>ig,gatherV2Impl:()=>ag,greaterEqualImpl:()=>o0,greaterImpl:()=>r0,lessEqualImpl:()=>s0,lessImpl:()=>n0,linSpaceImpl:()=>lg,logImpl:()=>i0,maxImpl:()=>cg,maximumImpl:()=>a0,minimumImpl:()=>l0,multiplyImpl:()=>af,negImpl:()=>c0,notEqualImpl:()=>u0,prodImpl:()=>p0,raggedGatherImpl:()=>ug,raggedRangeImpl:()=>pg,raggedTensorToTensorImpl:()=>mg,rangeImpl:()=>fg,rsqrtImpl:()=>f0,scatterImpl:()=>zo,sigmoidImpl:()=>Wk,simpleAbsImpl:()=>Uw,sliceImpl:()=>d0,sparseFillEmptyRowsImpl:()=>hg,sparseReshapeImpl:()=>dg,sparseSegmentReductionImpl:()=>iu,sqrtImpl:()=>Kk,squaredDifferenceImpl:()=>g0,staticRegexReplaceImpl:()=>x0,stridedSliceImpl:()=>gg,stringNGramsImpl:()=>xg,stringSplitImpl:()=>yg,stringToHashBucketFastImpl:()=>bg,subImpl:()=>b0,tileImpl:()=>wg,topKImpl:()=>Cg,transposeImpl:()=>su,uniqueImpl:()=>Sg});function Uw(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var VG=r=>{let{x:t}=r.inputs,e=r.backend;tt(t,"abs");let o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=Uw(n),e.makeOutput(o,t.shape,t.dtype)},fk={kernelName:"Abs",backendName:"cpu",kernelFunc:VG};function Rt(r){return(t,e,o,n,s)=>{let i=I.assertAndGetBroadcastShape(t,e),a=i.length,l=y.computeStrides(i),c=y.sizeFromShape(i),u=y.getTypedArrayFromDType(s,c),p=t.length,m=e.length,f=y.computeStrides(t),h=y.computeStrides(e),g=I.getBroadcastDims(t,i),d=I.getBroadcastDims(e,i);if(g.length+d.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let b=y.indexToLoc(x,a,l),C=b.slice(-p);g.forEach(A=>C[A]=0);let w=y.locToIndex(C,p,f),S=b.slice(-m);d.forEach(A=>S[A]=0);let E=y.locToIndex(S,m,h);u[x]=r(o[w],n[E])}return[u,i]}}function Re(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=e.makeTensorInfo(o.shape,"complex64"),l=e.data.get(a.dataId);return l.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",i)},a}var hk={kernelName:il,backendName:"cpu",kernelFunc:Re};function ru(r,t,e="float32"){if(e==="complex64"){let n=ru(r,t,"float32"),s=ru(r,t,"float32");return Re({inputs:{real:n,imag:s},backend:r})}let o=y.makeZerosTypedArray(y.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function rr(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var dk={kernelName:Uo,backendName:"cpu",kernelFunc:rr};function yo(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var gk={kernelName:Al,backendName:"cpu",kernelFunc:yo};function Hw(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=y.toTypedArray([0],e),[s,i]=Rt((a,l)=>a!==l?1:0)(t,[],r,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function bo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return rr({inputs:{x:n},backend:e});let u=ru(e,n.shape,n.dtype),p=bo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),m=Re({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),m}if(n.dtype==="complex64"){let u=yo({inputs:{input:n},backend:e}),p=bo({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!y.hasEncodingLoss(n.dtype,s)){let u=rr({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=e.data.get(n.dataId).values,[a,l,c]=Hw(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}var xk={kernelName:Wo,backendName:"cpu",kernelFunc:bo};function Pt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;tt([i,a],r);let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=i.dtype==="string"?I.fromUint8ToStringArray(c):c,m=i.dtype==="string"?I.fromUint8ToStringArray(u):u,f=o||i.dtype,[h,g]=t(i.shape,a.shape,p,m,f);return l.makeTensorInfo(g,f,h)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let c=bo({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),u=l.data.get(c.dataId),p=u.complexTensorInfos.real,m=u.complexTensorInfos.imag,f=l.data.get(p.dataId).values,h=l.data.get(m.dataId).values,g=bo({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),d=l.data.get(g.dataId),x=d.complexTensorInfos.real,b=d.complexTensorInfos.imag,C=l.data.get(x.dataId).values,w=l.data.get(b.dataId).values,[S,E,A]=e(i.shape,a.shape,f,h,C,w),$=l.makeTensorInfo(A,"float32",S),_=l.makeTensorInfo(A,"float32",E),L=Re({inputs:{real:$,imag:_},backend:l});return l.disposeIntermediateTensorInfo(c),l.disposeIntermediateTensorInfo(g),l.disposeIntermediateTensorInfo($),l.disposeIntermediateTensorInfo(_),L}else{let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=o||i.dtype,[m,f]=t(i.shape,a.shape,c,u,p);return l.makeTensorInfo(f,p,m)}}}function ou(r){return(t,e,o,n,s,i)=>{let a=I.assertAndGetBroadcastShape(t,e),l=y.sizeFromShape(a),c=a.length,u=y.computeStrides(a),p=y.getTypedArrayFromDType("float32",l),m=y.getTypedArrayFromDType("float32",l),f=I.getBroadcastDims(t,a),h=I.getBroadcastDims(e,a),g=I.mergeRealAndImagArrays(o,n),d=I.mergeRealAndImagArrays(s,i),x=t.length,b=y.computeStrides(t),C=e.length,w=y.computeStrides(e);if(f.length+h.length===0)for(let S=0;S<p.length;S++){let E=S%g.length,A=S%d.length,$=r(g[E*2],g[E*2+1],d[A*2],d[A*2+1]);p[S]=$.real,m[S]=$.imag}else for(let S=0;S<p.length;S++){let E=y.indexToLoc(S,c,u),A=E.slice(-x);f.forEach(W=>A[W]=0);let $=y.locToIndex(A,x,b),_=E.slice(-C);h.forEach(W=>_[W]=0);let L=y.locToIndex(_,C,w),B=r(g[$*2],g[$*2+1],d[L*2],d[L*2+1]);p[S]=B.real,m[S]=B.imag}return[p,m,a]}}var Kw=Rt(((r,t)=>r+t)),GG=ou(((r,t,e,o)=>({real:r+e,imag:t+o}))),ln=Pt("Add",Kw,GG),yk={kernelName:"Add",backendName:"cpu",kernelFunc:ln};function nu(r,t,e,o,n){let s=y.sizeFromShape(o),i=y.makeZerosTypedArray(n,e);for(let a=0;a<r.length;a++){let l=r[a];if(l<0)throw new Error("Input x must be non-negative!");l>=n||(s>0?i[l]+=t[a]:i[l]+=1)}return i}function ng(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],i=dt([n,e],t.dtype);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=r.get(a,l);if(c<0)throw new Error("Input x must be non-negative!");c>=e||(o?i.set(1,a,c):t.size>0?i.set(i.get(a,c)+t.get(a,l),a,c):i.set(i.get(a,c)+1,a,c))}return i}var qw=Rt(((r,t)=>r&t)),WG=Pt(Du,qw),bk={kernelName:Du,backendName:"cpu",kernelFunc:WG};function Ve(r){return(t,e,o)=>{let n=y.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function It(r,t,e){let o=Ve(t);return Nr(r,o,e)}function Nr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:i}=o;tt(i,r);let a=s,l=a.data.get(i.dataId).values,c;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");c=I.fromUint8ToStringArray(l)}else c=l;let u=e||i.dtype,p=t(c,u,n);return a.makeTensorInfo(i.shape,u,p)}}var jw=Ve(r=>Math.ceil(r)),UG=Nr(vn,jw),wk={kernelName:vn,backendName:"cpu",kernelFunc:UG};function sg(r,t,e,o){let n=y.getArrayFromDType(e,y.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(i=>{let a=y.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;r.forEach(i=>{let a=e==="string"?I.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let c=0;c<i.shape[0];++c){let u=c*t[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[l++]}s+=i.shape[1]})}return n}var Xw=Rt((r,t)=>r===t?1:0),Yw=Pt(Ui,Xw,null,"bool"),Ck={kernelName:Ui,backendName:"cpu",kernelFunc:Yw};var Zw=Ve(r=>Math.exp(r)),Jw=Nr("Exp",Zw,"float32"),Sk={kernelName:"Exp",backendName:"cpu",kernelFunc:Jw};var Qw=Ve(r=>Math.expm1(r)),HG=Nr(En,Qw),Ik={kernelName:En,backendName:"cpu",kernelFunc:HG};var t0=Ve(r=>Math.floor(r)),KG=Nr(An,t0),vk={kernelName:An,backendName:"cpu",kernelFunc:KG};var e0=Rt((r,t)=>Math.floor(r/t)),qG=Pt($n,e0,null,"int32"),Nk={kernelName:$n,backendName:"cpu",kernelFunc:qG};function ig(r,t,e,o,n,s,i,a,l){let c=dt([o,s],e);for(let u=0;u<o;u++){let p=[],m=0;for(let f=0;f<n;f++){let h=r[u*n+f];m+=h*i[f],p.push(h)}if(m<0||m>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let f=0;f<s;f++)c.values[u*s+f]=t.get(...t.indexToLoc(m*s+f))}return c}function ag(r,t,e){let o=dt(e,r.dtype);for(let n=0;n<o.size;++n){let i=o.indexToLoc(n).slice(),a=i[0],l=i[2],c=t.locToIndex([a,l]);i[2]=t.values[c];let u=r.locToIndex(i);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var r0=Rt((r,t)=>r>t?1:0),jG=Pt(Hi,r0,null,"bool"),Tk={kernelName:Hi,backendName:"cpu",kernelFunc:jG};var o0=Rt((r,t)=>r>=t?1:0),XG=Pt(Dn,o0,null,"bool"),kk={kernelName:Dn,backendName:"cpu",kernelFunc:XG};var n0=Rt((r,t)=>r<t?1:0),YG=Pt(Ki,n0,null,"bool"),Ek={kernelName:Ki,backendName:"cpu",kernelFunc:YG};var s0=Rt((r,t)=>r<=t?1:0),ZG=Pt(qi,s0,null,"bool"),Ak={kernelName:qi,backendName:"cpu",kernelFunc:ZG};function lg(r,t,e){let o=(t-r)/(e-1),n=y.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var i0=Ve(r=>Math.log(r)),JG=Nr("Log",i0),$k={kernelName:"Log",backendName:"cpu",kernelFunc:JG};function cg(r,t,e,o){let n=y.getTypedArrayFromDType(o,y.sizeFromShape(e));for(let s=0;s<n.length;++s){let i=s*t,a=r[i];for(let l=0;l<t;++l){let c=r[i+l];(Number.isNaN(c)||c>a)&&(a=c)}n[s]=a}return n}var a0=Rt(((r,t)=>Math.max(r,t))),QG=Pt(Ln,a0),Dk={kernelName:Ln,backendName:"cpu",kernelFunc:QG};var l0=Rt(((r,t)=>Math.min(r,t))),tW=Pt(Pn,l0),Rk={kernelName:Pn,backendName:"cpu",kernelFunc:tW};var af=Rt(((r,t)=>r*t)),eW=ou(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),Pa=Pt(zn,af,eW),Fk={kernelName:zn,backendName:"cpu",kernelFunc:Pa};function c0(r,t,e){let o=y.createScalarValue(-1,e);return af([],t,o,r,e)}function rW(r){let{inputs:t,backend:e}=r,{x:o}=t;tt(o,"neg");let n=e.data.get(o.dataId).values,[s,i]=c0(n,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,s)}var _k={kernelName:"Neg",backendName:"cpu",kernelFunc:rW};var u0=Rt(((r,t)=>r!==t?1:0)),oW=Pt(Zi,u0,null,"bool"),Ok={kernelName:Zi,backendName:"cpu",kernelFunc:oW};function su(r,t,e,o,n){let s=t.length,i=y.sizeFromShape(t),a=y.computeStrides(t),l=y.computeStrides(n),c=y.getTypedArrayFromDType(e,y.sizeFromShape(n));for(let u=0;u<i;++u){let p=y.indexToLoc(u,s,a),m=new Array(p.length);for(let h=0;h<m.length;h++)m[h]=p[o[h]];let f=y.locToIndex(m,s,l);c[f]=r[u]}return c}function pe(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;tt(n,"transpose");let i=n.shape.length,a=new Array(i);for(let p=0;p<a.length;p++)a[p]=n.shape[s[p]];let l=o.data.get(n.dataId).values,c=su(l,n.shape,n.dtype,s,a);return{dataId:o.write(c,a,n.dtype),shape:a,dtype:n.dtype}}var Lk={kernelName:Ko,backendName:"cpu",kernelFunc:pe};function p0(r,t,e,o){let[n,s]=I.computeOutAndReduceShapes(r,o),i=Ne(t,"int32"),a=y.makeZerosTypedArray(y.sizeFromShape(n),i),l=y.sizeFromShape(s);for(let c=0;c<a.length;++c){let u=c*l,p=1;for(let m=0;m<l;++m)p*=e[u+m];a[c]=p}return{outVals:a,outShape:n,outDtype:i}}function nW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;tt(n,"prod");let a=n.shape.length,l=y.parseAxisParam(s,n.shape),c=I.getAxesPermutation(l,a),u=l,p=n,m=[];c!=null&&(p=pe({inputs:{x:n},backend:e,attrs:{perm:c}}),m.push(p),u=I.getInnerMostAxes(u.length,a));let f=e.data.get(p.dataId).values,{outVals:h,outShape:g,outDtype:d}=p0(p.shape,p.dtype,f,u),x=g;return i&&(x=I.expandShapeToKeepDim(g,l)),m.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.makeTensorInfo(x,d,h)}var Pk={kernelName:ei,backendName:"cpu",kernelFunc:nW};function sW(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=y.indexToLoc(n,t.length,y.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function iW(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function aW(r,t,e,o){let n=[],s=0,i=t.length-1+e.length,a=new Array(i).fill(null).map(()=>[0]);iW(e,o);let l=1;for(let c=0;c<t.length-1;++c){l*=t[c];let u=t[c+1];for(let p=1;p<l+1;++p)a[c].push(p*u)}for(let c=0;c<r.length;++c){let u=r[c],p=r[c]+1;for(let m=0;m<e.length;++m){let f=e[m],h=m+t.length-1;if(h>=0){let g=a[h],d=g[g.length-1]-f[u];for(let x=u;x<p;++x)a[h].push(f[x+1]+d)}u=f[u],p=f[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function lW(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=y.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,i)=>n[i]=s)}return t}function zk(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function cW(r,t,e,o,n,s){let i=zk(t,2)[1],a=zk(s,2)[1],l=0;for(let c of e)for(let u=c[0];u<c[1];++u){for(let p=0;p<o;++p)n[l*a+p]=r[u*i+p];++l}}function uW(r,t,e,o,n){let s=t.slice();s[0]=n;let i=y.getArrayFromDType(e,y.sizeFromShape(s)),a=r.length,l=a===0?0:a/t[0];return cW(r,t,o,l,i,s),[i,s]}function ug(r,t,e,o,n,s,i,a){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let l=t[0][0]-1;if(sW(s,i,l),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:p,numValues:m}=aW(s,i,r,c),f=lW(u),h=uW(e,o,n,p,m);return[f,h[0],h[1]]}var Mk=2147483647;function pg(r,t,e,o,n,s,i){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=t.length===0,l=n.length===0,c=i.length===0,u=[];a||u.push(t[0]),l||u.push(n[0]),c||u.push(i[0]);for(let d=1;d<u.length;++d)if(u[d]!==u[d-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],m=y.getArrayFromDType("int32",p+1);m[0]=0;for(let d=0;d<p;++d){let x=a?r[0]:r[d],b=l?o[0]:o[d],C=c?s[0]:s[d];if(C===0)throw new Error("Requires delta != 0");let w;if(C>0&&b<x||C<0&&b>x)w=0;else if(w=Math.ceil(Math.abs((b-x)/C)),w>Mk)throw new Error(`Requires ((limit - start) / delta) <= ${Mk}`);m[d+1]=m[d]+w}let f=m[p],h=y.getArrayFromDType(e,f),g=0;for(let d=0;d<p;++d){let x=m[d+1]-m[d],b=a?r[0]:r[d],C=c?s[0]:s[d];for(let w=0;w<x;++w)h[g++]=b,b+=C}return[m,h]}var wo=I.RowPartitionType,m0=class r{constructor(t,e,o,n,s,i,a,l,c,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=l,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=I.getRowPartitionTypesHelper(u),this.raggedRank=I.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===wo.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===wo.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case wo.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case wo.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${wo[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let i=1;i<e;++i){let a=t[i];a!==n&&(n=a,s=Math.max(i-o,s),o=i)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return Vk(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;I.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=I.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);i[0]<0&&(i[0]=t);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],i=0;for(let a=0;a<n;++a,i+=e)s.push(i);for(let a=n;a<t;++a)s.push(-1);return y.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,i=[];for(let a=0;a<s-1;++a){let l=t[a+1]-t[a],c=Math.min(n,l),u=e[a];u===-1&&(c=0);for(let p=0;p<c;++p)i.push(u),u+=o;for(let p=0;p<l-c;++p)i.push(-1)}if(s>0&&i.length!==t[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,i=[];if(s===0)return[];let a=0,l=t[0];if(l>=e.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${e.length}`);let c=e[l];i.push(c);for(let u=1;u<s;++u){let p=t[u];if(p===l)c>=0&&(++a,a<n?c+=o:c=-1);else{if(a=0,l=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);c=e[p]}i.push(c)}if(i.length!==t.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),i=this.getRowPartitionTypeByDimension(t);switch(i){case wo.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case wo.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${wo[i]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case wo.FIRST_DIM_SIZE:return t[0];case wo.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case wo.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${wo[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let l=n.length-2;l>=0;--l)n[l]=n[l+1]*o[l+1];let s=Vk(o,!1),i=y.getArrayFromDType(this.valuesDType,y.sizeFromShape(s));if(n[0]*o[0]>0){let l=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)l=this.calculateOutputIndex(c-1,l,n[c],o[c]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,i=o,a=n.slice();a=a.slice(t+1);let l=y.sizeFromShape(a),c=e.length,u=this.defaultValue;if(u.length!==l&&u.length!==1){let h=this.defaultValueShape;M(()=>{let g=F(u,h);u=ns(g,a).dataSync()})}let p=0,m=0,f=0;for(let h=0;h<=c;++h){let g=h<c?e[h]:-1;if(g===f){++f;continue}if(m<f){let d=s.subarray(p*l),x=i.subarray(m*l),b=(f-m)*l;Bk(x,d,b)}if(h>=c){let d=o.length;g=Math.floor(d/l)}if(g>f)if(this.defaultValue.length===1)i.subarray(f*l,g*l).fill(this.defaultValue[0]),f=g;else for(;g>f;){let d=i.slice(f*l);Bk(d,u,l),++f}g<0?(p=h+1,m=f):(p=h,m=f,f=m+1)}}};function Bk(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function Vk(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function mg(r,t,e,o,n,s,i,a,l,c){return new m0(r,t,e,o,n,s,i,a,l,c).compute()}function fg(r,t,e,o){let n=r===t,s=r<t&&e<0,i=t<r&&e>1;if(n||s||i)return y.makeZerosTypedArray(0,o);let a=Math.abs(Math.ceil((t-r)/e)),l=y.makeZerosTypedArray(a,o);t<r&&e===1&&(e=-1),l[0]=r;for(let c=1;c<l.length;c++)l[c]=l[c-1]+e;return l}var f0=Ve(r=>1/Math.sqrt(r)),pW=Nr(Wn,f0),Gk={kernelName:Wn,backendName:"cpu",kernelFunc:pW};function zo(r,t,e,o,n,s,i,a,l,c){let u=[o/n,n],p=r.values,m=t.values;if(o===0)return dt(e,t.dtype);let f=l instanceof Wt?l:dt(u,t.dtype);typeof l=="string"||typeof l=="number"?f.values.fill(l):typeof l=="boolean"&&f.values.fill(+l);for(let h=0;h<s;h++){let g=[],d=0;for(let x=0;x<i;x++){let b=p[h*i+x];g.push(b),d+=b*a[x]}if(d<0||d>=o/n)throw new Error(`Invalid indices: ${g} does not index into ${e}`);for(let x=0;x<n;x++)c?f.values[d*n+x]+=m[h*n+x]:f.values[d*n+x]=t.rank===0?m[0]:m[h*n+x]}return f}var Wk=Ve(r=>1/(1+Math.exp(-r))),h0=It(qn,r=>1/(1+Math.exp(-r))),Uk={kernelName:qn,backendName:"cpu",kernelFunc:h0};function d0(r,t,e,o,n){let s=Pe.isSliceContinous(o,t,e),i=y.sizeFromShape(e),a=y.computeStrides(o);if(s){let p=Pe.computeFlatOffset(t,a);return n==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=n==="string"?I.fromUint8ToStringArray(r):r,c=dt(o,n,l),u=dt(e,n);for(let p=0;p<u.size;++p){let m=u.indexToLoc(p),f=m.map((h,g)=>h+t[g]);u.set(c.get(...f),...m)}return n==="string"?I.fromStringArrayToUint8(u.values):u.values}function Co(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o;tt(n,"slice");let[a,l]=Pe.parseSliceParams(n,s,i);Pe.assertParamsValid(n,a,l);let c=e.data.get(n.dataId).values,u=d0(c,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,u)}var Hk={kernelName:ai,backendName:"cpu",kernelFunc:Co};function hg(r,t,e,o,n,s,i){let a=t[0],l=s[0],c=new Array(l),u=new Array(a),p=t[1];if(l===0){if(a!==0)throw new Error(I.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let d=y.getArrayFromDType(e,0),x=y.getArrayFromDType(n,0);return[d,[0,p],x,c,u]}let m=!0,f=0,h=new Array(l).fill(0);for(let d=0;d<a;++d){let x=r[d*p];if(x<0)throw new Error(I.getSparseFillEmptyRowsNegativeIndexErrorMessage(d,x));if(x>=l)throw new Error(I.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(d,x,l));++h[x],m=m&&x>=f,f=x}let g=!0;for(let d=0;d<l;++d){let x=h[d]===0;c[d]=x,g=g&&!x,h[d]=Math.max(h[d],1),d>0&&(h[d]+=h[d-1])}if(g&&m){let d=r,x=o;for(let b=0;b<a;++b)u[b]=b;return[d,[a,p],x,c,u]}else{let d=h[l-1],x=y.getArrayFromDType(e,d*p),b=y.getArrayFromDType(n,d),C=new Array(l).fill(0);for(let w=0;w<a;++w){let S=r[w*p],E=C[S],A=(S===0?0:h[S-1])+E;C[S]++;for(let $=0;$<p;++$)x[A*p+$]=r[w*p+$];b[A]=o[w],u[w]=A}for(let w=0;w<l;++w)if(C[w]===0){let E=w===0?0:h[w-1];x[E*p+0]=w;for(let A=1;A<p;++A)x[E*p+A]=0;b[E]=i}return[x,[d,p],b,c,u]}}function dg(r,t,e,o,n){let s=y.sizeFromShape(o),i=t[0],a=n.length,l=[],c=1,u=-1;for(let d=0;d<a;++d){let x=n[d];if(x===-1){if(u!==-1)throw new Error(I.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,d));u=d,l.push(1)}else{if(x<0)throw new Error(I.getSparseReshapeNegativeOutputDimErrorMessage(d,x));c*=x,l.push(x)}}if(u!==-1){if(c<=0)throw new Error(I.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let d=Math.trunc(s/c);if(c*d!==s)throw new Error(I.getSparseReshapeInputOutputMultipleErrorMessage(o,l));l[u]=d}if(y.sizeFromShape(l)!==s)throw new Error(I.getSparseReshapeInputOutputMismatchErrorMessage(o,l));let m=o.length,f=[];if(m>0){f[m-1]=1;for(let d=m-2;d>=0;--d)f[d]=f[d+1]*o[d+1]}let h=[];if(a>0){h[a-1]=1;for(let d=a-2;d>=0;--d)h[d]=h[d+1]*l[d+1]}let g=y.getArrayFromDType(e,i*a);for(let d=0;d<i;++d){let x=0;for(let b=0;b<m;++b)x+=r[d*m+b]*f[b];for(let b=0;b<a;++b)g[d*a+b]=Math.trunc(x/h[b]),x%=h[b]}return[g,[i,a],l]}function iu(r,t,e,o,n,s=!1,i=0){let a=o.length,l=[t[0],r.length/t[0]],c=l[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let m=t.slice();m[0]=p;let f=m.reduce((C,w)=>C*w,1),h=y.getArrayFromDType(e,f);if(a===0)return p>0&&h.fill(i),[h,m];if(p<=0)throw new Error(I.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let g=0,d=1,x=0,b=n[g];for(;;){let C=0;if(d<a){if(C=n[d],b===C){++d;continue}if(b>=C)throw new Error(I.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(b<0||b>=p)throw new Error(I.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(b,p));b>x&&h.fill(i,x*c,b*c);for(let w=g;w<d;++w){let S=o[w];if(S<0||S>=l[0])throw new Error(I.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(w,o[w],l[0]));for(let E=0;E<c;E++)h[b*c+E]+=r[S*c+E]}if(s)for(let w=0;w<c;w++)h[b*c+w]/=d-g;if(g=d,++d,x=b+1,b=C,d>a)break}return x<p&&h.fill(i,x*c,p*c),[h,m]}var Kk=Ve(r=>Math.sqrt(r)),mW=It(Xn,r=>Math.sqrt(r)),qk={kernelName:Xn,backendName:"cpu",kernelFunc:mW};var g0=Rt(((r,t)=>{let e=r-t;return e*e})),fW=Pt(Yn,g0),jk={kernelName:Yn,backendName:"cpu",kernelFunc:fW};var x0=Ve((r,t)=>{let{pattern:e,replaceGlobal:o,rewrite:n}=t;return r.replace(new RegExp(e,o?"g":""),n)}),hW=Nr(Ou,x0),Xk={kernelName:Ou,backendName:"cpu",kernelFunc:hW};function gg(r,t,e,o){let n=dt(r,t.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let l=0;l<a.length;l++)a[l]=i[l]*e[l]+o[l];n.set(t.get(...a),...i)}return n}var y0=class{constructor(t,e,o,n,s,i){this.separator=y.encodeString(t),this.nGramWidths=e,this.leftPad=y.encodeString(o),this.rightPad=y.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,i){for(let a=0;a<s;++a){let l=this.getPadWidth(i),c=Math.max(0,l-a),u=Math.max(0,l-(s-(a+1))),p=i-(c+u),m=e+(c>0?0:a-l),f=0;f+=c*this.leftPad.length;for(let b=0;b<p;++b)f+=t[m+b].length;f+=u*this.rightPad.length;let h=c+u+p-1;f+=h*this.separator.length,o[n+a]=new Uint8Array(f);let g=o[n+a],d=0,x=b=>b.forEach(C=>g[d++]=C);for(let b=0;b<c;++b)x(this.leftPad),x(this.separator);for(let b=0;b<p-1;++b)x(t[m+b]),x(this.separator);if(p>0){x(t[m+p-1]);for(let b=0;b<u;++b)x(this.separator),x(this.rightPad)}else{for(let b=0;b<u-1;++b)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let l=e[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let c=1;c<n;++c){let u=e[c]>=l;if(u=u&&e[c]<=o,!u)throw new Error(`Invalid split value ${e[c]}, must be in [${l}, ${o}]`);l=e[c]}if(l!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${l}`)}let s=n-1,i=y.getArrayFromDType("int32",n);if(o===0||n===0){let l=new Array(o);for(let c=0;c<=s;++c)i[c]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let c=e[l]-e[l-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(c,p)}),this.preserveShort&&c>0&&u===0&&(u=1),i[l]=i[l-1]+u}let a=new Array(i[s]);for(let l=0;l<s;++l){let c=e[l],u=i[l];if(this.nGramWidths.forEach(p=>{let m=e[l+1]-e[l],f=this.getNumNGrams(m,p);this.createNGrams(t,c,a,u,f,p),u+=f}),this.preserveShort&&u===i[l]){let p=e[l+1]-e[l];if(p===0)continue;let m=p+2*this.padWidth;this.createNGrams(t,c,a,u,1,m)}}return[a,i]}};function xg(r,t,e,o,n,s,i,a){return new y0(e,o,n,s,i,a).compute(r,t)}function dW(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],i=r.indexOf(s);for(;i!==-1;){let a=r.subarray(0,i);(!e||a.length!==0)&&o.push(a),r=r.subarray(i+1),i=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let i=r.subarray(n,s);(!e||i.length!==0)&&o.push(i),n=s+1}}function yg(r,t,e){let o=r.length,n=[],s=0,i=0,a=new Array(o);for(let m=0;m<o;++m){let f=n.length;dW(r[m],t,e,n);let h=n.length-f;a[m]=h,s+=h,i=Math.max(i,h)}let l=y.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,i],p=0;for(let m=0;m<o;++m)for(let f=0;f<a[m];++f)l[p*2]=m,l[p*2+1]=f,c[p]=n[p],++p;return[l,c,u]}function bg(r,t){let e=y.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=y.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var b0=Rt(((r,t)=>r-t)),gW=ou(((r,t,e,o)=>({real:r-e,imag:t-o}))),lf=Pt("Sub",b0,gW),Yk={kernelName:"Sub",backendName:"cpu",kernelFunc:lf};function wg(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=dt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let a=r.locToIndex(i);o.values[n]=r.values[a]}return o}var cf=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function Zk(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let a=o-e+1,l=t-e+1,c=Math.log(a),u=.5*Math.exp(2*c/3),p=.5*Math.sqrt(c*u*(a-u)/a)*Math.sign(l-a/2),m=Math.max(e,Math.floor(t-l*u/a+p)),f=Math.min(o,Math.floor(t+(a-l)*u/a+p));Zk(r,t,m,f)}let n=r[t],s=e,i=o;for(y.swap(r,e,t),cf(r[o],n)>0&&y.swap(r,e,o);s<i;){for(y.swap(r,s,i),s++,i--;cf(r[s],n)<0;)s=s+1;for(;cf(r[i],n)>0;)i=i-1}cf(r[e],n)===0?y.swap(r,e,i):(i=i+1,y.swap(r,i,o)),i<=t&&(e=i+1),t<=i&&(o=i-1)}}function Cg(r,t,e,o,n){let s=t[t.length-1],[i,a]=[r.length/s,s],l=y.getTypedArrayFromDType(e,i*o),c=y.getTypedArrayFromDType("int32",i*o);for(let p=0;p<i;p++){let m=p*a,f=r.subarray(m,m+a),h=new Array(f.length);f.forEach((b,C)=>h[C]={value:b,index:C}),o<h.length&&(Zk(h,o),h=h.slice(0,o)),n&&h.sort(cf);let g=p*o,d=l.subarray(g,g+o),x=c.subarray(g,g+o);for(let b=0;b<o;b++)d[b]=h[b].value,x[b]=h[b].index}let u=t.slice();return u[u.length-1]=o,[dt(u,e,l),dt(u,"int32",c)]}function Sg(r,t,e,o){let n=y.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let h=0;h<n;h++)s[0]*=e[h];s[1]=e[n];for(let h=n+1;h<e.length;h++)s[2]*=e[h];let i=new Map,a=new Int32Array(e[n]),l=new Wt(s,o,r),c=[],u=s[0]===1&&s[2]===1;for(let h=0;h<e[n];h++){let g;if(u)g=r[h].toString();else{let x=[];for(let b=0;b<s[0];b++)for(let C=0;C<s[2];C++)x.push(l.get(b,h,C));g=x.join(",")}let d=i.get(g);if(d!=null)a[h]=d;else{let x=i.size;i.set(g,x),a[h]=x,c.push(h)}}let p=s.slice();p[1]=i.size;let m=new Wt(p,o);c.forEach((h,g)=>{for(let d=0;d<s[0];d++)for(let x=0;x<s[2];x++)m.set(l.get(d,h,x),d,g,x)});let f=e.slice();return f[n]=p[1],{outputValues:m.values,outputShape:f,indices:a}}ph("cpu",()=>new sf,1);var C0=It("Elu",r=>r>=0?r:Math.exp(r)-1),Jk={kernelName:"Elu",backendName:"cpu",kernelFunc:C0};function S0(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;tt([n],"leakyRelu");let i=y.sizeFromShape(n.shape),a=e.data.get(n.dataId).values,l=y.getTypedArrayFromDType("float32",i);for(let c=0;c<a.length;c++)l[c]=a[c]<0?s*a[c]:a[c];return e.makeTensorInfo(n.shape,"float32",l)}var Qk={kernelName:Hs,backendName:"cpu",kernelFunc:S0};var xW=Rt((r,t)=>r<0?t*r:r);function I0(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;tt([o,n],"prelu");let s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,[a,l]=xW(o.shape,n.shape,s,i,"float32");return e.makeTensorInfo(l,"float32",a)}var t1={kernelName:ti,backendName:"cpu",kernelFunc:I0};var v0=It(Bn,r=>Math.max(0,r)),e1={kernelName:Bn,backendName:"cpu",kernelFunc:v0};var N0=It(Vn,r=>Math.min(Math.max(0,r),6)),r1={kernelName:Vn,backendName:"cpu",kernelFunc:N0};function za(r,t,e,o,n){if(e==="linear")return rr({inputs:{x:t},backend:r});if(e==="relu")return v0({inputs:{x:t},backend:r});if(e==="elu")return C0({inputs:{x:t},backend:r});if(e==="relu6")return N0({inputs:{x:t},backend:r});if(e==="prelu")return I0({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return S0({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return h0({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function Ft(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=y.sizeFromShape(n.shape),a=y.inferFromImplicitShape(s,i),l=y.sizeFromShape(a);y.assert(i===l,()=>`The new shape (${a}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let c=e.data.get(n.dataId);if(c.complexTensorInfos!=null){let u=c.complexTensorInfos.real,p=c.complexTensorInfos.imag;u.shape=a,p.shape=a}return{dataId:n.dataId,shape:a,dtype:n.dtype}}var o1={kernelName:ri,backendName:"cpu",kernelFunc:Ft};function T0(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;tt([n,s],"matMul");let l=n.shape.length,c=s.shape.length,u=i?n.shape[l-2]:n.shape[l-1],p=a?s.shape[c-1]:s.shape[c-2],m=i?n.shape[l-1]:n.shape[l-2],f=a?s.shape[c-2]:s.shape[c-1],h=n.shape.slice(0,-2),g=s.shape.slice(0,-2),d=y.sizeFromShape(h),x=y.sizeFromShape(g),C=Or.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([m,f]);y.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${i} and transposeB=${a} must match.`);let w=i?[d,u,m]:[d,m,u],S=a?[x,f,p]:[x,p,f],E=Ft({inputs:{x:n},backend:e,attrs:{shape:w}}),A=Ft({inputs:{x:s},backend:e,attrs:{shape:S}}),$=i?E.shape[1]:E.shape[2],_=i?E.shape[2]:E.shape[1],L=a?A.shape[1]:A.shape[2],B=Math.max(d,x),W=e.data.get(E.dataId).values,H=e.data.get(A.dataId).values,K=y.computeStrides(E.shape),U=y.computeStrides(A.shape),[X,et,Y]=i?[K[0],1,K[1]]:[K[0],K[1],1],[rt,nt,P]=a?[1,U[1],U[0]]:[U[1],1,U[0]],V=_*L,G=dt([B,_,L],E.dtype),q=G.values,Z=e.blockSize;for(let st=0;st<B;st++){let at=st%d,mt=st%x;for(let ht=0;ht<_;ht+=Z){let vt=Math.min(ht+Z,_);for(let Et=0;Et<L;Et+=Z){let Kt=Math.min(Et+Z,L);for(let ie=0;ie<$;ie+=Z){let ve=Math.min(ie+Z,$);for(let ae=ht;ae<vt;ae++)for(let re=Et;re<Kt;re++){let Ce=0;for(let ge=ie;ge<ve;ge++){let fn=W[at*X+ae*et+ge*Y],Ze=H[ge*rt+re*nt+mt*P];Ce+=fn*Ze}q[st*V+(ae*L+re)]+=Ce}}}}}return e.disposeIntermediateTensorInfo(E),e.disposeIntermediateTensorInfo(A),e.makeTensorInfo(C,G.dtype,G.values)}var n1={kernelName:Rs,backendName:"cpu",kernelFunc:T0};function yW(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o,m,f,h,g=[];m=T0({inputs:{a:n,b:s},attrs:{transposeA:l,transposeB:c},backend:e}),i&&(f=ln({inputs:{a:m,b:i},backend:e}),g.push(m),m=f),u&&(h=za(e,m,u,a,p),g.push(m),m=h);for(let x of g)e.disposeIntermediateTensorInfo(x);return m}var s1={kernelName:Ji,backendName:"cpu",kernelFunc:yW};var bW=It(xn,r=>Math.acos(r)),i1={kernelName:xn,backendName:"cpu",kernelFunc:bW};var wW=It(yn,r=>Math.acosh(r)),a1={kernelName:yn,backendName:"cpu",kernelFunc:wW};function CW(r){let{inputs:t,backend:e}=r,o=t;tt(t,"addN");let n=o.map(a=>e.data.get(a.dataId).values),s=dt(o[0].shape,o[0].dtype),i=s.values;for(let a=0;a<o.length;a++){let l=n[a];for(let c=0;c<i.length;c++)i[c]+=l[c]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var l1={kernelName:rl,backendName:"cpu",kernelFunc:CW};function SW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;tt(n,"all");let a=y.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=pe({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("all",l,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,l),f=y.sizeFromShape(m),h=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<h.length;++x){let b=x*f,C=g[b];for(let w=0;w<f;++w){let S=g[b+w];C=C&&S}h[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let d=e.makeTensorInfo(p,u.dtype,h);if(i){let x=I.expandShapeToKeepDim(p,a),b=Ft({inputs:{x:d},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(d),b}return d}var c1={kernelName:"All",backendName:"cpu",kernelFunc:SW};function IW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;tt(n,"any");let a=y.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=pe({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("any",l,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,l),f=y.sizeFromShape(m),h=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<h.length;++x){let b=x*f,C=g[b];for(let w=0;w<f;++w){let S=g[b+w];C=C||S}h[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let d=e.makeTensorInfo(p,u.dtype,h);if(i){let x=I.expandShapeToKeepDim(p,a),b=Ft({inputs:{x:d},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(d),b}return d}var u1={kernelName:"Any",backendName:"cpu",kernelFunc:IW};function vW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;tt(n,"argMax");let i=y.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=pe({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],I.assertAxesAreInnerMostDims("argMax",i,l.shape.length);let[u,p]=I.computeOutAndReduceShapes(l.shape,i),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),h=y.sizeFromShape(p),g=e.data.get(l.dataId).values;for(let d=0;d<f.length;++d){let x=d*h,b=g[x],C=0;for(let w=0;w<h;++w){let S=g[x+w];S>b&&(b=S,C=w)}f[d]=C}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),e.makeTensorInfo(u,"int32",f)}var p1={kernelName:Es,backendName:"cpu",kernelFunc:vW};function NW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;tt(n,"argMin");let i=y.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=pe({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],I.assertAxesAreInnerMostDims("argMin",i,l.shape.length);let[u,p]=I.computeOutAndReduceShapes(l.shape,i),m=y.sizeFromShape(u),f=y.makeZerosTypedArray(m,"int32"),h=y.sizeFromShape(p),g=e.data.get(l.dataId).values;for(let d=0;d<f.length;++d){let x=d*h,b=g[x],C=0;for(let w=0;w<h;++w){let S=g[x+w];S<b&&(b=S,C=w)}f[d]=C}return c.forEach(d=>e.disposeIntermediateTensorInfo(d)),e.makeTensorInfo(u,"int32",f)}var m1={kernelName:As,backendName:"cpu",kernelFunc:NW};var TW=It(bn,r=>Math.asin(r)),f1={kernelName:bn,backendName:"cpu",kernelFunc:TW};var kW=It(wn,r=>Math.asinh(r)),h1={kernelName:wn,backendName:"cpu",kernelFunc:kW};var EW=It(Cn,r=>Math.atan(r)),d1={kernelName:Cn,backendName:"cpu",kernelFunc:EW};var AW=Rt((r,t)=>Math.atan2(r,t)),$W=Pt(In,AW),g1={kernelName:In,backendName:"cpu",kernelFunc:$W};var DW=It(Sn,r=>Math.atanh(r)),x1={kernelName:Sn,backendName:"cpu",kernelFunc:DW};function au(r,t,e,o,n,s){let i=n.strideHeight,a=n.strideWidth,l=n.dilationHeight,c=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,m=n.padInfo.top,f=n.padInfo.left,h=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,g=dt(n.outShape,e),d=g.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],b=n.outShape[2]*n.outShape[3],C=n.outShape[3];for(let w=0;w<n.batchSize;++w){let S=w*x,E=w*o[0];for(let A=0;A<n.inChannels;++A)for(let $=0;$<n.outHeight;++$){let _=$*i-m,L=Math.max(0,_),B=Math.min(n.inHeight,u+_),W=S+$*b;for(let H=0;H<n.outWidth;++H){let K=H*a-f,U=Math.max(0,K),X=Math.min(n.inWidth,p+K),et=h,Y=0,rt=0;for(let P=L;P<B;P+=l){let V=E+P*o[1];for(let G=U;G<X;G+=c){let q=V+G*o[2],Z=r[q+A];s==="max"&&Z>et?et=Z:s==="avg"&&(Y+=Z,rt++)}if(isNaN(et))break}let nt=W+H*C+A;d[nt]=s==="avg"?Y/rt:et}}}return g}function Ig(r,t,e,o,n=!1,s=!1){let i=dt(o.outShape,"int32"),a=o.strideHeight,l=o.strideWidth,c=o.dilationHeight,u=o.dilationWidth,p=o.effectiveFilterHeight,m=o.effectiveFilterWidth,f=o.padInfo.top,h=o.padInfo.left,g=dt(t,e,r);for(let d=0;d<o.batchSize;++d)for(let x=0;x<o.inChannels;++x)for(let b=0;b<o.outHeight;++b){let C=b*a-f,w=C;for(;w<0;)w+=c;let S=Math.min(o.inHeight,p+C);for(let E=0;E<o.outWidth;++E){let A=E*l-h,$=A;for(;$<0;)$+=u;let _=Math.min(o.inWidth,m+A),L=Number.NEGATIVE_INFINITY,B=-1;for(let W=w;W<S;W+=c){let H=W-C;for(let K=$;K<_;K+=u){let U=K-A,X=g.get(d,W,K,x);X>L&&(L=X,n?B=s?((d*o.inHeight+W)*o.inWidth+K)*o.inChannels+x:(W*o.inWidth+K)*o.inChannels+x:B=H*m+U)}}i.set(B,d,b,E,x)}}return i}function vg(r,t,e,o,n,s){let i=n.strideDepth,a=n.strideHeight,l=n.strideWidth,c=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,m=n.effectiveFilterDepth,f=n.effectiveFilterHeight,h=n.effectiveFilterWidth,g=n.padInfo.front,d=n.padInfo.top,x=n.padInfo.left,b=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,C=dt(n.outShape,e),w=C.values,S=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],E=n.outShape[2]*n.outShape[3]*n.outShape[4],A=n.outShape[3]*n.outShape[4],$=n.outShape[4];for(let _=0;_<n.batchSize;++_){let L=_*S,B=_*o[0];for(let W=0;W<n.inChannels;++W)for(let H=0;H<n.outDepth;++H){let K=H*i-g,U=K;for(;U<0;)U+=c;let X=Math.min(n.inDepth,m+K),et=L+H*E;for(let Y=0;Y<n.outHeight;++Y){let rt=Y*a-d,nt=rt;for(;nt<0;)nt+=u;let P=Math.min(n.inHeight,f+rt),V=et+Y*A;for(let G=0;G<n.outWidth;++G){let q=G*l-x,Z=q;for(;Z<0;)Z+=p;let st=Math.min(n.inWidth,h+q),at=V+G*$,mt=b,ht=0,vt=0;for(let Kt=U;Kt<X;Kt+=c){let ie=B+Kt*o[1];for(let ve=nt;ve<P;ve+=u){let ae=ie+ve*o[2];for(let re=Z;re<st;re+=p){let Ce=ae+re*o[3],ge=r[Ce+W];if(s==="max"&&ge>mt?mt=ge:s==="avg"&&(ht+=ge,vt++),isNaN(mt))break}if(isNaN(mt))break}if(isNaN(mt))break}let Et=at+W;w[Et]=s==="avg"?ht/Math.max(vt,1):mt}}}}return C}function y1(r,t){let e=dt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,i=t.dilationDepth,a=t.dilationHeight,l=t.dilationWidth,c=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,m=t.padInfo.front,f=t.padInfo.top,h=t.padInfo.left;for(let g=0;g<t.batchSize;++g)for(let d=0;d<t.inChannels;++d)for(let x=0;x<t.outDepth;++x){let b=x*o-m,C=b;for(;C<0;)C+=i;let w=Math.min(t.inDepth,c+b);for(let S=0;S<t.outHeight;++S){let E=S*n-f,A=E;for(;A<0;)A+=a;let $=Math.min(t.inHeight,u+E);for(let _=0;_<t.outWidth;++_){let L=_*s-h,B=L;for(;B<0;)B+=l;let W=Math.min(t.inWidth,p+L),H=Number.NEGATIVE_INFINITY,K=-1;for(let U=C;U<w;U+=i){let X=U-b;for(let et=A;et<$;et+=a){let Y=et-E;for(let rt=B;rt<W;rt+=l){let nt=rt-L,P=r.get(g,U,et,rt,d);P>=H&&(H=P,K=X*u*p+Y*u+nt)}}}e.set(K,g,x,S,_,d)}}}return e}function RW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;tt(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;y.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=rr({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),h=au(m,n.shape,n.dtype,f,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,h.values)}return p}var b1={kernelName:$s,backendName:"cpu",kernelFunc:RW};function FW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;tt(n,"avgPool3d");let u=I.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,m=vg(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(m.shape,"float32",m.values)}var w1={kernelName:Ds,backendName:"cpu",kernelFunc:FW};function _W(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;tt([n,s],"avgPool3DGrad");let u=I.computePool3DInfo(s.shape,i,a,1,l,c),p=u.strideDepth,m=u.strideHeight,f=u.strideWidth,h=u.filterDepth,g=u.filterHeight,d=u.filterWidth,x=u.dilationDepth,b=u.dilationHeight,C=u.dilationWidth,w=u.effectiveFilterDepth,S=u.effectiveFilterHeight,E=u.effectiveFilterWidth,A=w-1-u.padInfo.front,$=E-1-u.padInfo.left,_=S-1-u.padInfo.top,L=dt(s.shape,"float32"),B=1/(h*g*d),W=e.bufferSync(n);for(let H=0;H<u.batchSize;++H)for(let K=0;K<u.inChannels;++K)for(let U=0;U<u.inDepth;++U)for(let X=0;X<u.inHeight;++X)for(let et=0;et<u.inWidth;++et){let Y=U-A,rt=X-_,nt=et-$,P=0;for(let V=0;V<w;V+=x){let G=(Y+V)/p;if(!(G<0||G>=u.outDepth||Math.floor(G)!==G))for(let q=0;q<S;q+=b){let Z=(rt+q)/m;if(!(Z<0||Z>=u.outHeight||Math.floor(Z)!==Z))for(let st=0;st<E;st+=C){let at=(nt+st)/f;if(at<0||at>=u.outWidth||Math.floor(at)!==at)continue;let mt=W.get(H,G,Z,at,K);P+=mt}}}L.set(P*B,H,U,X,et,K)}return e.makeTensorInfo(L.shape,L.dtype,L.values)}var C1={kernelName:nl,backendName:"cpu",kernelFunc:_W};function OW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;tt([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=I.computePool2DInfo(i.shape,a,l,1,c),p=u.strideHeight,m=u.strideWidth,f=u.filterHeight,h=u.filterWidth,g=u.dilationHeight,d=u.dilationWidth,x=u.effectiveFilterHeight,b=u.effectiveFilterWidth,C=b-1-u.padInfo.left,w=x-1-u.padInfo.top,S=dt(i.shape,"float32"),E=1/(f*h),A=e.data.get(n.dataId).values,$=dt(n.shape,"float32",A);for(let _=0;_<u.batchSize;++_)for(let L=0;L<u.inChannels;++L)for(let B=0;B<u.inHeight;++B)for(let W=0;W<u.inWidth;++W){let H=B-w,K=W-C,U=0;for(let X=0;X<x;X+=g){let et=(H+X)/p;if(!(et<0||et>=u.outHeight||Math.floor(et)!==et))for(let Y=0;Y<b;Y+=d){let rt=(K+Y)/m;if(rt<0||rt>=u.outWidth||Math.floor(rt)!==rt)continue;let nt=$.get(_,et,rt,L);U+=nt}}S.set(U*E,_,B,W,L)}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var S1={kernelName:ol,backendName:"cpu",kernelFunc:OW};function LW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:i,mean:a,variance:l}=t;y.assert(a.shape.length===l.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(i==null||a.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(s==null||a.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),tt([n,a,l,s,i],"batchNorm");let{varianceEpsilon:c}=o;c==null&&(c=.001);let u=e.data.get(n.dataId).values,p=e.data.get(a.dataId).values,m=e.data.get(l.dataId).values,f=s?e.data.get(s.dataId).values:new Float32Array([1]),h=i?e.data.get(i.dataId).values:new Float32Array([0]),g=new Float32Array(u.length),d=h.length,x=f.length,b=m.length,C=p.length,w=0,S=0,E=0,A=0;for(let $=0;$<u.length;++$)g[$]=h[w++]+(u[$]-p[S++])*f[E++]/Math.sqrt(m[A++]+c),w>=d&&(w=0),S>=C&&(S=0),E>=x&&(E=0),A>=b&&(A=0);return e.makeTensorInfo(n.shape,n.dtype,g)}var I1={kernelName:Ws,backendName:"cpu",kernelFunc:LW};function PW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;tt([n],"batchToSpaceND");let a=s.reduce((x,b)=>x*b),l=I.getReshaped(n.shape,s,a),c=I.getPermuted(l.length,s.length),u=I.getReshapedPermuted(n.shape,s,a),p=I.getSliceBeginCoords(i,s.length),m=I.getSliceSize(u,i,s.length),f=Ft({inputs:{x:n},backend:e,attrs:{shape:l}}),h=pe({inputs:{x:f},backend:e,attrs:{perm:c}}),g=Ft({inputs:{x:h},backend:e,attrs:{shape:u}}),d=Co({inputs:{x:g},backend:e,attrs:{begin:p,size:m}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),d}var v1={kernelName:Fs,backendName:"cpu",kernelFunc:PW};function zW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=nu(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var N1={kernelName:sl,backendName:"cpu",kernelFunc:zW};function MW(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=I.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var T1={kernelName:Ff,backendName:"cpu",kernelFunc:MW};var BW=It(Nn,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),k1={kernelName:Nn,backendName:"cpu",kernelFunc:BW};var VW=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(y.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,i=n.complexTensorInfos.imag,a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values;for(let c=0;c<a.length;c++){let u=a[c],p=l[c];o[c]=Math.hypot(u,p)}return e.makeOutput(o,t.shape,"float32")},E1={kernelName:_s,backendName:"cpu",kernelFunc:VW};function cn(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var A1={kernelName:Cl,backendName:"cpu",kernelFunc:cn};function Di(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],i=t.map(g=>g.shape);I.assertParamsConsistent(i,s);let a=I.computeOutShape(t.map(g=>g.shape),s);if(y.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(g=>y.sizeFromShape(g.shape)>0);if(l.length===1)return rr({inputs:{x:l[0]},backend:e});if(l[0].dtype==="complex64"){let g=l.map(w=>yo({inputs:{input:w},backend:e})),d=l.map(w=>cn({inputs:{input:w},backend:e})),x=Di({inputs:g,backend:e,attrs:{axis:s}}),b=Di({inputs:d,backend:e,attrs:{axis:s}}),C=Re({inputs:{real:x,imag:b},backend:e});return g.forEach(w=>e.disposeIntermediateTensorInfo(w)),d.forEach(w=>e.disposeIntermediateTensorInfo(w)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),C}let c=l.map(g=>{let x=[-1,y.sizeFromShape(g.shape.slice(s))];return Ft({inputs:{x:g},backend:e,attrs:{shape:x}})}),u=c.map(g=>({vals:e.data.get(g.dataId).values,shape:g.shape}));a=I.computeOutShape(c.map(g=>g.shape),1);let p=c[0].shape[0]===1,m=sg(u,a,t[0].dtype,p),f=I.computeOutShape(l.map(g=>g.shape),s),h=e.makeTensorInfo(f,t[0].dtype,m);return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var $1={kernelName:Os,backendName:"cpu",kernelFunc:Di};function k0(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o;tt([n,s],"conv2d");let p=I.convertConv2DDataFormat(l),m=I.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),f=m.filterHeight,h=m.filterWidth,g=m.dilationHeight,d=m.dilationWidth,x=m.padInfo.left,b=m.padInfo.top,C=m.dataFormat==="channelsLast",w=new Wt(m.outShape,n.dtype),S=y.computeStrides(n.shape),E=y.computeStrides(s.shape),A=S[0],$=C?S[1]:S[2],_=C?S[2]:1,L=C?1:S[1],B=w.strides[0],W=C?w.strides[1]:w.strides[2],H=C?w.strides[2]:1,K=C?1:w.strides[1],U=e.data.get(n.dataId).values,X=e.data.get(s.dataId).values,et=w.values;for(let Y=0;Y<m.batchSize;++Y){let rt=Y*A,nt=Y*B;for(let P=0;P<m.outHeight;++P){let V=nt+P*W,G=P*m.strideHeight-b;for(let q=0;q<f;++q){let Z=G+q*g;if(Z<0||Z>=m.inHeight)continue;let st=q*E[0],at=rt+Z*$;for(let mt=0;mt<m.outWidth;++mt){let ht=V+mt*H,vt=mt*m.strideWidth-x;for(let Et=0;Et<h;++Et){let Kt=vt+Et*d;if(Kt<0||Kt>=m.inWidth)continue;let ie=st+Et*E[1],ve=at+Kt*_,ae=ie;for(let re=0;re<m.inChannels;++re){let Ce=U[ve+re*L];for(let ge=0;ge<m.outChannels;++ge)et[ht+ge*K]+=Ce*X[ae+ge];ae+=m.outChannels}}}}}}return e.makeTensorInfo(w.shape,w.dtype,et)}var D1={kernelName:Ls,backendName:"cpu",kernelFunc:k0};function GW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o;tt([n,s],"conv2dBackpropFilter");let p=I.convertConv2DDataFormat(l),m=I.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),{strideHeight:f,strideWidth:h,filterHeight:g,filterWidth:d}=m,x=m.dataFormat==="channelsLast",b=new Wt(m.filterShape,"float32"),C=m.padInfo.left,w=m.padInfo.top,S=e.data.get(n.dataId).values,E=e.data.get(s.dataId).values,A=new Wt(n.shape,n.dtype,S),$=new Wt(s.shape,s.dtype,E);for(let _=0;_<g;++_){let L=Math.max(0,Math.ceil((w-_)/f)),B=Math.min(m.outHeight,(m.inHeight+w-_)/f);for(let W=0;W<d;++W){let H=Math.max(0,Math.ceil((C-W)/h)),K=Math.min(m.outWidth,(m.inWidth+C-W)/h);for(let U=0;U<m.inChannels;++U)for(let X=0;X<m.outChannels;++X){let et=0;for(let Y=0;Y<m.batchSize;++Y)for(let rt=L;rt<B;++rt){let nt=_+rt*f-w;for(let P=H;P<K;++P){let V=W+P*h-C;x?et+=A.get(Y,nt,V,U)*$.get(Y,rt,P,X):et+=A.get(Y,U,nt,V)*$.get(Y,X,rt,P)}}b.set(et,_,W,U,X)}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var R1={kernelName:al,backendName:"cpu",kernelFunc:GW};function WW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o;tt([n,s],"conv2dBackpropInput");let p=y.computeStrides(s.shape),m=y.computeStrides(n.shape),f=I.convertConv2DDataFormat(c),h=I.computeConv2DInfo(i,s.shape,a,1,l,u,!1,f),g=new Wt(h.inShape,"float32"),d=g.values,x=e.data.get(n.dataId).values,b=e.data.get(s.dataId).values,[C,w,S]=p,{batchSize:E,filterHeight:A,filterWidth:$,inChannels:_,inHeight:L,inWidth:B,outChannels:W,outHeight:H,outWidth:K,strideHeight:U,strideWidth:X}=h;f=h.dataFormat;let et=A-1-h.padInfo.top,Y=$-1-h.padInfo.left,rt=f==="channelsLast",nt=g.strides[0],P=rt?g.strides[1]:g.strides[2],V=rt?g.strides[2]:1,G=rt?1:g.strides[1],q=m[0],Z=rt?m[1]:m[2],st=rt?m[2]:1,at=rt?1:m[1];for(let mt=0;mt<E;++mt)for(let ht=0;ht<_;++ht)for(let vt=0;vt<L;++vt){let Et=vt-et,Kt=Math.max(0,Math.ceil(Et/U)),ie=Math.min(H,(A+Et)/U);for(let ve=0;ve<B;++ve){let ae=ve-Y,re=Math.max(0,Math.ceil(ae/X)),Ce=Math.min(K,($+ae)/X),ge=0;for(let Ze=Kt;Ze<ie;++Ze){let Ss=Ze*U-Et;for(let Wr=re;Wr<Ce;++Wr){let zi=Wr*X-ae,Io=q*mt+Z*Ze+st*Wr,hn=C*(A-1-Ss)+w*($-1-zi)+S*ht;for(let Is=0;Is<W;++Is){let vs=x[Io+at*Is],Ns=b[hn+Is];ge+=vs*Ns}}}let fn=nt*mt+P*vt+V*ve+G*ht;d[fn]=ge}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var F1={kernelName:Ps,backendName:"cpu",kernelFunc:WW};function UW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o;tt([n,s],"conv3d");let c=I.computeConv3DInfo(n.shape,s.shape,i,l,a),{filterDepth:u,filterHeight:p,filterWidth:m,dilationDepth:f,dilationHeight:h,dilationWidth:g,padInfo:d}=c,x=d.front,b=d.left,C=d.top,w=new Wt(c.outShape,n.dtype),S=e.data.get(n.dataId).values,E=e.data.get(s.dataId).values,A=w.values,$=y.computeStrides(n.shape),_=y.computeStrides(s.shape);for(let L=0;L<c.batchSize;++L){let B=L*$[0],W=L*w.strides[0];for(let H=0;H<c.outDepth;++H){let K=W+H*w.strides[1],U=H*c.strideDepth-x;for(let X=0;X<u;++X){let et=U+X*f;if(et<0||et>=c.inDepth)continue;let Y=X*_[0],rt=B+et*$[1];for(let nt=0;nt<c.outHeight;++nt){let P=K+nt*w.strides[2],V=nt*c.strideHeight-C;for(let G=0;G<p;++G){let q=V+G*h;if(q<0||q>=c.inHeight)continue;let Z=Y+G*_[1],st=rt+q*$[2];for(let at=0;at<c.outWidth;++at){let mt=P+at*c.outChannels,ht=at*c.strideWidth-b;for(let vt=0;vt<m;++vt){let Et=ht+vt*g;if(Et<0||Et>=c.inWidth)continue;let Kt=Z+vt*_[2],ie=st+Et*c.inChannels,ve=Kt;for(let ae=0;ae<c.inChannels;++ae){let re=S[ie+ae];for(let Ce=0;Ce<c.outChannels;++Ce)A[mt+Ce]+=re*E[ve+Ce];ve+=c.outChannels}}}}}}}}return e.makeTensorInfo(w.shape,w.dtype,w.values)}var _1={kernelName:zs,backendName:"cpu",kernelFunc:UW};function HW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o;tt([n,s],"conv3dBackpropFilterV2");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=I.computeConv3DInfo(n.shape,l,i,1,a),m=p.strideDepth,f=p.strideHeight,h=p.strideWidth,g=p.filterDepth,d=p.filterHeight,x=p.filterWidth,b=new Wt(p.filterShape,"float32"),C=b.values,[w,S,E,A]=b.strides,$=e.data.get(s.dataId).values,[_,L,B,W]=u,H=e.data.get(n.dataId).values,[K,U,X,et]=c,Y=p.padInfo.front,rt=p.padInfo.left,nt=p.padInfo.top;for(let P=0;P<g;++P){let V=Math.max(0,Math.ceil((Y-P)/m)),G=Math.min(p.outDepth,(p.inDepth+Y-P)/m),q=P*w;for(let Z=0;Z<d;++Z){let st=Math.max(0,Math.ceil((nt-Z)/f)),at=Math.min(p.outHeight,(p.inHeight+nt-Z)/f),mt=Z*S+q;for(let ht=0;ht<x;++ht){let vt=Math.max(0,Math.ceil((rt-ht)/h)),Et=Math.min(p.outWidth,(p.inWidth+rt-ht)/h),Kt=ht*E+mt;for(let ie=0;ie<p.inChannels;++ie){let ve=ie*A+Kt;for(let ae=0;ae<p.outChannels;++ae){let re=0;for(let Ce=0;Ce<p.batchSize;++Ce){let ge=Ce*K,fn=Ce*_;for(let Ze=V;Ze<G;++Ze){let Wr=(P+Ze*m-Y)*U+ge,zi=Ze*L+fn;for(let Io=st;Io<at;++Io){let Is=(Z+Io*f-nt)*X+Wr,vs=Io*B+zi;for(let Ns=vt;Ns<Et;++Ns){let fy=(ht+Ns*h-rt)*et+Is,hy=Ns*W+vs;re+=H[fy+ie]*$[hy+ae]}}}}C[ve+ae]=re}}}}}return e.makeTensorInfo(b.shape,b.dtype,b.values)}var O1={kernelName:ll,backendName:"cpu",kernelFunc:HW};function KW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o;tt([n],"conv3dBackpropInputV2");let c=y.computeStrides(n.shape),u=y.computeStrides(s.shape),p=I.computeConv3DInfo(l,s.shape,a,1,i),m=new Wt(p.inShape,"float32"),f=m.values,[h,g,d,x]=m.strides,b=e.data.get(n.dataId).values,[C,w,S,E]=c,A=e.data.get(s.dataId).values,[$,_,L,B]=u,{batchSize:W,filterDepth:H,filterHeight:K,filterWidth:U,inChannels:X,inDepth:et,inHeight:Y,inWidth:rt,outChannels:nt,outDepth:P,outHeight:V,outWidth:G,strideDepth:q,strideHeight:Z,strideWidth:st}=p,at=H-1-p.padInfo.front,mt=K-1-p.padInfo.top,ht=U-1-p.padInfo.left;for(let vt=0;vt<W;++vt)for(let Et=0;Et<X;++Et)for(let Kt=0;Kt<et;++Kt){let ie=Kt-at,ve=Math.max(0,Math.ceil(ie/q)),ae=Math.min(P,(H+ie)/q);for(let re=0;re<Y;++re){let Ce=re-mt,ge=Math.max(0,Math.ceil(Ce/Z)),fn=Math.min(V,(K+Ce)/Z);for(let Ze=0;Ze<rt;++Ze){let Ss=Ze-ht,Wr=Math.max(0,Math.ceil(Ss/st)),zi=Math.min(G,(U+Ss)/st),Io=0;for(let hn=ve;hn<ae;++hn){let Is=hn*q-ie;for(let vs=ge;vs<fn;++vs){let Ns=vs*Z-Ce;for(let Tu=Wr;Tu<zi;++Tu){let fy=Tu*st-Ss,hy=C*vt+w*hn+S*vs+E*Tu,d_=$*(H-1-Is)+_*(K-1-Ns)+L*(U-1-fy)+B*Et;for(let Af=0;Af<nt;++Af){let g_=b[hy+Af],x_=A[d_+Af];Io+=g_*x_}}}}f[h*vt+g*Kt+d*re+x*Ze+Et]=Io}}}return e.makeTensorInfo(m.shape,m.dtype,m.values)}var L1={kernelName:cl,backendName:"cpu",kernelFunc:KW};var qW=It("Cos",r=>Math.cos(r)),P1={kernelName:"Cos",backendName:"cpu",kernelFunc:qW};var jW=It(Tn,r=>Math.cosh(r)),z1={kernelName:Tn,backendName:"cpu",kernelFunc:jW};function XW(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,[u,p,m,f]=n.shape,h=s.shape[0],[g,d]=a,x=dt([h,g,d,f],"float32"),b=e.data.get(s.dataId).values,C=e.data.get(i.dataId).values,w=e.data.get(n.dataId).values,S=y.computeStrides(n.shape),E=y.computeStrides(x.shape);for(let A=0;A<h;A++){let $=A*4,_=b[$],L=b[$+1],B=b[$+2],W=b[$+3],H=C[A];if(H>=u)continue;let K=g>1?(B-_)*(p-1)/(g-1):0,U=d>1?(W-L)*(m-1)/(d-1):0;for(let X=0;X<g;X++){let et=g>1?_*(p-1)+X*K:.5*(_+B)*(p-1);if(et<0||et>p-1){for(let Y=0;Y<d;Y++)for(let rt=0;rt<f;rt++){let nt=rt+Y*E[2]+X*E[1]+A*E[0];x.values[nt]=c}continue}if(l==="bilinear"){let Y=Math.floor(et),rt=Math.ceil(et),nt=et-Y;for(let P=0;P<d;P++){let V=d>1?L*(m-1)+P*U:.5*(L+W)*(m-1);if(V<0||V>m-1){for(let st=0;st<f;st++){let at=st+P*E[2]+X*E[1]+A*E[0];x.values[at]=c}continue}let G=Math.floor(V),q=Math.ceil(V),Z=V-G;for(let st=0;st<f;st++){let at=st+G*S[2]+Y*S[1]+H*S[0],mt=w[at];at=st+q*S[2]+Y*S[1]+H*S[0];let ht=w[at];at=st+G*S[2]+rt*S[1]+H*S[0];let vt=w[at];at=st+q*S[2]+rt*S[1]+H*S[0];let Et=w[at],Kt=mt+(ht-mt)*Z,ie=vt+(Et-vt)*Z;at=st+P*E[2]+X*E[1]+A*E[0],x.values[at]=Kt+(ie-Kt)*nt}}}else for(let Y=0;Y<d;++Y){let rt=d>1?L*(m-1)+Y*U:.5*(L+W)*(m-1);if(rt<0||rt>m-1){for(let V=0;V<f;V++){let G=V+Y*E[2]+X*E[1]+A*E[0];x.values[G]=c}continue}let nt=Math.round(rt),P=Math.round(et);for(let V=0;V<f;V++){let G=V+nt*S[2]+P*S[1]+H*S[0],q=V+Y*E[2]+X*E[1]+A*E[0];x.values[q]=w[G]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var M1={kernelName:pl,backendName:"cpu",kernelFunc:XW};function YW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;tt(n,"cumprod");let l=I.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=pe({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Ne(c.dtype,"int32"),m=y.makeOnesTypedArray(y.sizeFromShape(c.shape),p),f=e.data.get(c.dataId).values,h=c.shape[c.shape.length-1],g=a?(x,b)=>x+h-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=h)for(let b=0;b<h;b++){let C=g(x,b);if(b===0)m[C]=i?1:f[C];else{let w=g(x,b-1);m[C]=i?f[w]*m[w]:f[C]*m[w]}}let d=e.makeTensorInfo(c.shape,p,m);if(l!=null){let x=I.getUndoAxesPermutation(l),b=pe({inputs:{x:d},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(c),b}return d}var B1={kernelName:ul,backendName:"cpu",kernelFunc:YW};function ZW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;tt(n,"cumsum");let l=I.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=pe({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=I.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Ne(c.dtype,"int32"),m=y.makeZerosTypedArray(y.sizeFromShape(c.shape),p),f=e.data.get(c.dataId).values,h=c.shape[c.shape.length-1],g=a?(x,b)=>x+h-b-1:(x,b)=>x+b;for(let x=0;x<f.length;x+=h)for(let b=0;b<h;b++){let C=g(x,b);if(b===0)m[C]=i?0:f[C];else{let w=g(x,b-1);m[C]=i?f[w]+m[w]:f[C]+m[w]}}let d=e.makeTensorInfo(c.shape,p,m);if(l!=null){let x=I.getUndoAxesPermutation(l),b=pe({inputs:{x:d},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(c),b}return d}var V1={kernelName:Ms,backendName:"cpu",kernelFunc:ZW};function JW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=nu(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=ng(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var G1={kernelName:ml,backendName:"cpu",kernelFunc:JW};function QW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o;y.assert(i==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let a=n.shape[0],l=n.shape[1],c=n.shape[2],u=n.shape[3],p=l*s,m=c*s,f=u/(s*s),h=e.data.get(n.dataId).values,g=new Float32Array(a*p*m*f),d=0;for(let x=0;x<a;++x)for(let b=0;b<p;++b){let C=Math.floor(b/s),w=b%s;for(let S=0;S<m;++S){let E=Math.floor(S/s),A=S%s,$=(w*s+A)*f;for(let _=0;_<f;++_){let B=_+$+u*(E+c*(C+l*x));g[d++]=h[B]}}}return e.makeTensorInfo([a,p,m,f],n.dtype,g)}var W1={kernelName:fl,backendName:"cpu",kernelFunc:QW};function E0(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o;tt([n,s],"depthwiseConv2DNative");let u=y.computeStrides(n.shape),p=y.computeStrides(s.shape),m=l;m==null&&(m=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(i,m),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${m}'`);let f=I.computeConv2DInfo(n.shape,s.shape,i,m,a,c,!0),{filterHeight:h,filterWidth:g,dilationHeight:d,dilationWidth:x,padInfo:b}=f,C=b.left,w=b.top,S=f.outChannels/f.inChannels,E=new Wt(f.outShape,n.dtype),A=e.data.get(n.dataId).values,$=e.data.get(s.dataId).values,_=E.values;for(let L=0;L<f.batchSize;++L){let B=L*u[0],W=L*E.strides[0];for(let H=0;H<f.outHeight;++H){let K=W+H*E.strides[1],U=H*f.strideHeight-w;for(let X=0;X<h;++X){let et=U+X*d;if(et<0||et>=f.inHeight)continue;let Y=X*p[0],rt=B+et*u[1];for(let nt=0;nt<f.outWidth;++nt){let P=K+nt*E.strides[2],V=nt*f.strideWidth-C;for(let G=0;G<g;++G){let q=V+G*x;if(q<0||q>=f.inWidth)continue;let Z=Y+G*p[1],st=rt+q*f.inChannels,at=P,mt=Z;for(let ht=0;ht<f.inChannels;++ht){let vt=A[st+ht];for(let Et=0;Et<S;++Et)_[at+Et]+=vt*$[mt+Et];at+=S,mt+=S}}}}}}return e.makeTensorInfo(E.shape,E.dtype,E.values)}var U1={kernelName:Bs,backendName:"cpu",kernelFunc:E0};function tU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o;tt([n,s],"depthwiseConv2dNativeBackpropFilter");let p=I.computeConv2DInfo(n.shape,u,i,a,l,c,!0),{strideHeight:m,strideWidth:f,filterHeight:h,filterWidth:g}=p,d=new Wt(p.filterShape,"float32"),x=p.padInfo.left,b=p.padInfo.top,C=p.outChannels/p.inChannels,w=e.data.get(n.dataId).values,S=new Wt(n.shape,n.dtype,w),E=e.data.get(s.dataId).values,A=new Wt(s.shape,s.dtype,E);for(let $=0;$<h;++$){let _=Math.max(0,Math.ceil((b-$)/m)),L=Math.min(p.outHeight,(p.inHeight+b-$)/m);for(let B=0;B<g;++B){let W=Math.max(0,Math.ceil((x-B)/f)),H=Math.min(p.outWidth,(p.inWidth+x-B)/f);for(let K=0;K<p.outChannels;++K){let U=Math.trunc(K/C),X=K%C,et=0;for(let Y=0;Y<p.batchSize;++Y)for(let rt=_;rt<L;++rt){let nt=$+rt*m-b;for(let P=W;P<H;++P){let V=B+P*f-x;et+=S.get(Y,nt,V,U)*A.get(Y,rt,P,K)}}d.set(et,$,B,U,X)}}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var H1={kernelName:hl,backendName:"cpu",kernelFunc:tU};function eU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o;tt([n,s],"depthwiseConv2DNativeBackpropInput");let p=y.computeStrides(n.shape),m=y.computeStrides(s.shape),f=I.computeConv2DInfo(u,s.shape,i,a,l,c,!0),h=new Wt(f.inShape,"float32"),g=h.values,[d,x,b]=h.strides,C=e.data.get(n.dataId).values,[w,S,E]=p,A=e.data.get(s.dataId).values,[$,_,L]=m,{batchSize:B,filterHeight:W,filterWidth:H,inChannels:K,inHeight:U,inWidth:X,outChannels:et,outHeight:Y,outWidth:rt,strideHeight:nt,strideWidth:P}=f,V=W-1-f.padInfo.top,G=H-1-f.padInfo.left,q=et/K;for(let Z=0;Z<B;++Z)for(let st=0;st<K;++st)for(let at=0;at<U;++at){let mt=at-V,ht=Math.max(0,Math.ceil(mt/nt)),vt=Math.min(Y,(W+mt)/nt);for(let Et=0;Et<X;++Et){let Kt=Et-G,ie=Math.max(0,Math.ceil(Kt/P)),ve=Math.min(rt,(H+Kt)/P),ae=0;for(let re=ht;re<vt;++re){let Ce=re*nt-mt;for(let ge=ie;ge<ve;++ge){let fn=ge*P-Kt,Ze=w*Z+S*re+E*ge,Ss=$*(W-1-Ce)+_*(H-1-fn)+L*st;for(let Wr=0;Wr<q;++Wr){let zi=st*q+Wr,Io=C[Ze+zi],hn=A[Ss+Wr];ae+=Io*hn}}}g[d*Z+x*at+b*Et+st]=ae}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var K1={kernelName:dl,backendName:"cpu",kernelFunc:eU};function rU(r){let{inputs:t,backend:e}=r,{x:o}=t,n=y.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,i=dt([n,n],o.dtype),a=i.values;for(let c=0;c<s.length;c++)a[c*n+c]=s[c];let l=[...o.shape,...o.shape];return e.makeTensorInfo(l,i.dtype,i.values)}var q1={kernelName:_f,backendName:"cpu",kernelFunc:rU};var j1={kernelName:Vs,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:i,dilations:a}=e,l=t,c=l.data.get(o.dataId).values,u=o.shape.length,p=l.data.get(n.dataId).values,m=n.shape.length,{batchSize:f,inHeight:h,inWidth:g,inChannels:d,outHeight:x,outWidth:b,padInfo:C,strideHeight:w,strideWidth:S,filterHeight:E,filterWidth:A,dilationHeight:$,dilationWidth:_,outShape:L}=I.computeDilation2DInfo(o.shape,n.shape,s,i,"NHWC",a),B=y.sizeFromShape(L),W=L.length,H=y.getArrayFromDType(o.dtype,B);for(let U=0;U<f;++U)for(let X=0;X<x;++X){let et=X*w-C.top;for(let Y=0;Y<b;++Y){let rt=Y*S-C.left;for(let nt=0;nt<d;++nt){let P=Number.MIN_SAFE_INTEGER;for(let G=0;G<E;++G){let q=et+G*$;if(q>=0&&q<h)for(let Z=0;Z<A;++Z){let st=rt+Z*_;if(st>=0&&st<g){let at=y.locToIndex([U,q,st,nt],u,y.computeStrides(o.shape)),mt=y.locToIndex([G,Z,nt],m,y.computeStrides(n.shape)),ht=c[at]+p[mt];ht>P&&(P=ht)}}}let V=y.locToIndex([U,X,Y,nt],W,y.computeStrides(L));H[V]=P}}}return{dataId:l.write(y.toTypedArray(H,o.dtype),L,o.dtype),shape:L,dtype:o.dtype}}};var X1={kernelName:Fu,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=y.toNestedArray(o.shape,c.data.get(o.dataId).values),p=y.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:h,inChannels:g,outHeight:d,outWidth:x,padInfo:b,strideHeight:C,strideWidth:w,filterHeight:S,filterWidth:E,dilationHeight:A,dilationWidth:$,outShape:_}=I.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);y.assert(s.rank===_.length,()=>`Error in ${Fu}, dy must have the same rank as output ${_.length}, but got ${s.rank}`);let L=y.toNestedArray(_,c.data.get(s.dataId).values),B=y.makeZerosNestedTypedArray(n.shape,n.dtype);for(let H=0;H<m;++H)for(let K=0;K<d;++K){let U=K*C-b.top;for(let X=0;X<x;++X){let et=X*w-b.left;for(let Y=0;Y<g;++Y){let rt=Number.MIN_SAFE_INTEGER,nt=0,P=0;for(let V=0;V<S;++V){let G=U+V*A;if(G>=0&&G<f)for(let q=0;q<E;++q){let Z=et+q*$;if(Z>=0&&Z<h){let st=u[H][G][Z][Y]+p[V][q][Y];st>rt&&(rt=st,nt=V,P=q)}}}B[nt][P][Y]+=L[H][K][X][Y]}}}return{dataId:c.write(y.toTypedArray(B,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var Y1={kernelName:Ru,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=y.toNestedArray(o.shape,c.data.get(o.dataId).values),p=y.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:m,inHeight:f,inWidth:h,inChannels:g,outHeight:d,outWidth:x,padInfo:b,strideHeight:C,strideWidth:w,filterHeight:S,filterWidth:E,dilationHeight:A,dilationWidth:$,outShape:_}=I.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);y.assert(s.rank===_.length,()=>`Error in ${Ru}, dy must have the same rank as output ${_.length}, but got ${s.rank}`);let L=y.toNestedArray(_,c.data.get(s.dataId).values),B=y.makeZerosNestedTypedArray(o.shape,o.dtype);for(let H=0;H<m;++H)for(let K=0;K<d;++K){let U=K*C-b.top;for(let X=0;X<x;++X){let et=X*w-b.left;for(let Y=0;Y<g;++Y){let rt=Number.MIN_SAFE_INTEGER,nt=U<0?0:U,P=et<0?0:et;for(let V=0;V<S;++V){let G=U+V*A;if(G>=0&&G<f)for(let q=0;q<E;++q){let Z=et+q*$;if(Z>=0&&Z<h){let st=u[H][G][Z][Y]+p[V][q][Y];st>rt&&(rt=st,nt=G,P=Z)}}}B[H][nt][P][Y]+=L[H][K][X][Y]}}}return{dataId:c.write(y.toTypedArray(B,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function oU(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{canvas:s,options:i}=o,{contextOptions:a,imageOptions:l}=i||{},c=l?.alpha||1,u=a?.contextType||"2d";if(u!=="2d")throw new Error(`Context type ${a.contextType} is not supported by the CPU backend.`);let p=s.getContext(u,a?.contextAttributes||{});if(p==null)throw new Error(`Could not get the context with ${u} type.`);let[m,f]=n.shape.slice(0,2),h=n.shape.length===2?1:n.shape[2],g=e.data.get(n.dataId).values,d=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(f*m*4);for(let C=0;C<m*f;++C){let w=[0,0,0,255*c];for(let E=0;E<h;E++){let A=g[C*h+E];if(n.dtype==="float32"){if(A<0||A>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${A}.`)}else if(n.dtype==="int32"&&(A<0||A>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${A}.`);h===1?(w[0]=A*d,w[1]=A*d,w[2]=A*d):w[E]=A*d}let S=C*4;x[S+0]=Math.round(w[0]),x[S+1]=Math.round(w[1]),x[S+2]=Math.round(w[2]),x[S+3]=Math.round(w[3])}s.width=f,s.height=m;let b=new ImageData(x,f,m);return p.putImageData(b,0,0),n}var Z1={kernelName:_u,backendName:"cpu",kernelFunc:oU};function xs(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;tt(n,"sum");let a;n.dtype==="bool"?a=bo({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):a=rr({inputs:{x:n},backend:e});let l=a.shape.length,c=y.parseAxisParam(s,a.shape),u=I.getAxesPermutation(c,l),p=c,m=a;u!=null&&(m=pe({inputs:{x:a},backend:e,attrs:{perm:u}}),p=I.getInnerMostAxes(p.length,l)),I.assertAxesAreInnerMostDims("sum",p,m.shape.length);let[f,h]=I.computeOutAndReduceShapes(m.shape,p),g=I.upcastType(m.dtype,"int32"),d=ru(e,f,g),x=y.sizeFromShape(h),b=e.data.get(d.dataId).values,C=e.data.get(m.dataId).values;for(let w=0;w<b.length;++w){let S=w*x,E=0;for(let A=0;A<x;++A)E+=C[S+A];b[w]=E}if(i){let w=I.expandShapeToKeepDim(d.shape,c),S=d;d=Ft({inputs:{x:d},backend:e,attrs:{shape:w}}),e.disposeIntermediateTensorInfo(S)}return e.disposeIntermediateTensorInfo(a),u!=null&&e.disposeIntermediateTensorInfo(m),d}var J1={kernelName:"Sum",backendName:"cpu",kernelFunc:xs};function nU(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=I.getEinsumComputePath(a,l),p=u.length,m=null,f=i.length,h=[];for(let g=0;g<p;++g){for(let d of u[g]){let{permutationIndices:x,expandDims:b}=I.getEinsumPermutation(f,l[d]),C;I.isIdentityPermutation(x)?C=s[d]:(C=pe({inputs:{x:s[d]},backend:e,attrs:{perm:x}}),h.push(C));let w=C.shape.slice();for(let S=0;S<b.length;++S)w.splice(b[S],0,1);y.arraysEqual(C.shape,w)||(C=Ft({inputs:{x:C},backend:e,attrs:{shape:w}}),h.push(C)),m===null?m=C:(m=Pa({inputs:{a:C,b:m},backend:e}),h.push(m))}g<p-1&&(c[g]>=0&&(m=xs({inputs:{x:m},backend:e,attrs:{axis:c[g]-(i.length-f),keepDims:!1}}),h.push(m)),f--)}for(let g of h)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var Q1={kernelName:gl,backendName:"cpu",kernelFunc:nU};function sU(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;tt([o,n],"eluGrad");let s=new Float32Array(y.sizeFromShape(n.shape)),i=e.data.get(n.dataId).values,a=e.data.get(o.dataId).values;for(let l=0;l<i.length;++l){let c=i[l];c>=0?s[l]=a[l]:s[l]=a[l]*(c+1)}return e.makeTensorInfo(n.shape,"float32",s)}var tE={kernelName:xl,backendName:"cpu",kernelFunc:sU};var iU=I.ERF_P,aU=I.ERF_A1,lU=I.ERF_A2,cU=I.ERF_A3,uU=I.ERF_A4,pU=I.ERF_A5,mU=It("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+iU*e);return t*(1-((((pU*o+uU)*o+cU)*o+lU)*o+aU)*o*Math.exp(-e*e))}),eE={kernelName:"Erf",backendName:"cpu",kernelFunc:mU};function lu(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,i=n.shape.length,a=n.shape.slice(),l=s;return s<0&&(y.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),a.splice(l,0,1),Ft({inputs:{x:n},backend:e,attrs:{shape:a}})}var rE={kernelName:Gs,backendName:"cpu",kernelFunc:lu};var fU=Rt((r,t)=>r/t),uf=Pt(kn,fU),pf={kernelName:kn,backendName:"cpu",kernelFunc:uf};function Ng(r,t,e){let o=r.shape,n=o[0],s=o[1],i=e.data.get(r.dataId),a=i.complexTensorInfos.real,l=i.complexTensorInfos.imag,c=[n,s],u=y.sizeFromShape(c),p=y.getTypedArrayFromDType("float32",u),m=y.getTypedArrayFromDType("float32",u);for(let d=0;d<n;d++){let x=Co({inputs:{x:a},backend:e,attrs:{begin:[d,0],size:[1,s]}}),b=Co({inputs:{x:l},backend:e,attrs:{begin:[d,0],size:[1,s]}}),C=Re({inputs:{real:x,imag:b},backend:e}),{real:w,imag:S}=hU(C,t,e),E=I.mergeRealAndImagArrays(w,S);for(let A=0;A<s;A++){let $=I.getComplexWithIndex(E,A);p[d*s+A]=$.real,m[d*s+A]=$.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(b),e.disposeIntermediateTensorInfo(C)}let f=e.makeTensorInfo(c,"float32",p),h=e.makeTensorInfo(c,"float32",m),g=Re({inputs:{real:f,imag:h},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),g}function hU(r,t,e){let o=y.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,i=e.data.get(n.complexTensorInfos.imag.dataId).values;if(dU(o)){let a=A0(s,i,o,t,e),l=[r.shape[0],r.shape[1]];if(t){let c=e.makeTensorInfo(l,"float32",a.real),u=e.makeTensorInfo(l,"float32",a.imag),p=e.makeTensorInfo([],"float32",y.createScalarValue(o,"float32")),m=rr({inputs:{x:p},backend:e}),f=pf.kernelFunc({inputs:{a:c,b:p},backend:e}),h=pf.kernelFunc({inputs:{a:u,b:m},backend:e}),g=e.data.get(f.dataId).values,d=e.data.get(h.dataId).values;return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),{real:g,imag:d}}return a}else{let a=I.mergeRealAndImagArrays(s,i),l=gU(a,o,t);return I.splitRealAndImagArrays(l)}}function dU(r){return(r&r-1)===0}function A0(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=I.mergeRealAndImagArrays(r,t),i=e/2,a=I.complexWithEvenIndex(s),l=a.real,c=a.imag,u=[l.length],p=n.makeTensorInfo(u,"float32",l),m=n.makeTensorInfo(u,"float32",c),f=Re({inputs:{real:p,imag:m},backend:n}),h=I.complexWithOddIndex(s),g=h.real,d=h.imag,x=[g.length],b=n.makeTensorInfo(x,"float32",g),C=n.makeTensorInfo(x,"float32",d),w=Re({inputs:{real:b,imag:C},backend:n}),S=A0(l,c,i,o,n),E=S.real,A=S.imag,$=[E.length],_=n.makeTensorInfo($,"float32",E),L=n.makeTensorInfo($,"float32",A),B=Re({inputs:{real:_,imag:L},backend:n}),W=A0(g,d,i,o,n),H=W.real,K=W.imag,U=[H.length],X=n.makeTensorInfo(U,"float32",H),et=n.makeTensorInfo(U,"float32",K),Y=Re({inputs:{real:X,imag:et},backend:n}),rt=I.exponents(e,o),nt=[rt.real.length],P=n.makeTensorInfo(nt,"float32",rt.real),V=n.makeTensorInfo(nt,"float32",rt.imag),G=Re({inputs:{real:P,imag:V},backend:n}),q=Pa({inputs:{a:G,b:Y},backend:n}),Z=ln({inputs:{a:B,b:q},backend:n}),st=lf({inputs:{a:B,b:q},backend:n}),at=yo({inputs:{input:Z},backend:n}),mt=yo({inputs:{input:st},backend:n}),ht=cn({inputs:{input:Z},backend:n}),vt=cn({inputs:{input:st},backend:n}),Et=Di({inputs:[at,mt],backend:n,attrs:{axis:0}}),Kt=Di({inputs:[ht,vt],backend:n,attrs:{axis:0}}),ie=n.data.get(Et.dataId).values,ve=n.data.get(Kt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(b),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(L),n.disposeIntermediateTensorInfo(B),n.disposeIntermediateTensorInfo(X),n.disposeIntermediateTensorInfo(et),n.disposeIntermediateTensorInfo(Y),n.disposeIntermediateTensorInfo(P),n.disposeIntermediateTensorInfo(V),n.disposeIntermediateTensorInfo(G),n.disposeIntermediateTensorInfo(q),n.disposeIntermediateTensorInfo(Z),n.disposeIntermediateTensorInfo(st),n.disposeIntermediateTensorInfo(at),n.disposeIntermediateTensorInfo(ht),n.disposeIntermediateTensorInfo(mt),n.disposeIntermediateTensorInfo(vt),n.disposeIntermediateTensorInfo(Et),n.disposeIntermediateTensorInfo(Kt),{real:ie,imag:ve}}function gU(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,i=0;for(let a=0;a<t;a++){let l=I.exponent(n*a,t,e),c=I.getComplexWithIndex(r,a);s+=c.real*l.real-c.imag*l.imag,i+=c.real*l.imag+c.imag*l.real}e&&(s/=t,i/=t),I.assignToTypedArray(o,s,i,n)}return o}function xU(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=Ft({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=Ng(a,!1,e),c=Ft({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var oE={kernelName:"FFT",backendName:"cpu",kernelFunc:xU};function mf(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,i=s||y.inferDtype(n),a=y.getArrayFromDType(i,y.sizeFromShape(o));return yU(a,n,i),t.makeTensorInfo(o,i,a)}var nE={kernelName:yl,backendName:"cpu",kernelFunc:mf};function yU(r,t,e){r.fill(t)}var sE={kernelName:bl,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[i,a,l,c]=o.shape,u=n.data.get(o.dataId).values;for(let m=0;m<i;m++){let f=m*l*a*c;for(let h=0;h<a;h++){let g=h*(l*c);for(let d=0;d<l;d++){let x=d*c;for(let b=0;b<c;b++){let C=Math.round(l-d-1),w=f+g+x+b,S=u[w];if(C>=0&&C<l){let E=C*c,A=f+g+E+b;S=u[A]}s[w]=S}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function bU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=k0({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m}});if(i){let d=g;if(u==="NCHW"&&i.shape.length===1&&i.shape[0]!==1){let x=Ft({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});g=ln({inputs:{a:g,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else g=ln({inputs:{a:g,b:i},backend:e});e.disposeIntermediateTensorInfo(d)}if(f){let d=g;if(u==="NCHW"&&f==="prelu"&&a.shape.length===1&&a.shape[0]!==1){let x=Ft({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});g=za(e,g,f,x,h),e.disposeIntermediateTensorInfo(x)}else g=za(e,g,f,a,h);e.disposeIntermediateTensorInfo(d)}return g}var iE={kernelName:Qi,backendName:"cpu",kernelFunc:bU};function wU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=E0({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m}});if(i){let d=g;g=ln({inputs:{a:g,b:i},backend:e}),e.disposeIntermediateTensorInfo(d)}if(f){let d=g;g=za(e,g,f,a,h),e.disposeIntermediateTensorInfo(d)}return g}var aE={kernelName:ta,backendName:"cpu",kernelFunc:wU};function CU(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=y.sizeFromShape(o.shape),i=n.shape,a=i[i.length-1],[l,c,u,p]=I.prepareAndValidate(o,n);if(c===0)return e.makeTensorInfo(l,o.dtype,[]);let m=e.data.get(n.dataId).values,f=e.bufferSync(o),h=ig(m,f,o.dtype,c,a,u,p,o.shape,s);return e.makeTensorInfo(l,o.dtype,h.values)}var lE={kernelName:Of,backendName:"cpu",kernelFunc:CU};function SU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o;tt([n,s],"gatherV2");let l=y.parseAxisParam(i,n.shape)[0],c=e.data.get(s.dataId).values,u=n.shape[l];for(let w=0;w<c.length;++w){let S=c[w];y.assert(S<=u-1&&S>=0,()=>`GatherV2: the index value ${S} is not in [0, ${u-1}]`)}let p=a;a==null&&(p=0);let m=y.sizeFromShape(s.shape),f=I.segment_util.collectGatherOpShapeInfo(n,s,l,p),h=Ft({inputs:{x:n},backend:e,attrs:{shape:[f.batchSize,f.outerSize,f.dimSize,f.sliceSize]}}),g=Ft({inputs:{x:s},backend:e,attrs:{shape:[f.batchSize,m/f.batchSize]}}),d=[f.batchSize,f.outerSize,m/f.batchSize,f.sliceSize],x=e.bufferSync(g),b=e.bufferSync(h),C=ag(b,x,d);return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),e.makeTensorInfo(f.outputShape,C.dtype,C.values)}var cE={kernelName:Us,backendName:"cpu",kernelFunc:SU};function IU(r){let{inputs:t,backend:e}=r,{input:o}=t,n=y.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=Ft({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=Ng(a,!0,e),c=Ft({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var uE={kernelName:wl,backendName:"cpu",kernelFunc:IU};var vU=It(Rn,r=>Number.isFinite(r)?1:0,"bool"),pE={kernelName:Rn,backendName:"cpu",kernelFunc:vU};var NU=It(Fn,r=>Math.abs(r)===1/0?1:0,"bool"),mE={kernelName:Fn,backendName:"cpu",kernelFunc:NU};var TU=It(_n,r=>Number.isNaN(r)?1:0,"bool"),fE={kernelName:_n,backendName:"cpu",kernelFunc:TU};function kU(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=lg(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var hE={kernelName:Lf,backendName:"cpu",kernelFunc:kU};var EU=It(On,r=>Math.log1p(r)),dE={kernelName:On,backendName:"cpu",kernelFunc:EU};var AU=Rt((r,t)=>r&&t),$U=Pt(ji,AU,null,"bool"),gE={kernelName:ji,backendName:"cpu",kernelFunc:$U};var DU=It(Xi,r=>r?0:1,"bool"),xE={kernelName:Xi,backendName:"cpu",kernelFunc:DU};var RU=Rt((r,t)=>r||t),FU=Pt(Yi,RU,null,"bool"),yE={kernelName:Yi,backendName:"cpu",kernelFunc:FU};function _U(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o;tt(n,"LRN");let c=n.shape[3],u=c-1,p=e.data.get(n.dataId).values,m=y.sizeFromShape(n.shape),f=new Float32Array(m);function h(g){let d=g%c,x=g-d+Math.max(0,d-s),b=g-d+Math.min(d+s,u),C=0;for(;x<=b;x++){let w=p[x];C+=w*w}return C}for(let g=0;g<m;g++){let d=h(g),x=p[g]*Math.pow(i+a*d,-l);f[g]=x}return e.makeTensorInfo(n.shape,n.dtype,f)}var bE={kernelName:"LRN",backendName:"cpu",kernelFunc:_U};function OU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o;tt(i,"LRNGrad");let p=y.sizeFromShape(i.shape),m=i.shape[3],f=e.data.get(i.dataId).values,h=e.data.get(n.dataId).values,g=e.data.get(s.dataId).values,d=new Float32Array(p),x=p;for(let b=0;b<x;b++){let C=b%m,w=b-C+Math.max(0,C-a),S=b-C+Math.min(m,C+a+1),E=0;for(let A=w;A<S;A++)E+=Math.pow(h[A],2);E=c*E+l;for(let A=w;A<S;A++){let $=-2*c*u*h[A]*g[b]/E;b===A&&($+=Math.pow(E,-u)),$*=f[b],d[A]+=$}}return e.makeTensorInfo(i.shape,n.dtype,d)}var wE={kernelName:Sl,backendName:"cpu",kernelFunc:OU};function $0(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=e,l=n.shape,c=l.length,u=y.parseAxisParam(s,l),p=u,m=I.getAxesPermutation(p,c),f=a.data.get(n.dataId).values;if(m!=null){let w=new Array(c);for(let S=0;S<w.length;S++)w[S]=l[m[S]];f=su(f,l,n.dtype,m,w),p=I.getInnerMostAxes(p.length,c),l=w}tt(n,"max"),I.assertAxesAreInnerMostDims("max",p,c);let[h,g]=I.computeOutAndReduceShapes(l,p),d=y.sizeFromShape(g),x=cg(f,d,h,n.dtype),b=a.write(x,h,n.dtype),C=h;return i&&(C=I.expandShapeToKeepDim(h,u)),{dataId:b,shape:C,dtype:n.dtype}}var CE={kernelName:"Max",backendName:"cpu",kernelFunc:$0};function LU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;tt(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;y.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))p=rr({inputs:{x:n},backend:e});else{let m=e.data.get(n.dataId).values,f=y.computeStrides(n.shape),h=au(m,n.shape,n.dtype,f,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,h.values)}return p}var SE={kernelName:Ks,backendName:"cpu",kernelFunc:LU};function PU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;tt(n,"maxPool3d");let u=I.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,m=vg(p,n.shape,n.dtype,y.computeStrides(n.shape),u,"max");return e.makeTensorInfo(m.shape,"float32",m.values)}var IE={kernelName:qs,backendName:"cpu",kernelFunc:PU};function zU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;tt([n,s],"maxPool3DGrad");let u=I.computePool3DInfo(s.shape,i,a,1,l,c),p=e.bufferSync(s),m=y1(p,u),f=u.strideDepth,h=u.strideHeight,g=u.strideWidth,d=u.dilationDepth,x=u.dilationHeight,b=u.dilationWidth,C=u.effectiveFilterDepth,w=u.effectiveFilterHeight,S=u.effectiveFilterWidth,E=C-1-u.padInfo.front,A=S-1-u.padInfo.left,$=w-1-u.padInfo.top,_=dt(s.shape,"float32"),L=e.bufferSync(n);for(let B=0;B<u.batchSize;++B)for(let W=0;W<u.inChannels;++W)for(let H=0;H<u.inDepth;++H)for(let K=0;K<u.inHeight;++K)for(let U=0;U<u.inWidth;++U){let X=H-E,et=K-$,Y=U-A,rt=0;for(let nt=0;nt<C;nt+=d){let P=(X+nt)/f;if(!(P<0||P>=u.outDepth||Math.floor(P)!==P))for(let V=0;V<w;V+=x){let G=(et+V)/h;if(!(G<0||G>=u.outHeight||Math.floor(G)!==G))for(let q=0;q<S;q+=b){let Z=(Y+q)/g;if(Z<0||Z>=u.outWidth||Math.floor(Z)!==Z)continue;let st=C*w*S-1-m.get(B,P,G,Z,W),at=nt*w*S+V*S+q,mt=st===at?1:0;if(mt===0)continue;let ht=L.get(B,P,G,Z,W);rt+=ht*mt}}}_.set(rt,B,H,K,U,W)}return e.makeTensorInfo(_.shape,_.dtype,_.values)}var vE={kernelName:vl,backendName:"cpu",kernelFunc:zU};function MU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;tt([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,m=I.computePool2DInfo(a.shape,l,c,1,u,p),f=e.data.get(a.dataId).values,h=dt(m.outShape,a.dtype,Ig(f,a.shape,a.dtype,m).values),g=m.strideHeight,d=m.strideWidth,x=m.dilationHeight,b=m.dilationWidth,C=m.effectiveFilterHeight,w=m.effectiveFilterWidth,S=w-1-m.padInfo.left,E=C-1-m.padInfo.top,A=dt(a.shape,"float32"),$=e.data.get(n.dataId).values,_=dt(n.shape,"float32",$);for(let L=0;L<m.batchSize;++L)for(let B=0;B<m.inChannels;++B)for(let W=0;W<m.inHeight;++W)for(let H=0;H<m.inWidth;++H){let K=W-E,U=H-S,X=0;for(let et=0;et<C;et+=x){let Y=(K+et)/g;if(!(Y<0||Y>=m.outHeight||Math.floor(Y)!==Y))for(let rt=0;rt<w;rt+=b){let nt=(U+rt)/d;if(nt<0||nt>=m.outWidth||Math.floor(nt)!==nt)continue;let P=C*w-1-h.get(L,Y,nt,B),V=et*w+rt,G=P===V?1:0;if(G===0)continue;let q=_.get(L,Y,nt,B);X+=q*G}}A.set(X,L,W,H,B)}return e.makeTensorInfo(A.shape,A.dtype,A.values)}var NE={kernelName:Il,backendName:"cpu",kernelFunc:MU};function TE(r,t,e,o,n){let s=y.computeStrides(t),i=au(r,t,e,s,n,"max"),a=Ig(r,t,e,n,!0,o);return[i.values,a.values]}var kE={kernelName:Pf,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;tt(o,"MaxPoolWithArgmax");let c=l.data.get(o.dataId).values,u=I.computePool2DInfo(o.shape,n,s,[1,1],i),[p,m]=TE(c,o.shape,o.dtype,a,u),f=l.write(p,u.outShape,o.dtype),h=l.write(m,u.outShape,o.dtype);return[{dataId:f,shape:u.outShape,dtype:o.dtype},{dataId:h,shape:u.outShape,dtype:"int32"}]}};function BU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=y.parseAxisParam(s,n.shape),c=I.computeOutAndReduceShapes(n.shape,a)[1],u=y.sizeFromShape(c),p=[],m=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(m);let f=bo({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(f);let h=uf({inputs:{a:f,b:m},backend:e});p.push(h);let g=xs({inputs:{x:h},backend:e,attrs:{axis:s,keepDims:i}});return p.forEach(d=>e.disposeIntermediateTensorInfo(d)),g}var EE={kernelName:js,backendName:"cpu",kernelFunc:BU};function VU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;tt(n,"min");let a=y.parseAxisParam(s,n.shape),l=a,c=I.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=pe({inputs:{x:n},backend:e,attrs:{perm:c}}),l=I.getInnerMostAxes(l.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",l,u.shape.length);let[p,m]=I.computeOutAndReduceShapes(u.shape,l),f=y.sizeFromShape(m),h=y.makeZerosTypedArray(y.sizeFromShape(p),u.dtype),g=e.data.get(u.dataId).values;for(let x=0;x<h.length;++x){let b=x*f,C=g[b];for(let w=0;w<f;++w){let S=g[b+w];(Number.isNaN(S)||S<C)&&(C=S)}h[x]=C}c!=null&&e.disposeIntermediateTensorInfo(u);let d=e.makeTensorInfo(p,u.dtype,h);if(i){let x=I.expandShapeToKeepDim(p,a),b=Ft({inputs:{x:d},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(d),b}return d}var AE={kernelName:"Min",backendName:"cpu",kernelFunc:VU};function GU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:i}=o;tt(n,"mirrorPad");let a=s.map((C,w)=>C[0]+n.shape[w]+C[1]),l=s.map(C=>C[0]),c=s.map((C,w)=>C[0]+n.shape[w]),u=i==="reflect"?0:1,p=e.data.get(n.dataId).values,m=n.shape.length,f=y.computeStrides(n.shape),h=y.sizeFromShape(a),g=a.length,d=y.computeStrides(a),x=y.getTypedArrayFromDType(n.dtype,h);for(let C=0;C<h;C++){let w=y.indexToLoc(C,g,d);for(let E=0;E<g;E++)w[E]<l[E]?w[E]=l[E]*2-w[E]-u:w[E]>=c[E]&&(w[E]=(c[E]-1)*2-w[E]+u);w=w.map((E,A)=>E-l[A]);let S=y.locToIndex(w,m,f);x[C]=p[S]}return{dataId:e.write(x,a,n.dtype),shape:a,dtype:n.dtype}}var $E={kernelName:Xs,backendName:"cpu",kernelFunc:GU};var WU=Rt(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),UU=Pt("Mod",WU),DE={kernelName:"Mod",backendName:"cpu",kernelFunc:UU};var FE=ku(lp());function D0(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=n.shape.length,a=s;if(a===-1&&(a=i-1),a!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${a}`);let l=y.parseAxisParam([a],n.shape),c=$0({inputs:{x:n},backend:e,attrs:{reductionIndices:l,keepDims:!1}}),u=I.expandShapeToKeepDim(c.shape,l),p=Ft({inputs:{x:c},backend:e,attrs:{shape:u}}),m=lf({inputs:{a:n,b:p},backend:e}),f=Jw({inputs:{x:m},backend:e}),h=xs({inputs:{x:f},backend:e,attrs:{axis:l,keepDims:!1}}),g=Ft({inputs:{x:h},backend:e,attrs:{shape:u}}),d=uf({inputs:{a:f,b:g},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),d}var RE={kernelName:ui,backendName:"cpu",kernelFunc:D0};function HU(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o;tt(n,"multinomial");let l=a?n:D0({inputs:{logits:n},backend:e,attrs:{dim:-1}}),c=l.shape[0],u=l.shape[1],p=e.data.get(l.dataId).values,m=[c,s],f=y.makeZerosTypedArray(y.sizeFromShape(m),"int32");for(let h=0;h<c;++h){let g=h*u,d=new Float32Array(u-1);d[0]=p[g];for(let C=1;C<d.length;++C)d[C]=d[C-1]+p[g+C];let x=FE.alea(i.toString()),b=h*s;for(let C=0;C<s;++C){let w=x();f[b+C]=d.length;for(let S=0;S<d.length;S++)if(w<d[S]){f[b+C]=S;break}}}return a||e.disposeIntermediateTensorInfo(l),e.makeTensorInfo(m,"int32",f)}var _E={kernelName:zf,backendName:"cpu",kernelFunc:HU};var KU=er.nonMaxSuppressionV3Impl;function qU(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o;tt(n,"NonMaxSuppression");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=KU(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var OE={kernelName:Nl,backendName:"cpu",kernelFunc:qU};var jU=er.nonMaxSuppressionV4Impl;function XU(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o;tt(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:m,validOutputs:f}=jU(u,p,i,a,l,c);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var LE={kernelName:Tl,backendName:"cpu",kernelFunc:XU};var YU=er.nonMaxSuppressionV5Impl;function ZU(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o;tt(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,m=i,f=a,h=l,g=c,{selectedIndices:d,selectedScores:x}=YU(u,p,m,f,h,g);return[e.makeTensorInfo([d.length],"int32",new Int32Array(d)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var PE={kernelName:kl,backendName:"cpu",kernelFunc:ZU};function JU(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o;tt(n,"oneHot");let c=y.sizeFromShape(n.shape),u=new Float32Array(c*i);u.fill(l);let p=e.data.get(n.dataId).values;for(let m=0;m<c;++m)p[m]>=0&&p[m]<i&&(u[m*i+p[m]]=a);return e.makeTensorInfo([...n.shape,i],s,u)}var zE={kernelName:Zs,backendName:"cpu",kernelFunc:JU};function ff(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=yo({inputs:{input:o},backend:e}),s=ff({inputs:{x:n},backend:e}),i=cn({inputs:{input:o},backend:e}),a=ff({inputs:{x:i},backend:e}),l=Re({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return mf({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var ME={kernelName:fi,backendName:"cpu",kernelFunc:ff};function BE(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=yo({inputs:{input:o},backend:e}),s=BE({inputs:{x:n},backend:e}),i=cn({inputs:{input:o},backend:e}),a=ff({inputs:{x:i},backend:e}),l=Re({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return mf({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var VE={kernelName:Ys,backendName:"cpu",kernelFunc:BE};function R0(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return lu({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=lu({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=Di({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var GE={kernelName:Js,backendName:"cpu",kernelFunc:R0};function QU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;tt(n,"pad");let a=s.map((b,C)=>b[0]+n.shape[C]+b[1]),l=s.map(b=>b[0]),c=e.data.get(n.dataId).values,u=y.sizeFromShape(n.shape),p=n.shape.length,m=y.computeStrides(n.shape),f=y.sizeFromShape(a),h=a.length,g=y.computeStrides(a),d=y.getTypedArrayFromDType(n.dtype,f);i!==0&&d.fill(i);for(let b=0;b<u;b++){let w=y.indexToLoc(b,p,m).map((E,A)=>E+l[A]),S=y.locToIndex(w,h,g);d[S]=c[b]}return{dataId:e.write(d,a,n.dtype),shape:a,dtype:n.dtype}}var Tg={kernelName:Qs,backendName:"cpu",kernelFunc:QU};var t4=Rt((r,t)=>Math.pow(r,t)),e4=Pt("Pow",t4),WE={kernelName:"Pow",backendName:"cpu",kernelFunc:e4};function r4(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.data.get(x.dataId).values),c=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,[m,f,h]=ug(l,c,u,s.shape,s.dtype,p,i.shape,a),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),d=e.makeTensorInfo(h,s.dtype,f);return g.concat([d])}var UE={kernelName:Mf,backendName:"cpu",kernelFunc:r4};function o4(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=pg(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),m=e.makeTensorInfo([u.length],o.dtype,u);return[p,m]}var HE={kernelName:Bf,backendName:"cpu",kernelFunc:o4};function n4(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,m=a.map(d=>e.data.get(d.dataId).values),f=a.map(d=>d.shape),[h,g]=mg(c,n.shape,u,s.shape,s.dtype,p,i.shape,m,f,l);return e.makeTensorInfo(h,s.dtype,g)}var KE={kernelName:Vf,backendName:"cpu",kernelFunc:n4};function s4(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:i}=e,a=fg(o,n,i,s);return t.makeTensorInfo([a.length],s,a)}var qE={kernelName:El,backendName:"cpu",kernelFunc:s4};var i4=It(Mn,r=>1/r),jE={kernelName:Mn,backendName:"cpu",kernelFunc:i4};function a4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;tt(n,"resizeBilinear");let l=y.computeStrides(n.shape),[c,u]=a,[p,m,f,h]=n.shape,g=e.data.get(n.dataId).values,d=new Float32Array(y.sizeFromShape([p,c,u,h])),x=[s&&c>1?m-1:m,s&&u>1?f-1:f],b=[s&&c>1?c-1:c,s&&u>1?u-1:u],C=0,w=x[0]/b[0],S=x[1]/b[1];for(let E=0;E<p;E++)for(let A=0;A<c;A++){let $;i?$=w*(A+.5)-.5:$=w*A;let _=Math.max(0,Math.floor($)),L=$-_,B=Math.min(m-1,Math.ceil($)),W=E*l[0]+_*l[1],H=E*l[0]+B*l[1];for(let K=0;K<u;K++){let U;i?U=S*(K+.5)-.5:U=S*K;let X=Math.max(0,Math.floor(U)),et=U-X,Y=Math.min(f-1,Math.ceil(U)),rt=W+X*l[2],nt=H+X*l[2],P=W+Y*l[2],V=H+Y*l[2];for(let G=0;G<h;G++){let q=g[rt+G],Z=g[nt+G],st=g[P+G],at=g[V+G],mt=q+(st-q)*et,ht=Z+(at-Z)*et,vt=mt+(ht-mt)*L;d[C++]=vt}}}return e.makeTensorInfo([p,c,u,h],"float32",d)}var XE={kernelName:ni,backendName:"cpu",kernelFunc:a4};function l4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;tt([s,n],"resizeBilinearGrad");let a=y.computeStrides(n.shape),[l,c,u,p]=n.shape,[,m,f]=s.shape,h=new Float32Array(l*c*u*p),g=[i&&m>1?c-1:c,i&&f>1?u-1:u],d=[i&&m>1?m-1:m,i&&f>1?f-1:f],x=g[0]/d[0],b=g[1]/d[1],C=e.data.get(s.dataId).values,w=0;for(let S=0;S<l;S++){let E=S*a[0];for(let A=0;A<m;A++){let $=A*x,_=Math.floor($),L=Math.min(Math.ceil($),c-1),B=E+_*a[1],W=E+L*a[1],H=$-_,K=1-H;for(let U=0;U<f;U++){let X=U*b,et=Math.floor(X),Y=Math.min(Math.ceil(X),u-1),rt=X-et,nt=1-rt,P=B+et*a[2],V=B+Y*a[2],G=W+et*a[2],q=W+Y*a[2],Z=K*nt,st=K*rt,at=H*nt,mt=H*rt;for(let ht=0;ht<p;ht++){let vt=C[w++];h[P+ht]+=vt*Z,h[V+ht]+=vt*st,h[G+ht]+=vt*at,h[q+ht]+=vt*mt}}}}return e.makeTensorInfo([l,u,c,p],"float32",h)}var YE={kernelName:Dl,backendName:"cpu",kernelFunc:l4};function c4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;tt(n,"resizeNearestNeighbor");let l=y.computeStrides(n.shape),[c,u]=a,[p,m,f,h]=n.shape,g=e.data.get(n.dataId).values,d=new Float32Array(p*c*u*h),x=[s&&c>1?m-1:m,s&&u>1?f-1:f],b=[s&&c>1?c-1:c,s&&u>1?u-1:u],C=x[0]/b[0],w=x[1]/b[1],S=0;for(let E=0;E<p;E++){let A=E*l[0];for(let $=0;$<c;$++){let _=i?C*($+.5):C*$,L=Math.min(m-1,s?Math.round(_):Math.floor(_));i&&(L=Math.max(0,L));let B=A+L*l[1];for(let W=0;W<u;W++){let H=i?w*(W+.5):w*W,K=Math.min(f-1,s?Math.round(H):Math.floor(H));i&&(K=Math.max(0,K));let U=B+K*l[2];for(let X=0;X<h;X++){let et=g[U+X];d[S++]=et}}}}return e.makeTensorInfo([p,c,u,h],n.dtype,d)}var ZE={kernelName:oi,backendName:"cpu",kernelFunc:c4};function u4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;tt([s,n],"resizeNearestNeighborGrad");let a=y.computeStrides(n.shape),l=y.computeStrides(s.shape),[c,u,p,m]=n.shape,[,f,h]=s.shape,g=new Float32Array(c*u*p*m),d=e.data.get(s.dataId).values,x=[i&&f>1?u-1:u,i&&h>1?p-1:p],b=[i&&f>1?f-1:f,i&&h>1?h-1:h],C=x[0]/b[0],w=x[1]/b[1],S=1/C,E=1/w,A=Math.ceil(S)*2+2,$=Math.ceil(E)*2+2;for(let _=0;_<c;_++){let L=_*a[0];for(let B=0;B<u;B++){let W=L+B*a[1],H=Math.floor(B*S),K=Math.floor(H-A/2);for(let U=0;U<p;U++){let X=W+U*a[2],et=Math.floor(U*E),Y=Math.floor(et-$/2);for(let rt=0;rt<m;rt++){let nt=0;for(let P=0;P<A;P++){let V=P+K;if(V<0||V>=f)continue;let G=L+V*l[1],q=V*C,Z=Math.min(u-1,i?Math.round(q):Math.floor(q));if(B===Z)for(let st=0;st<$;st++){let at=st+Y;if(at<0||at>=h)continue;let mt=G+at*l[2],ht=at*w,vt=Math.min(p-1,i?Math.round(ht):Math.floor(ht));U===vt&&(nt+=d[mt+rt])}}g[X+rt]=nt}}}}return e.makeTensorInfo(n.shape,n.dtype,g)}var JE={kernelName:$l,backendName:"cpu",kernelFunc:u4};function p4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;tt(n,"reverse");let i=n.shape.length,a=y.parseAxisParam(s,n.shape);if(i===0)return rr({inputs:{x:n},backend:e});let l=new Wt(n.shape,n.dtype),c=e.bufferSync(n);for(let u=0;u<l.size;u++){let p=l.indexToLoc(u),m=p.slice();a.forEach(f=>m[f]=n.shape[f]-1-m[f]),l.set(c.get(...m),...p)}return e.makeTensorInfo(l.shape,l.dtype,l.values)}var QE={kernelName:si,backendName:"cpu",kernelFunc:p4};var tA={kernelName:Pl,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=y.getTypedArrayFromDType(o.dtype,y.sizeFromShape(o.shape)),[c,u,p,m]=o.shape,[f,h]=I.getImageCenter(i,u,p),g=255,d=Math.sin(n),x=Math.cos(n),b=a.data.get(o.dataId).values;for(let w=0;w<c;w++){let S=w*p*u*m;for(let E=0;E<u;E++){let A=E*(p*m);for(let $=0;$<p;$++){let _=$*m;for(let L=0;L<m;L++){let B=[c,E,$,L],W=B[2],H=B[1],K=(W-f)*x-(H-h)*d,U=(W-f)*d+(H-h)*x;K=Math.round(K+f),U=Math.round(U+h);let X=s;if(typeof s!="number"&&(L===3?X=g:X=s[L]),K>=0&&K<p&&U>=0&&U<u){let Y=U*(p*m),rt=K*m,nt=S+Y+rt+L;X=b[nt]}let et=S+A+_+L;l[et]=X}}}}return{dataId:a.write(l,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var m4=It(Gn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),eA={kernelName:Gn,backendName:"cpu",kernelFunc:m4};function f4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(s,n,i),m=!0,f=e.bufferSync(n),h=e.bufferSync(s),g=zo(f,h,i,p,c,l,a,u,0,m);return e.makeTensorInfo(i,g.dtype,g.values)}var rA={kernelName:Gf,backendName:"cpu",kernelFunc:f4};function h4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function d4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function oA(r,t,e,o,n,s){let i=y.getArrayFromDType("int32",e*n);for(let a=0;a<e;++a){let l=r.slice(a*o,(a+1)*o),c=a*n;for(let u=0;u<n;++u)i[c+u]=s==="left"?h4(l,t[u+c]):d4(l,t[u+c])}return i}function g4(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=oA(a,l,n.shape[0],n.shape[1],s.shape[1],i);return e.makeTensorInfo(s.shape,"int32",c)}var nA={kernelName:Uf,backendName:"cpu",kernelFunc:g4};function x4(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;tt([o,n,s],"select");let i=o.shape.length,a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=Ne(n.dtype,s.dtype),p=y.makeZerosTypedArray(y.sizeFromShape(n.shape),u),m=0,f=i===0||i>1||n.shape.length===1?1:y.sizeFromShape(n.shape.slice(1));for(let h=0;h<a.length;h++)for(let g=0;g<f;g++)a[h]===1?p[m++]=l[h]:p[m++]=c[h];return e.makeTensorInfo(n.shape,u,p)}var sA={kernelName:ii,backendName:"cpu",kernelFunc:x4};var y4=I.SELU_SCALEALPHA,b4=I.SELU_SCALE,w4=It(Un,r=>r>=0?b4*r:y4*(Math.exp(r)-1)),iA={kernelName:Un,backendName:"cpu",kernelFunc:w4};var C4=It(Kn,r=>r<0?-1:r>0?1:0),aA={kernelName:Kn,backendName:"cpu",kernelFunc:C4};var S4=It("Sin",r=>Math.sin(r)),lA={kernelName:"Sin",backendName:"cpu",kernelFunc:S4};var I4=It(Hn,r=>Math.sinh(r)),cA={kernelName:Hn,backendName:"cpu",kernelFunc:I4};var v4=11920928955078125e-23,uA=Math.log(v4)+2,N4=It(jn,r=>{let t=r>-uA,e=r<uA,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),pA={kernelName:jn,backendName:"cpu",kernelFunc:N4};function T4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;tt([n],"spaceToBatchND");let a=y.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let E=1+s.length;E<n.shape.length;++E)l.push([0,0]);let c=Tg.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),u=I.getReshaped(c.shape,s,a,!1),p=I.getPermuted(u.length,s.length,!1),m=I.getReshapedPermuted(c.shape,s,a,!1),g=Ft({inputs:{x:c},backend:e,attrs:{shape:u}}),b=pe({inputs:{x:g},backend:e,attrs:{perm:p}}),S=Ft({inputs:{x:b},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(b),S}var mA={kernelName:li,backendName:"cpu",kernelFunc:T4};function k4(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(i.dataId).values[0],[p,m,f,h,g]=hg(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([h.length],"bool",new Uint8Array(h.map(d=>Number(d)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var fA={kernelName:Hf,backendName:"cpu",kernelFunc:k4};function E4(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.data.get(n.dataId).values),a=e.data.get(o.dataId).values,l=Array.from(e.data.get(s.dataId).values),[c,u,p]=dg(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var hA={kernelName:Kf,backendName:"cpu",kernelFunc:E4};function A4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=iu(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var dA={kernelName:qf,backendName:"cpu",kernelFunc:A4};function $4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=iu(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var gA={kernelName:jf,backendName:"cpu",kernelFunc:$4};function D4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:m}=I.calculateShapes(s,n,a),f=!1,h=e.bufferSync(n),g;switch(s.dtype){case"bool":{let d=e.bufferSync(s),x=!!e.data.get(i.dataId).values[0];g=zo(h,d,a,m,u,c,l,p,x,f);break}case"float32":{let d=e.bufferSync(s),x=e.data.get(i.dataId).values[0];g=zo(h,d,a,m,u,c,l,p,x,f);break}case"int32":{let d=e.bufferSync(s),x=e.data.get(i.dataId).values[0];g=zo(h,d,a,m,u,c,l,p,x,f);break}case"string":{let d=e.bufferSync(s),x=y.decodeString(e.data.get(i.dataId).values[0]);g=zo(h,d,a,m,u,c,l,p,x,f);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(a,g.dtype,g.values)}var xA={kernelName:Xf,backendName:"cpu",kernelFunc:D4};function R4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=y.parseAxisParam(i,n.shape)[0],l=I.prepareSplitSize(n,s,a),c=new Array(n.shape.length).fill(0),u=n.shape.slice();return l.map(p=>{let m=[...u];m[a]=p;let f=Co({inputs:{x:n},backend:e,attrs:{begin:c,size:m}});return c[a]+=p,f})}var yA={kernelName:ci,backendName:"cpu",kernelFunc:R4};var bA={kernelName:Rl,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;tt(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let a=0;a<n.length;++a){let l=n[a];s[a]=l*l}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var F4=It(Jn,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),wA={kernelName:Jn,backendName:"cpu",kernelFunc:F4};function _4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o;tt(n,"stridedSlice");let{finalShapeSparse:f,finalShape:h,isIdentity:g,sliceDim0:d,isSimpleSlice:x,begin:b,end:C,strides:w}=Pe.sliceInfo(n.shape,s,i,a,l,c,u,p,m),S;if(g)S=Ft({inputs:{x:n},backend:e,attrs:{shape:h}});else if(d||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=Pe.computeOutShape(b,C,w),A=Co({inputs:{x:n},backend:e,attrs:{begin:b,size:E}});S=Ft({inputs:{x:A},backend:e,attrs:{shape:h}}),e.disposeIntermediateTensorInfo(A)}else{let E=e.bufferSync(n),A=gg(f,E,w,b);S=e.makeTensorInfo(h,A.dtype,A.values)}return S}var CA={kernelName:Fl,backendName:"cpu",kernelFunc:_4};function O4(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,m=e.data.get(u.dataId).values,f=e.data.get(p.dataId).values,[h,g]=xg(m,f,n,s,i,a,l,c);return[e.makeTensorInfo([h.length],"string",h),e.makeTensorInfo(p.shape,"int32",g)]}var SA={kernelName:Yf,backendName:"cpu",kernelFunc:O4};function L4(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values[0],[c,u,p]=yg(a,l,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",c),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var IA={kernelName:Zf,backendName:"cpu",kernelFunc:L4};function P4(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.data.get(s.dataId).values,a=bg(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var vA={kernelName:Jf,backendName:"cpu",kernelFunc:P4};var z4=It("Tan",r=>Math.tan(r)),NA={kernelName:"Tan",backendName:"cpu",kernelFunc:z4};var M4=It(Zn,r=>Math.tanh(r)),TA={kernelName:Zn,backendName:"cpu",kernelFunc:M4};function B4(r){let{inputs:t,backend:e}=r,{tensor:o,indices:n,updates:s}=t,{sliceRank:i,numUpdates:a,sliceSize:l,strides:c,outputSize:u}=I.calculateShapes(s,n,o.shape),p=!1,m=e.bufferSync(n),f=e.bufferSync(s),h=e.bufferSync(o),g=zo(m,f,o.shape,u,l,a,i,c,h,p);return e.makeTensorInfo(o.shape,g.dtype,g.values)}var kA={kernelName:Wf,backendName:"cpu",kernelFunc:B4};function V4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;tt(n,"tile");let i=wg(e.bufferSync(n),s);return e.makeTensorInfo(i.shape,i.dtype,i.values)}var EA={kernelName:Ho,backendName:"cpu",kernelFunc:V4};function G4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o;tt(n,"topk");let a=e.data.get(n.dataId).values,[l,c]=Cg(a,n.shape,n.dtype,s,i);return[e.makeTensorInfo(l.shape,l.dtype,l.values),e.makeTensorInfo(c.shape,c.dtype,c.values)]}var AA={kernelName:_l,backendName:"cpu",kernelFunc:G4};function W4(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=e,[u,p,m,f]=n.shape,[h,g]=c??[p,m],d=[u,h,g,f],x=y.computeStrides(n.shape),b=x[0],C=x[1],w=x[2],S=y.computeStrides(d),E=S[0],A=S[1],$=S[2],_=y.getTypedArrayFromDType(n.dtype,y.sizeFromShape(d));_.fill(l);let L=o.data.get(n.dataId).values,B=o.data.get(s.dataId).values;for(let H=0;H<u;++H){let K=s.shape[0]===1?B:B.subarray(H*8,H*8+8);for(let U=0;U<h;++U)for(let X=0;X<g;++X)for(let et=0;et<f;++et){let Y,rt=K[6]*X+K[7]*U+1;if(rt===0)continue;let nt=(K[0]*X+K[1]*U+K[2])/rt,P=(K[3]*X+K[4]*U+K[5])/rt,V=$A(nt,m,a),G=$A(P,p,a);switch(i){case"nearest":Y=j4(L,p,m,b,C,w,H,G,V,et,l);break;case"bilinear":Y=X4(L,p,m,b,C,w,H,G,V,et,l);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}let q=H*E+U*A+X*$+et;_[q]=Y}return o.makeTensorInfo(d,n.dtype,_)}return{dataId:o.write(_,d,n.dtype),shape:n.shape,dtype:n.dtype}}var DA={kernelName:Ol,backendName:"cpu",kernelFunc:W4};function $A(r,t,e){switch(e){case"reflect":return U4(r,t);case"wrap":return H4(r,t);case"nearest":return q4(r,t);default:return K4(r,t)}}function U4(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return y.clamp(0,e,t-1)}function H4(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return y.clamp(0,e,t-1)}function K4(r,t){return r}function q4(r,t){return y.clamp(0,r,t-1)}function hf(r,t,e,o,n,s,i,a,l,c,u){let p=i*o+a*n+l*s+c;return 0<=a&&a<t&&0<=l&&l<e?r[p]:u}function j4(r,t,e,o,n,s,i,a,l,c,u){let p=Math.round(a),m=Math.round(l);return hf(r,t,e,o,n,s,i,p,m,c,u)}function X4(r,t,e,o,n,s,i,a,l,c,u){let p=Math.floor(a),m=Math.floor(l),f=p+1,h=m+1,g=(h-l)*hf(r,t,e,o,n,s,i,p,m,c,u)+(l-m)*hf(r,t,e,o,n,s,i,p,h,c,u),d=(h-l)*hf(r,t,e,o,n,s,i,f,m,c,u)+(l-m)*hf(r,t,e,o,n,s,i,f,h,c,u);return(f-a)*g+(a-p)*d}function Y4(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;tt(s,"unique");let i=o.data.get(s.dataId).values,{outputValues:a,outputShape:l,indices:c}=Sg(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var RA={kernelName:Ll,backendName:"cpu",kernelFunc:Y4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n.shape.length,a=n.shape[s],l=new Array(i-1),c=0;for(let f=0;f<i;f++)f!==s&&(l[c++]=n.shape[f]);let u=new Array(i).fill(0),p=n.shape.slice();p[s]=1;let m=new Array(a);for(let f=0;f<m.length;f++){u[s]=f;let h=Co({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});m[f]=Ft({inputs:{x:h},backend:e,attrs:{shape:l}}),e.disposeIntermediateTensorInfo(h)}return m}var FA={kernelName:pi,backendName:"cpu",kernelFunc:Z4};function J4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o;tt(n,"unsortedSegmentSum");let a=n.shape.length,l=s.shape.length,c=[],u=[],p=a-l,m=s;for(let h=0;h<p;++h){let g=lu({inputs:{input:m},backend:e,attrs:{dim:h+1}});m=g,u.push(g)}for(let h=0;h<i;++h){let g=y.createScalarValue(h,"int32"),d=e.makeTensorInfo([],"int32",g),x=Yw({inputs:{a:d,b:m},backend:e}),b=bo({inputs:{x},backend:e,attrs:{dtype:"float32"}}),C=Pa({inputs:{a:b,b:n},backend:e}),w=xs({inputs:{x:C},backend:e,attrs:{axis:0,keepDims:!1}});c.push(w),u.push(d),u.push(x),u.push(b),u.push(C),u.push(w)}let f=R0({inputs:c,backend:e,attrs:{axis:0}});return u.forEach(h=>e.disposeIntermediateTensorInfo(h)),f}var _A={kernelName:mi,backendName:"cpu",kernelFunc:J4};var Q4=[s1,fk,i1,a1,yk,l1,c1,u1,p1,m1,f1,h1,d1,g1,x1,b1,w1,C1,S1,n1,I1,v1,N1,bk,T1,xk,wk,k1,hk,E1,$1,D1,R1,F1,_1,O1,L1,P1,z1,M1,B1,V1,G1,W1,U1,H1,K1,q1,j1,X1,Y1,Z1,Q1,Jk,tE,Ck,eE,Sk,rE,Ik,oE,nE,sE,vk,Nk,iE,aE,lE,cE,Tk,kk,dk,uE,A1,pE,mE,fE,Qk,Ek,Ak,hE,$k,dE,gE,xE,yE,bE,wE,CE,Dk,SE,IE,vE,NE,kE,EE,AE,Rk,$E,DE,_E,Fk,_k,OE,LE,PE,Ok,zE,VE,GE,Tg,WE,t1,Pk,UE,HE,KE,qE,gk,pf,jE,e1,r1,o1,XE,YE,ZE,JE,QE,tA,eA,Gk,rA,nA,sA,iA,Uk,aA,lA,cA,Hk,RE,pA,mA,fA,hA,dA,gA,xA,yA,qk,bA,jk,Xk,wA,CA,SA,IA,vA,Yk,J1,NA,TA,kA,EA,AA,DA,Lk,RA,FA,_A,ME];for(let r of Q4)th(r);var Ma={},kg={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function OA(r,t){Ma[r]=t}function Mr(r,t){if(!(r in Ma)||t!=null){let o=eH(r,t);if(o!==null)Ma[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=Ma[r];return e==null||e.isContextLost()?(delete Ma[r],Mr(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),Ma[r])}function tH(r){if(!z().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function eH(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??tH(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete Ma[r]},!1),z().getBool("SOFTWARE_WEBGL_ENABLED")&&(kg.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",kg)||e.getContext("experimental-webgl",kg):e.getContext("webgl2",kg)}var Ri;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Ri||(Ri={}));var or;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(or||(or={}));var Xe;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Xe||(Xe={}));function Ba(r,t){return[t,r]}function LA(r,t){return r*t}function df(r){let t=y.sizeFromShape(r),e=Math.ceil(t/4);return y.sizeToSquarishShape(e)}function un(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function PA(r,t){let[e,o]=un(r,t);return e*o*4}function gf(r,t){let e=r,o,n,s,i,a,l,c,u,p,m;return z().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,i=e.RGBA32F,a=e.RED,c=4,u=1,p=e.HALF_FLOAT,m=e.FLOAT,l=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,i=e.RGBA,a=r.RGBA,c=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,m=r.FLOAT,l=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:l,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:m}}function pt(r,t){let e=t();return z().getBool("DEBUG")&&rH(r),e}function rH(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+sH(r,t))}var oH=596e-10,nH=65504;function zA(r){return!!(z().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||oH<Math.abs(r)&&Math.abs(r)<nH)}function sH(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function xf(r,t){return ys(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function MA(r,t){let e=ys(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(pt(r,()=>r.shaderSource(e,t)),pt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function BA(r,t){let e=ys(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(pt(r,()=>r.shaderSource(e,t)),pt(r,()=>r.compileShader(e)),z().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw P0(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var iH=/ERROR: [0-9]+:([0-9]+):/g;function P0(r,t){let e=iH.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,i=n.map((p,m)=>y.rightPad((m+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let l=i.slice(0,o-1),c=i.slice(o-1,o),u=i.slice(o);console.log(l.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${y.rightPad(c[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function VA(r){return ys(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function GA(r,t){if(pt(r,()=>r.linkProgram(t)),!z().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function Ag(r,t){if(pt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function WA(r,t){let e=ys(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return pt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),pt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function UA(r,t){let e=ys(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return pt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),pt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function HA(r){return ys(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function KA(r,t){let e=z().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function qA(r){return ys(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function z0(r,t,e,o,n,s,i){let a=r.getAttribLocation(t,e);return a===-1?!1:(pt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),pt(r,()=>r.vertexAttribPointer(a,n,r.FLOAT,!1,s,i)),pt(r,()=>r.enableVertexAttribArray(a)),!0)}function aH(r,t,e){cH(r,e),pt(r,()=>r.activeTexture(r.TEXTURE0+e)),pt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function jA(r,t,e){return ys(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function XA(r,t,e){return r.getUniformLocation(t,e)}function YA(r,t,e,o){pt(r,()=>aH(r,t,o)),pt(r,()=>r.uniform1i(e,o))}function $g(r,t,e){pt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),pt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function M0(r,t){pt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),pt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function yf(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+lH(r,t))}function lH(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function ys(r,t,e){let o=pt(r,()=>t());if(o==null)throw new Error(e);return o}function cH(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Fi(r,t=2){return y.sizeFromShape(r.slice(0,r.length-t))}function _i(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function bf(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Fi(r),..._i(r)]),t}function ZA(r,t=!1){let e=z().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=z().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&z().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((a,l)=>l>=r.length-2?y.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=y.squeezeShape(r).newShape);let n=y.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||i)if(t){let a=Fi(r),l=2,c=2;r.length&&([l,c]=_i(r)),n=a*(l/2)*(c/2),s=y.sizeToSquarishShape(n).map(u=>u*2)}else s=y.sizeToSquarishShape(n);return s}function Eg(r){return r%2===0}function Va(r,t){if(r=r.slice(-2),t=t.slice(-2),y.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],o=t[t.length-1];if(e===o||Eg(e)&&Eg(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&Eg(r[0])&&Eg(t[0])}var _0,O0;function JA(r){if(_0==null){let t=Mr(r);_0=t.getParameter(t.MAX_TEXTURE_SIZE)}return _0}function QA(r){if(O0==null){let t=Mr(r);O0=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,O0)}function t2(r){if(r===0)return 0;let t,e=Mr(r);return Qr(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Qr(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Qr(r,t){return r.getExtension(t)!=null}function B0(r){try{if(Mr(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function e2(r){if(r===0)return!1;let t=Mr(r);if(r===1){if(!Qr(t,"OES_texture_float"))return!1}else if(!Qr(t,"EXT_color_buffer_float"))return!1;return L0(t)}function r2(r){if(r===0)return!1;let t=Mr(r);if(r===1){if(!Qr(t,"OES_texture_float")||!Qr(t,"WEBGL_color_buffer_float"))return!1}else{if(Qr(t,"EXT_color_buffer_float"))return L0(t);let o="EXT_color_buffer_half_float";if(Qr(t,o)){let n=t.getExtension(o);return uH(t,n)}return!1}return L0(t)}function L0(r){let t=gf(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),i}function uH(r,t){let e=gf(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(i),a}function o2(r){return r!==2?!1:Mr(r).fenceSync!=null}function pn(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&y.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var yt=z();yt.registerFlag("HAS_WEBGL",()=>yt.getNumber("WEBGL_VERSION")>0);yt.registerFlag("WEBGL_VERSION",()=>B0(2)?2:B0(1)?1:0);yt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);yt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>yt.get("WEBGL_VERSION")===2);yt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);yt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);yt.registerFlag("WEBGL_PACK",()=>yt.getBool("HAS_WEBGL"));yt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_CLIP",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_REDUCE",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_LAZILY_UNPACK",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_CONV_IM2COL",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>yt.getBool("WEBGL_PACK"));yt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>JA(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>QA(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=yt.getNumber("WEBGL_VERSION");return r===0?0:t2(r)});yt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>yt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!xi.isMobile());yt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>e2(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>yt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:yt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));yt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>r2(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>o2(yt.getNumber("WEBGL_VERSION")));yt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>yt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);yt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});yt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>xi.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});yt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);yt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);yt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);yt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);yt.registerFlag("WEBGL_EXP_CONV",()=>!1);yt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>yt.getBool("IS_TEST"));yt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);yt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);yt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);yt.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function me(){let r,t,e,o,n,s,i,a,l,c;return z().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=z().getBool("WEBGL2_ISNAN_CUSTOM")?`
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
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:l,defineRound:c}}function Mo(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / ${n}`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${i}; ${a};`}).join("")}function Ga(r,t,e="index"){let o=y.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function pH(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function n2(r,t,e="index"){let o=r.map((s,i)=>i),n=pH(o,t);return n.map((s,i)=>{let a=`int ${r[i]} = ${e} / ${n[i]}`,l=i===n.length-1?`int ${r[i+1]} = ${e} - ${r[i]} * ${n[i]}`:`index -= ${r[i]} * ${n[i]}`;return`${a}; ${l};`}).join("")}function cu(r){let t=y.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function uu(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Rg=`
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
`;var{getBroadcastDims:s2}=I;function i2(r,t,e){let o=[];if(r.forEach(f=>{let h=y.sizeFromShape(f.shapeInfo.logicalShape);if(f.shapeInfo.isUniform?o.push(`uniform float ${f.name}${h>1?`[${h}]`:""};`):(o.push(`uniform sampler2D ${f.name};`),o.push(`uniform int offset${f.name};`)),e.enableShapeUniforms){let{uniformShape:g}=Fg(e.packedInputs,f.shapeInfo.logicalShape,f.shapeInfo.texShape);switch(g.length){case 1:o.push(`uniform int ${f.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${f.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${f.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${f.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${f.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(f=>{o.push(`uniform ${f.type} ${f.name}${f.arrayIndex?`[${f.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(f=>mH(f,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),i=t.texShape,a=me(),l=dH(a),c,u,p=yH(a);return t.isPacked?(c=fH(t.logicalShape,i,e.enableShapeUniforms),u=xH(a)):(c=hH(t.logicalShape,i,e.enableShapeUniforms),u=gH(a)),e.packedInputs&&(p+=SH),[p,l,u,n,c,s,e.userCode].join(`
`)}function mu(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return _H(r,t);case 1:return LH(r,t);case 2:return zH(r,t);case 3:return BH(r,t);case 4:return GH(r,t);case 5:return WH(r);case 6:return UH(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function a2(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return FH(r);case 1:return OH(r,t);case 2:return PH(r,t);case 3:return MH(r,t);default:return VH(r,t)}}function mH(r,t,e=!1,o){let n="";e?n+=a2(r,o):n+=mu(r,o);let s=r.shapeInfo.logicalShape,i=t.logicalShape;return s.length<=i.length&&(e?n+=HH(r,t):n+=KH(r,t)),n}function fH(r,t,e){switch(r.length){case 0:return l2();case 1:return IH(r,t,e);case 2:return DH(r,t,e);case 3:return NH(r,t,e);default:return kH(r,t,e)}}function hH(r,t,e){switch(r.length){case 0:return l2();case 1:return vH(r,t,e);case 2:return RH(r,t,e);case 3:return TH(r,t,e);case 4:return EH(r,t,e);case 5:return AH(r,t);case 6:return $H(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function dH(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function gH(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function xH(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function yH(r){return`${r.version}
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

    ${bH}
    ${wH}
    ${CH}
  `}var bH=`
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
`,wH=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,CH=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,SH=`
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
`;function l2(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function IH(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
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
  `}function vH(r,t,e){return t[0]===1?e?`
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
  `}function NH(r,t,e){if(e)return`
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
  `}function TH(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${Ga(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=Mo(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function kH(r,t,e){if(e)return`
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
  `}function EH(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${Ga(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=Mo(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function AH(r,t){let e=Mo(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function $H(r,t){let e=Mo(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function DH(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(y.arraysEqual(r,t))return e?`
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
  `}function RH(r,t,e){return y.arraysEqual(r,t)?e?`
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
  `}function Wa(r){return`offset${r}`}function FH(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=me();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function _H(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=Wa(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${i});
      return sampleTexture(${e}, uv);
    }
  `;let[a,l]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${a}, ${l}, ${i});
      return sampleTexture(${e}, uv);
    }
  `}function OH(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=me();if(t)return`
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
  `}function LH(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${fu(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=Wa(e);return i===1?t?`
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
  `}function PH(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=s[0],a=s[1],l=me();if(s!=null&&y.arraysEqual(e,s))return t?`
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
  `}function zH(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&y.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let m=s[0],f=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${f}.0, ${m}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:i,keptDims:a}=y.squeezeShape(e),l=i;if(l.length<e.length){let m=hu(r,l),f=["row","col"];return`
      ${mu(m,t)}
      float ${n}(int row, int col) {
        return ${n}(${du(f,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${fu(r)}
      }
    `;let c=s[0],u=s[1],p=Wa(o);return u===1?t?`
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
`}function MH(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let m=e.slice(1),f=[1,2],h=hu(r,m),g=["b","row","col"];return`
        ${a2(h,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${du(g,f)});
        }
      `}let a=me();if(t)return`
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
  `}function BH(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],i=e[2],{newShape:a,keptDims:l}=y.squeezeShape(e),c=a;if(c.length<e.length){let g=hu(r,c),d=["row","col","depth"];return`
        ${mu(g,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${du(d,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${fu(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],m=u[1],f=r.shapeInfo.flatOffset;if(m===s&&f==null)return t?`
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
                     vec2(${m}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(m===i&&f==null)return t?`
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
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${m}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let h=Wa(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${h};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${h};
        vec2 uv = uvFromFlat(${p}, ${m}, index);
        return sampleTexture(${o}, uv);
      }
  `}function VH(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=me();if(t)return`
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
  `;let s=r.shapeInfo.logicalShape,i=s.length,a=r.shapeInfo.texShape,l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=l[0],u=l[1],p=Math.ceil(s[i-1]/2),m=p*Math.ceil(s[i-2]/2),f="int b, int row, int col",h=`b * ${m} + (row / 2) * ${p} + (col / 2)`;for(let g=2;g<i-1;g++)f=`int b${g}, `+f,m*=s[i-g-1],h=`b${g} * ${m} + `+h;return`
    vec4 ${o}(${f}) {
      int index = ${h};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${e}, uv);
    }
  `}function GH(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],i=e[2]*s,a=e[1]*i,{newShape:l,keptDims:c}=y.squeezeShape(e);if(l.length<e.length){let b=hu(r,l),C=["row","col","depth","depth2"];return`
      ${mu(b,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${du(C,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${fu(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1],h=`int stride2 = ${o}Shape[3];`,g=`int stride1 = ${o}Shape[2] * stride2;`,d=`int stride0 = ${o}Shape[1] * stride1;`;if(f===a&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${h}
        ${g}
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
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(f===s&&u==null)return t?`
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
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=Wa(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${h}
      ${g}
      ${d}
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
      vec2 uv = uvFromFlat(${m}, ${f}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function WH(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,i=t[2]*s,a=t[1]*i,{newShape:l,keptDims:c}=y.squeezeShape(t);if(l.length<t.length){let g=hu(r,l),d=["row","col","depth","depth2","depth3"];return`
      ${mu(g)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${du(d,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${fu(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,m=p[0],f=p[1];if(f===a&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(f===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${f}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=Wa(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${h};
      vec2 uv = uvFromFlat(${m}, ${f}, index);
      return sampleTexture(${e}, uv);
    }
  `}function UH(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=y.squeezeShape(t);if(n.length<t.length){let d=hu(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${mu(d)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${du(x,s)});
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
        ${fu(r)}
      }
    `;let p=r.shapeInfo.flatOffset,m=r.shapeInfo.texShape,f=m[0],h=m[1];if(h===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${l}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${h}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(h===i&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${h}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let g=Wa(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${l} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${g};
      vec2 uv = uvFromFlat(${f}, ${h}, index);
      return sampleTexture(${e}, uv);
    }
  `}function fu(r){let t=r.name,e=y.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function HH(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=t.logicalShape.length,a=s2(r.shapeInfo.logicalShape,t.logicalShape),l=Tt(i),c=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(b=>`coords.${p[b+c]} = 0;`).join(`
`);let m="";i<2&&s>0?m="coords":m=r.shapeInfo.logicalShape.map((b,C)=>`coords.${p[C+c]}`).join(", ");let f="return outputValue;",g=y.sizeFromShape(r.shapeInfo.logicalShape)===1,x=y.sizeFromShape(t.logicalShape)===1;if(s===1&&!g&&!x)f=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(g&&!x)i===1?f=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:f=`
        return vec4(outputValue.x);
      `;else if(a.length){let b=s-2,C=s-1;a.indexOf(b)>-1&&a.indexOf(C)>-1?f="return vec4(outputValue.x);":a.indexOf(b)>-1?f="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(C)>-1&&(f="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${l} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${m});
      ${f}
    }
  `}function KH(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,i=r.shapeInfo.texShape,a=r.shapeInfo.logicalShape.length,l=t.logicalShape.length;if(!r.shapeInfo.isUniform&&a===l&&r.shapeInfo.flatOffset==null&&y.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let c=Tt(l),u=s2(r.shapeInfo.logicalShape,t.logicalShape),p=l-a,m,f=["x","y","z","w","u","v"];a===0?m="":l<2&&u.length>=1?m="coords = 0;":m=u.map(g=>`coords.${f[g+p]} = 0;`).join(`
`);let h="";return l<2&&a>0?h="coords":h=r.shapeInfo.logicalShape.map((g,d)=>`coords.${f[d+p]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${m}
      return get${o}(${h});
    }
  `}function Tt(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function Fg(r,t,e){let{newShape:o,keptDims:n}=y.squeezeShape(t),s=t.length,i=r&&s===3&&t[0]===1,a=i?t.slice(1):o,l=!r&&s>1&&!y.arraysEqual(t,e)&&o.length<s||i;return{useSqueezeShape:l,uniformShape:l?a:t,keptDims:n}}function hu(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function du(r,t){return t.map(e=>r[e]).join(", ")}function u2(r,t,e,o){let n=e.map((u,p)=>{let m={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(m.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:m}}),s=n.map(u=>u.shapeInfo),i={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},a=i2(n,i,t),l=BA(r.gl,a),c=r.createProgram(l);return z().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(c),Object.assign({program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i},V0(r,t,c)))}function V0(r,t,e){let o=[],n=[],s,i,a,l=null,c=null;c=r.getUniformLocation(e,"NAN",!1),z().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(e,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let m={name:p,uniform:r.getUniformLocation(e,p,u),offset:r.getUniformLocation(e,`offset${p}`,u)};t.enableShapeUniforms&&(m.shape=r.getUniformLocation(e,`${p}Shape`,u),m.texShape=r.getUniformLocation(e,`${p}TexShape`,u)),o.push(m)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",u),a=r.getUniformLocation(e,"outShapeStrides",u),i=r.getUniformLocation(e,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(r.getUniformLocation(e,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:l,nanLoc:c,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function c2(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],i=s.shape;if(!y.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(e.isUniform&&s.isUniform)return;let a=e.texShape,l=s.isUniform?null:s.texData.texShape;if(!y.arraysEqual(a,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${l} must match`)})}function p2(r,t,e,o,n){t.program.enableShapeUniforms||(c2(t.inShapeInfos,e),c2([t.outShapeInfo],[o]));let s=o.texData.texture,i=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),z().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let l=0;l<e.length;++l){let c=e[l],{uniform:u,offset:p,shape:m,texShape:f}=t.variablesLocations[l];if(m){let{uniformShape:h}=Fg(t.program.packedInputs,c.shape,c.texData.texShape);switch(h.length){case 1:r.gl.uniform1iv(m,new Int32Array(h));break;case 2:r.gl.uniform2iv(m,new Int32Array(h));break;case 3:r.gl.uniform3iv(m,new Int32Array(h));break;case 4:r.gl.uniform4iv(m,new Int32Array(h));break;default:break}}if(f&&r.gl.uniform2i(f,c.texData.texShape[0],c.texData.texShape[1]),u!=null){if(c.isUniform){if(y.sizeFromShape(c.shape)<2)r.gl.uniform1f(u,c.uniformValues[0]);else{let h=c.uniformValues;h instanceof Float32Array||(h=new Float32Array(h)),r.gl.uniform1fv(u,h)}continue}c.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,u,l)}}let a=t.outShapeLocation;if(a)switch(o.shape.length){case 1:r.gl.uniform1iv(a,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(a,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(a,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(a,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let l=y.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let l=0;l<t.program.customUniforms.length;++l){let c=t.program.customUniforms[l],u=t.customUniformLocations[l],p=n[l];if(c.type==="float")r.gl.uniform1fv(u,p);else if(c.type==="vec2")r.gl.uniform2fv(u,p);else if(c.type==="vec3")r.gl.uniform3fv(u,p);else if(c.type==="vec4")r.gl.uniform4fv(u,p);else if(c.type==="int")r.gl.uniform1iv(u,p);else if(c.type==="ivec2")r.gl.uniform2iv(u,p);else if(c.type==="ivec3")r.gl.uniform3iv(u,p);else if(c.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}r.executeProgram()}function m2(r,t,e){let o="";t.concat(e).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:p}=Fg(r.packedInputs,i.shape,l),m="",f="",h="";if(u.length===1&&r.packedInputs){let S=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];m=`${S[0]>1}_${S[1]>1}`}else if(u.length===2&&!r.packedInputs)f=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let S=y.computeStrides(u);h=`${S[0]===l[1]}_${S[S.length-1]===l[1]}`}let g=i.shape.length,d=u.length===2&&y.arraysEqual(i.shape,l),x=y.sizeFromShape(i.shape)===1,b=I.getBroadcastDims(i.shape,e.shape),C=!r.packedInputs&&g===e.shape.length&&y.arraysEqual(l,e.texData.texShape),w=r.packedInputs||u.length>2?"":`${l[0]>1}_${l[1]>1}`;o+=`${g}_${C}_${c?p:""}_${u.length}_${x}_${b}_${d}_${m}_${f}_${h}_${w}_${a}`}else{let l=i.isUniform?"uniform":i.texData.texShape;o+=`${i.shape}_${l}_${a}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${z().getNumber("WEBGL_VERSION")}`,s}function Ut(r){return z().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var _g=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Ri.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=me();this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Ga(["r","c","d"],t):Mo(["r","c","d"],t)}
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
    `}};var Og=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Ri.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=me();this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?Ga(["r","c","d"],t):Mo(["r","c","d"],t)}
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
    `}};var Lg=class{constructor(t){this.variableNames=["A"],this.outTexUsage=or.DOWNLOAD;let e=me();this.outputShape=t,this.userCode=`
      ${Rg}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var Pg=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=or.DOWNLOAD;let e=me();this.outputShape=t,this.userCode=`
      ${Rg}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var XH={R:0,G:1,B:2,A:3},wf=class{constructor(t,e=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=me();this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<o.length;a++){let l=o[a];i+=`
          if(offset == ${a}) {
            result = values[${XH[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?uu():cu(t)}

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
    `}};var zg=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=me();this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let l=i*2+a;n+=`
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
        ${this.enableShapeUniforms?uu():cu(t)}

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
    `}};function f2(r){let t=me(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return MA(r,e)}function h2(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return WA(r,t)}function d2(r){let t=new Uint16Array([0,1,2,2,1,3]);return UA(r,t)}function Cf(r,t,e,o,n,s){KA(t,e);let i=HA(r),a=r.TEXTURE_2D;return pt(r,()=>r.bindTexture(a,i)),pt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),pt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),pt(r,()=>r.texParameteri(a,r.TEXTURE_MIN_FILTER,r.NEAREST)),pt(r,()=>r.texParameteri(a,r.TEXTURE_MAG_FILTER,r.NEAREST)),z().getNumber("WEBGL_VERSION")===1?pt(r,()=>r.texImage2D(a,0,o,t,e,0,n,s,null)):pt(r,()=>r.texStorage2D(a,1,o,t,e)),pt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[e,t]}}function G0(r){return r.internalFormatFloat}function g2(r,t,e,o){let[n,s]=Ba(t,e);return Cf(r,n,s,G0(o),o.textureFormatFloat,r.FLOAT)}function W0(r){return r.internalFormatHalfFloat}function x2(r,t,e,o){let[n,s]=Ba(t,e);return Cf(r,n,s,W0(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function U0(r){return r.downloadTextureFormat}function y2(r,t,e,o){let[n,s]=Ba(t,e);return Cf(r,n,s,U0(o),r.RGBA,r.UNSIGNED_BYTE)}function H0(r){return r.internalFormatPackedFloat}function b2(r,t,e,o){let[n,s]=un(t,e);return Cf(r,n,s,H0(o),r.RGBA,r.FLOAT)}function K0(r){return r.internalFormatPackedHalfFloat}function w2(r,t,e,o){let[n,s]=un(t,e);return Cf(r,n,s,K0(o),r.RGBA,o.textureTypeHalfFloat)}function C2(r,t,e){return pt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),z0(r,t,"clipSpacePos",e,3,20,0)&&z0(r,t,"uv",e,2,20,12)}function S2(r,t,e,o,n,s){pt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let i,a,l;n instanceof Uint8Array?(i=new Uint8Array(e*o*4),a=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(e*o*4),a=r.FLOAT,l=s.internalFormatPackedFloat),i.set(n),z().getNumber("WEBGL_VERSION")===2?pt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,a,i)):pt(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,e,o,0,r.RGBA,a,i)),pt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function I2(r,t,e){pt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?z().getNumber("WEBGL_VERSION")===2?pt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):pt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):z().getNumber("WEBGL_VERSION")===2?pt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):pt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),pt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function v2(r,t,e,o){let n=r.createBuffer();pt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let a=4*4*t*e;return pt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,a,r.STREAM_READ)),pt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),pt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function N2(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function T2(r,t,e,o){let[n,s]=Ba(t,e),i=4,a=new Uint8Array(LA(t*e,i));return pt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function k2(r,t,e,o,n,s,i,a){let l=r,c=new Float32Array(PA(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,t),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,c),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),c}function E2(r,t,e){let o=new Float32Array(t*e*4);return pt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var gu=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=z().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,OA(e,t)):this.gl=Mr(e),t=this.gl,z().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>pt(s,()=>s.createVertexArray()),this.bindVertexArray=i=>pt(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>pt(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>pt(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>pt(t,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>pt(t,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>pt(t,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>pt(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),z().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=xf(this.gl,s),Qr(this.gl,i))this.textureHalfFloatExtension=xf(this.gl,i);else if(z().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Qr(this.gl,n))this.colorBufferHalfFloatExtension=xf(this.gl,n);else if(z().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Qr(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Qr(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=h2(this.gl),this.indexBuffer=d2(this.gl),this.framebuffer=qA(this.gl),this.textureConfig=gf(this.gl,this.textureHalfFloatExtension)}get debug(){return z().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;pt(t,()=>t.finish()),pt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),pt(t,()=>t.deleteFramebuffer(this.framebuffer)),pt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),pt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),pt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),g2(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),x2(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),y2(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),I2(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),S2(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),w2(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),b2(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(M0(this.gl,this.framebuffer),this.outputTexture=null),pt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>T2(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,i){return k2(this.gl,t,e,o,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return N2(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=v2(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(z().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},e=s}else z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>E2(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=f2(e));let o=VA(e);pt(e,()=>e.attachShader(o,this.vertexShader)),pt(e,()=>e.attachShader(o,t)),GA(e,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&Ag(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;pt(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),C2(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(pt(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&Ag(this.gl,this.program),pt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?jA(this.gl,t,e):XA(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),pt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),YA(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=un(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Ag(this.gl,this.program),yf(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}pt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),pt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=xf(this.gl,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await y.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=ZH(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in z().platform&&(o=z().platform.setTimeoutCustom.bind(z().platform)),y.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),$g(this.gl,t,this.framebuffer),this.debug&&yf(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?($g(this.gl,this.outputTexture,this.framebuffer),this.debug&&yf(this.gl)):M0(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;$g(n,t,this.framebuffer),this.debug&&yf(n),this.outputTexture=t,pt(n,()=>n.viewport(0,0,e,o)),pt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),pt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function ZH(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var{addImpl:A2,bincountImpl:Mg,bincountReduceImpl:$2,bitwiseAndImpl:D2,castImpl:R2,ceilImpl:F2,concatImpl:_2,equalImpl:O2,expImpl:L2,expm1Impl:P2,floorImpl:z2,gatherNdImpl:M2,gatherV2Impl:B2,greaterImpl:V2,greaterEqualImpl:G2,lessImpl:W2,lessEqualImpl:U2,linSpaceImpl:H2,logImpl:K2,maxImpl:q2,maximumImpl:j2,minimumImpl:X2,multiplyImpl:Y2,negImpl:Z2,notEqualImpl:J2,prodImpl:Q2,raggedGatherImpl:t$,raggedRangeImpl:e$,raggedTensorToTensorImpl:r$,rangeImpl:o$,rsqrtImpl:n$,scatterImpl:s$,sigmoidImpl:i$,simpleAbsImpl:Bg,sliceImpl:a$,sparseFillEmptyRowsImpl:l$,sparseReshapeImpl:c$,sparseSegmentReductionImpl:Vg,sqrtImpl:u$,staticRegexReplaceImpl:p$,stridedSliceImpl:m$,stringNGramsImpl:f$,stringSplitImpl:h$,stringToHashBucketFastImpl:d$,subImpl:g$,tileImpl:x$,topKImpl:y$,transposeImpl:Ua,uniqueImpl:b$}=w0;function q0(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function be(r,t){return t===1?[r]:q0(r,t)}function w$(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Gg=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Ut(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=be("rc",this.rank),o=Tt(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),i=this.getOutput(e);this.userCode=`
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
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var xu=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${JH(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?uu():cu(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function JH(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?n2(["r","c","d"],"inputShape"):Mo(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Wg=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,o){let n=S$(e,o),s=I$(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=C$(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let a;return n===Xe.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Xe.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Xe.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Xe.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Xe.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=S$(o,n),i=I$(e,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=C$(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),l=z().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(t),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let c=this.usedTextures[i],u=c&&c.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c[u]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function QH(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function C$(r,t,e,o,n){let s=tK(t,o),i;if(n){let[l,c]=un(r[0],r[1]);i=l*c}else{let[l,c]=Ba(r[0],r[1]);i=l*c}let a=QH(e,s);return i*a}function tK(r,t){switch(r){case Xe.PACKED_2X2_FLOAT32:return H0(t);case Xe.PACKED_2X2_FLOAT16:return K0(t);case Xe.UNPACKED_FLOAT32:return G0(t);case Xe.UNPACKED_FLOAT16:return W0(t);case Xe.PACKED_4X1_UNSIGNED_BYTE:return U0(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function eK(r){return z().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?Xe.PACKED_2X2_FLOAT32:Xe.UNPACKED_FLOAT32:r?Xe.PACKED_2X2_FLOAT16:Xe.UNPACKED_FLOAT16}function S$(r,t){if(r===or.UPLOAD)return Xe.PACKED_2X2_FLOAT32;if(r===or.RENDER||r==null)return eK(t);if(r===or.DOWNLOAD||r===or.PIXELS)return Xe.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function I$(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Ye=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},$e="if (isnan(x)) return x;",v$="return x;",j0="return abs(x);";var N$="return (x >= 0.0) ? x : (exp(x) - 1.0);",T$=$e+`
  return (x < 0.0) ? 0.0 : x;
`,k$=$e+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,mn="return x;",E$="return 1.0 / (1.0 + exp(-1.0 * x));";var $$="return x;",D$=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,R$=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,F$=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,_$="return 1.0 / (1.0 + exp(-1.0 * x));",Tr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Ug=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length);let e=t.length,o=be("rc",e),n=Tt(e),s=w$(e,o),i=o.slice(-2),a=e<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var oK=er.whereImpl,nK=1e-7,sK=1e-4,Hg={};function iK(r){return r in Hg||(Hg[r]={}),Hg[r]}var aK=z().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),lK=600;function cK(){return z().global.screen==null?1024:z().global.screen.height*z().global.screen.width*window.devicePixelRatio*lK/1024/1024}var Sf=class r extends dn{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!z().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof gu)e=t;else{let o=Mr(z().getNumber("WEBGL_VERSION"),t);e=new gu(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Mr(z().getNumber("WEBGL_VERSION"));e=new gu(o),this.binaryCache=iK(z().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Wg(this.gpgpu),this.numMBBeforeWarning=cK(),this.texData=new Mi(this,no())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,o,n,s,i){let a=this.makeTensorInfo(e,o),l=this.texData.get(a.dataId);l.isPacked=!1,l.texture={texture:t,texShape:[n,s]},l.texShape=[n,s];let c=bf(e),u=new wf(c,!1,i),p=this.runWebGLProgram(u,[a],o,[[n,s]]);return p.shape=e,l.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(t,e,o){if((z().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||z().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:or.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(z().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:or.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:l}=e;if(i!=null){let m;l?m=new Tr(a,mn):m=new Ye(a,mn);let f=this.runWebGLProgram(m,[{dataId:t,shape:a,dtype:n}],n),h=this.readSync(f.dataId);return this.disposeIntermediateTensorInfo(f),h}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=y.now());let p;if(n==="complex64"){let m=this.readSync(s.real.dataId),f=this.readSync(s.imag.dataId);p=I.mergeRealAndImagArrays(m,f)}else p=this.getValuesFromTexture(t);return c&&(this.downloadWaitMs+=y.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let h=this.pendingRead.get(t);return new Promise(g=>h.push(g))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:l}=e;if(s!=null){let h;l?h=new Tr(n,mn):h=new Ye(n,mn);let g=this.runWebGLProgram(h,[{dataId:t,shape:n,dtype:i}],i),d=this.read(g.dataId);return this.disposeIntermediateTensorInfo(g),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(z().getBool("DEBUG")&&!z().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&z().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(i!=="complex64"&&z().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let h=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(h.texture.texture,...df(n))}this.pendingRead.set(t,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let h=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),g=h[0],d=h[1];p=I.mergeRealAndImagArrays(g,d)}else if(c==null)p=this.getValuesFromTexture(t);else{let h=y.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(c,h)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let h=this.gpgpu.gl;pt(h,()=>h.deleteBuffer(c))}let m=this.convertAndCacheOnCPU(t,p),f=this.pendingRead.get(t);return this.pendingRead.delete(t),f.forEach(h=>h(m)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&no().removeDataId(t,this),this.pendingDeletes--),m}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:i,dtype:a,isPacked:l,texture:c}=o;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let f;l?f=new Tr(s,mn):f=new Ye(s,mn);let h=this.runWebGLProgram(f,[{dataId:t,shape:s,dtype:a}],a),g=this.readToGPU(h,e);return this.disposeIntermediateTensorInfo(h),g}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=no().makeTensorFromTensorInfo(u),m=this.texData.get(u.dataId);return Object.assign({tensorRef:p},m.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>y.decodeString(n));return dt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return dt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!zA(o))throw z().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=y.sizeFromShape(e);if(z().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let m=this.decode(t),f=this.texData.get(m.dataId),h=this.gpgpu.downloadMatrixFromPackedTexture(f.texture.texture,...df(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(m),h}let i=z().getBool("WEBGL_PACK")&&n===!0,a=i?bf(e):e,l=i?new Pg(a):new Lg(a),c=this.runWebGLProgram(l,[{shape:a,dtype:o,dataId:t}],"float32"),u=this.texData.get(c.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),p}timerAvailable(){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=y.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=y.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);a.kernelMs=y.sum(l),a.getExtraProfileInfo=()=>l.map((c,u)=>({name:i[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:y.now(),endMs:null}}endTimer(t){return z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=y.now(),t)}async getQueryTime(t){if(z().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(t),l=a&&a.origDataId||t,c=this.dataRefCount.get(l);c>1?this.dataRefCount.set(l,c-1):(this.dataRefCount.delete(l),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,i)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=aK){return z().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&y.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){I.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return oK(t.shape,e)}packedUnaryOp(t,e,o){let n=new Tr(t.shape,e),s=this.compileAndRun(n,[t],o);return no().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Bg(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(z().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,j0,t.dtype);let e=new Ye(t.shape,j0),o=this.compileAndRun(e,[t]);return no().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&y.isString(o[0])){let s=o.map(i=>y.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return no().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new Ug(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Gg(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Fi(t.shape),..._i(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Fi(e),..._i(e)],i=new xu(s,o),a=!0,l=[o],c=this.runWebGLProgram(i,[n],t.dtype,l,a);return{dataId:c.dataId,shape:e,dtype:c.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:i}=o;if(e!=null){let m=y.sizeFromShape(s),f=e[0]*e[1]*4;y.assert(m<=f,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=bf(s),l;n?l=new Og(a):l=new _g(a);let c=!0,u=[e??df(a)],p=this.runWebGLProgram(l,[{shape:a,dtype:i,dataId:t}],i,u,c,e);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,i){let a=this.makeTensorInfo(t.outputShape,o),l=this.texData.get(a.dataId);if(t.packedOutput&&(l.isPacked=!0),t.outPackingScheme===Ri.DENSE){let x=i??df(t.outputShape);l.texShape=x.map(b=>b*2)}if(t.outTexUsage!=null&&(l.usage=t.outTexUsage),y.sizeFromShape(a.shape)===0)return l.values=y.getTypedArrayFromDType(a.dtype,0),a;let c=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let b=this.texData.get(x.dataId);if(b.texture==null){if(!t.packedInputs&&y.sizeFromShape(x.shape)<=z().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:b.values};t.packedInputs&&(b.isPacked=!0,b.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!b.isPacked!=!!t.packedInputs)x=b.isPacked?this.unpackTensor(x):this.packTensor(x),c.push(x),b=this.texData.get(x.dataId);else if(b.isPacked&&!Va(b.shape,x.shape)){let C=x,w=x.shape;x.shape=b.shape,x=this.packedReshape(x,w),c.push(x),b=this.texData.get(x.dataId),C.shape=w}return{shape:x.shape,texData:b,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:l,isUniform:!1},m=m2(t,u,p),f=this.getAndSaveBinary(m,()=>u2(this.gpgpu,t,u,p)),h=this.activeTimers!=null,g;h&&(g=this.startTimer()),z().get("ENGINE_COMPILE_ONLY")||p2(this.gpgpu,f,u,p,n),c.forEach(x=>this.disposeIntermediateTensorInfo(x)),h&&(g=this.endTimer(g),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(g)}));let d=z().getNumber("WEBGL_FLUSH_THRESHOLD");if(d>0){let x=y.now();x-this.lastGlFlushTime>d&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!z().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),x}return a}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(z().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=M(()=>{if(!z().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=z().getBool("DEBUG");z().set("DEBUG",!1);let e=this.abs(bt(1e-8)).dataSync()[0];if(z().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?nK:sK}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:i,usage:a,isPacked:l}=e;if(i!=null)return;let c=this.activeTimers!=null,u;c&&(u=y.now());let p=e.texShape;if(p==null&&(p=ZA(o,l),e.texShape=p),s!=null){let m=bf(o),f,h=p[1],g=p[0],d=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!d)&&([h,g]=un(p[0],p[1])),l?f=new zg(m,d):f=new wf(m,d);let x=d?[g,h]:p,b=this.makeTensorInfo(x,n),C=this.texData.get(b.dataId);d?C.usage=or.PIXELS:C.usage=or.UPLOAD,C.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(b.dataId),h,g,s);let w=[[g,h]],E=this.runWebGLProgram(f,[b],n,w,!0),A=this.texData.get(E.dataId);e.texShape=A.texShape,e.isPacked=A.isPacked,e.usage=A.usage,z().get("ENGINE_COMPILE_ONLY")?this.disposeData(E.dataId):(e.texture=A.texture,e.values=null,this.texData.delete(E.dataId)),this.disposeIntermediateTensorInfo(b),c&&(this.uploadWaitMs+=y.now()-u)}else{let m=this.acquireTexture(p,a,n,l);e.texture=m}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return e!=null&&(o.values=uK(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*y.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await vp(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(P0(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:l}=V0(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=i,t.outShapeStridesLocation=a,t.outTexShapeLocation=l}}createTensorFromGPUData(t,e,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=t,l=no().backend;if(!l.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let c=l.writeTexture(n,e,o,s,i,a);return no().makeTensorFromDataId(c,e,o,l)}};Sf.nextDataId=0;function uK(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}xi.isBrowser()&&ph("webgl",()=>new Sf,2);var yu=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var kr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Ut(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Vr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Br=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=I.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Ut(s);let i="";if(n)if(s===0||y.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${Tt(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=be("coords",s);this.enableShapeUniforms?i+=`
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
    `}};function we(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var O$={kernelName:Uo,backendName:"webgl",kernelFunc:we};function Er(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),i=e.texData.get(s.dataId),a=we({inputs:{x:o},backend:e}),l=we({inputs:{x:n},backend:e});return i.complexTensorInfos={real:a,imag:l},s}var L$={kernelName:il,backendName:"webgl",kernelFunc:Er};var X0="return (a < 0.) ? b * a : a;",Y0=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function pK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,i=e.makeTensorInfo([],"float32",y.createScalarValue(s,"float32")),a=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Br(Y0,n.shape,i.shape):new kr(X0,n.shape,i.shape),l=e.runWebGLProgram(a,[n,i],"float32");return e.disposeIntermediateTensorInfo(i),l}var P$={kernelName:Hs,backendName:"webgl",kernelFunc:pK};var Z0="return (a < 0.) ? b * a : a;",J0=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function mK(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Br(J0,o.shape,n.shape):new kr(Z0,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var z$={kernelName:ti,backendName:"webgl",kernelFunc:mK};var So="if (isnan(x)) return x;";function ft({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,l=o||i.dtype;if(a.shouldExecuteOnCPU([i])&&e!=null){let p=a.texData.get(i.dataId),m=e(p.values,l);return a.makeTensorInfo(i.shape,l,m)}let c=z().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return c?u=new Tr(i.shape,t):u=new Ye(i.shape,r),a.runWebGLProgram(u,[i],l)}}function Vt({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:l,b:c}=i,u=a;if(o&&l.dtype==="complex64"){let h=u.texData.get(l.dataId),g=u.texData.get(c.dataId),[d,x]=[[h.complexTensorInfos.real,g.complexTensorInfos.real],[h.complexTensorInfos.imag,g.complexTensorInfos.imag]].map(C=>{let[w,S]=C,E={dataId:w.dataId,dtype:w.dtype,shape:l.shape},A={dataId:S.dataId,dtype:S.dtype,shape:c.shape},$=new kr(r,l.shape,c.shape);return u.runWebGLProgram($,[E,A],Ne(w.dtype,S.dtype))}),b=Er({inputs:{real:d,imag:x},backend:u});return u.disposeIntermediateTensorInfo(d),u.disposeIntermediateTensorInfo(x),b}let p=s||Ne(l.dtype,c.dtype);if((l.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([l,c]))&&n!=null){let h=u.texData.get(l.dataId).values,g=u.texData.get(c.dataId).values,d=l.dtype==="string"?I.fromUint8ToStringArray(h):h,x=l.dtype==="string"?I.fromUint8ToStringArray(g):g,[b,C]=n(l.shape,c.shape,d,x,p),w=u.makeTensorInfo(C,p),S=u.texData.get(w.dataId);return S.values=b,w}let m=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,f;return m?f=new Br(t,l.shape,c.shape,e):f=new kr(r,l.shape,c.shape),u.runWebGLProgram(f,[l,c],p)}}function bs(r,t=!1){if(r==="linear")return t?$$:v$;if(r==="relu")return t?R$:T$;if(r==="elu")return t?D$:N$;if(r==="relu6")return t?F$:k$;if(r==="prelu")return t?J0:Z0;if(r==="leakyrelu")return t?Y0:X0;if(r==="sigmoid")return t?_$:E$;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var bu=class{constructor(t,e,o,n=!1,s=!1,i=!1,a=null,l=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Ut(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),m=n?"i * 2, rc.y":"rc.y, i * 2",f=s?"rc.z, i * 2":"i * 2, rc.z",h=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],g=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],d="",x="";a&&(l?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:c?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:d=`vec4 activation(vec4 x) {
          ${a}
        }`,x="result = activation(result);");let b=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let C="rc.x",w="rc.x";t[0]<e[0]?C=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(w=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${d}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${C};
        int batchB = ${w};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${m});
          vec4 b = getMatrixB(batchB, ${f});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${h[0]} * ${g[0]});
          result += (${h[1]} * ${g[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${b}

        ${x}

        setOutput(result);
      }
    `}};var Q0={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},If=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=I.assertAndGetBroadcastShape(e,o),this.userCode=`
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
    `}};var M$="return a * b;";function vf(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=I.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),c=new If(Q0.REAL,o.shape,n.shape),u=new If(Q0.IMAG,o.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:o.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:n.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:n.shape}],m=e.runWebGLProgram(c,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),h=Er({inputs:{real:m,imag:f},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),h}if(e.shouldExecuteOnCPU([o,n])){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),[c,u]=Y2(o.shape,n.shape,a.values,l.values,s),p=e.makeTensorInfo(u,s),m=e.texData.get(p.dataId);return m.values=c,p}let i;return z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Br(M$,o.shape,n.shape):i=new kr(M$,o.shape,n.shape),e.runWebGLProgram(i,[o,n],s)}var B$={kernelName:zn,backendName:"webgl",kernelFunc:vf};function V$(r,t,e){let o=[Fi(r.shape),..._i(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Fi(t),..._i(t)],i=new xu(s,o),a=!0,l=[o],c=e.runWebGLProgram(i,[n],r.dtype,l,a);return{dataId:c.dataId,shape:t,dtype:c.dtype}}function ot(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=e,a=y.sizeFromShape(n.shape),l=y.inferFromImplicitShape(s,a),c=y.sizeFromShape(l);y.assert(a===c,()=>`The new shape (${l}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!Va(n.shape,l)&&!(u.texture!==null&&Va(u.shape,l))?V$(n,l,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:l,dtype:n.dtype})}var G$={kernelName:ri,backendName:"webgl",kernelFunc:ot};var Nf=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a=Math.floor(o/4)*4,l=o%4,c="sumValue += dot(values, ones);";if(e!=null){let p=1/e;c=`sumValue += dot(values * ${y.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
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
    `}};var Kg=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a="0.0",l="";e==="prod"?a="1.0":e==="min"?(a="1.0 / 1e-20",l="min"):e==="max"&&(a="-1.0 / 1e-20",l="max");let c=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?c="sumValue":e==="prod"?c="prodValue":e==="all"?c="allValue":e==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,p=o%4,m=`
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
    `,f="vec4";e==="all"?(a="1.0",m=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,f="bvec4"):e==="any"&&(a="0.0",m=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,f="bvec4");let h="";s%o>0&&(h=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${h}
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
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${m}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===2}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${m}
        } else if (${p===3}) {
          ${f} values = ${f}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${m}
        }
        setOutput(${c});
      }
    `}};function hK(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=I.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Gr(r,t,e,o){let n=hK(r.shape),s=r;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:l,outSize:c}=n[i],u,p;e==="mean"?u=i===0?new Nf({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},a):new Nf({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c}):u=new Kg({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},e),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var qg=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[e[i]];this.outputShape=o,this.rank=o.length;let n=Tt(this.rank),s=dK(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function dK(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var jg=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=Tt(this.rank),s=q0("rc",this.rank),i=new Array(this.rank);for(let u=0;u<e.length;u++)i[e[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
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
    `}};function Oi(r,t,e){let o=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new jg(r.shape,t):new qg(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function W$(r,t,e,o){let n=t,s=r.shape.length,i=y.parseAxisParam(n,r.shape),a=i,l=I.getAxesPermutation(a,s),c=l!=null,u=r;c&&(u=Oi(r,l,o),a=I.getInnerMostAxes(a.length,s)),I.assertAxesAreInnerMostDims("sum",a,s);let[p,m]=I.computeOutAndReduceShapes(u.shape,a),f=p;e&&(f=I.expandShapeToKeepDim(p,i));let h=y.sizeFromShape(m),d=y.sizeFromShape(r.shape)/h,x=ot({inputs:{x:u},attrs:{shape:[d,h]},backend:o}),b=ia(r.dtype),C=Gr(x,b,"sum",o),w=ot({inputs:{x:C},attrs:{shape:f},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(C),c&&o.disposeIntermediateTensorInfo(u),w}function Ha(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;return W$(n,s,i,e)}var U$={kernelName:"Sum",backendName:"webgl",kernelFunc:Ha};function se(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,i=e,a=n.shape.length,l=new Array(a);for(let u=0;u<l.length;u++)l[u]=n.shape[s[u]];let c;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,m=Ua(p,n.shape,n.dtype,s,l);c=i.makeTensorInfo(l,n.dtype);let f=i.texData.get(c.dataId);f.values=m}else c=Oi(n,s,i);return c}var H$={kernelName:Ko,backendName:"webgl",kernelFunc:se};var tC=1e3;function Ka({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:l=null}){let c=r.shape.length,u=t.shape.length,p=e?r.shape[c-2]:r.shape[c-1],m=o?t.shape[u-1]:t.shape[u-2],f=e?r.shape[c-1]:r.shape[c-2],h=o?t.shape[u-2]:t.shape[u-1],g=r.shape.slice(0,-2),d=t.shape.slice(0,-2),x=y.sizeFromShape(g),b=y.sizeFromShape(d),w=Or.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([f,h]);y.assert(p===m,()=>`Error in matMul: inner shapes (${p}) and (${m}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let S=e?[x,p,f]:[x,f,p],E=o?[b,h,m]:[b,m,h],A=ot({inputs:{x:r},backend:n,attrs:{shape:S}}),$=ot({inputs:{x:t},backend:n,attrs:{shape:E}}),_=[A,$],L=Math.max(x,b),B=e?A.shape[1]:A.shape[2],W=s!=null,H=i!=null,K=l==="leakyrelu",U=l!=null?bs(l,!0):null,X=W||H||K||U!=null,et;if((f===1||h===1)&&B>tC&&X===!1){let rt=A,nt=$;e&&(rt=se({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),_.push(rt)),o&&(nt=se({inputs:{x:$},backend:n,attrs:{perm:[0,2,1]}}),_.push(nt));let P=h!==1,V=h===1,G=rt;P&&(G=ot({inputs:{x:rt},backend:n,attrs:{shape:[L,B,1]}}),_.push(G));let q=h===1?2:1,Z=nt;V&&(Z=ot({inputs:{x:nt},backend:n,attrs:{shape:[L,1,B]}}),_.push(Z));let st=vf({inputs:{a:G,b:Z},backend:n});et=Ha({inputs:{x:st},backend:n,attrs:{axis:q,keepDims:!0}}),_.push(st)}else{let rt=Ne(r.dtype,t.dtype),nt=new bu(S,E,[L,f,h],e,o,W,U,H,K),P=[A,$];if(s!=null&&P.push(s),H&&P.push(i),K){let V=n.makeTensorInfo([],"float32",y.createScalarValue(a,"float32"));P.push(V),_.push(V)}et=n.runWebGLProgram(nt,P,rt)}let Y=ot({inputs:{x:et},backend:n,attrs:{shape:w}});_.push(et);for(let rt of _)n.disposeIntermediateTensorInfo(rt);return Y}function gK(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o;return Ka({a:n,b:s,transposeA:l,transposeB:c,backend:e,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var K$={kernelName:Ji,backendName:"webgl",kernelFunc:gK};var q$="return abs(x);";function xK(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),i=Bg(s.values);return e.makeTensorInfo(o.shape,o.dtype,i)}let n;return z().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Tr(o.shape,q$):n=new Ye(o.shape,q$),e.runWebGLProgram(n,[o],o.dtype)}var j$={kernelName:"Abs",backendName:"webgl",kernelFunc:xK};var yK=$e+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,bK=ft({opSnippet:yK}),X$={kernelName:xn,backendName:"webgl",kernelFunc:bK};var wK=$e+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,CK=ft({opSnippet:wK}),Y$={kernelName:yn,backendName:"webgl",kernelFunc:CK};var Z$="return a + b;",SK=Vt({opSnippet:Z$,packedOpSnippet:Z$,supportsComplex:!0,cpuKernelImpl:A2}),J$={kernelName:"Add",backendName:"webgl",kernelFunc:SK};var Xg=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Yg=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Zg(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return we({inputs:{x:o[0]},backend:e});if(o.length>z().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(o.length/2),c=Zg({inputs:o.slice(0,l),backend:e}),u=Zg({inputs:o.slice(l),backend:e});return Zg({inputs:[c,u],backend:e})}let n=o.map(l=>l.dtype).reduce((l,c)=>Ne(l,c)),s=o.map(l=>l.shape),a=z().getBool("WEBGL_PACK")?new Yg(o[0].shape,s):new Xg(o[0].shape,s);return e.runWebGLProgram(a,o,n)}var Q$={kernelName:rl,backendName:"webgl",kernelFunc:Zg};function IK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=y.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=se({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,a)),I.assertAxesAreInnerMostDims("all",c,a);let[m,f]=I.computeOutAndReduceShapes(p.shape,c),h=y.sizeFromShape(f),g=ot({inputs:{x:p},backend:e,attrs:{shape:[-1,h]}}),d=Gr(g,g.dtype,"all",e),x;if(i){let b=I.expandShapeToKeepDim(m,l);x=ot({inputs:{x:d},backend:e,attrs:{shape:b}})}else x=ot({inputs:{x:d},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(d),u!=null&&e.disposeIntermediateTensorInfo(p),x}var tD={kernelName:"All",backendName:"webgl",kernelFunc:IK};function vK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=y.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=se({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,a)),I.assertAxesAreInnerMostDims("any",c,a);let[m,f]=I.computeOutAndReduceShapes(p.shape,c),h=y.sizeFromShape(f),g=ot({inputs:{x:p},backend:e,attrs:{shape:[-1,h]}}),d=Gr(g,g.dtype,"any",e),x;if(i){let b=I.expandShapeToKeepDim(m,l);x=ot({inputs:{x:d},backend:e,attrs:{shape:b}})}else x=ot({inputs:{x:d},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(d),u!=null&&e.disposeIntermediateTensorInfo(p),x}var eD={kernelName:"Any",backendName:"webgl",kernelFunc:vK};var Jg=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=e==="max"?">":"<",l=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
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
    `}};var Qg=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,y.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],i=Math.ceil(s/e);this.outputShape=t.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,l=a.length,c=Tt(l),u=be("coords",l),p,m;if(i===1){m=l+1;let $=Tt(m);p=`
        ${$} sourceLocR = ${$}(${u.join()}, 0);
        ++${u[l-1]};
        ${$} sourceLocG = ${$}(${u.join()}, 0);
        ++${u[l-2]};
        ${$} sourceLocA = ${$}(${u.join()}, 0);
        --${u[l-1]};
        ${$} sourceLocB = ${$}(${u.join()}, 0);
        --${u[l-2]};`}else m=l,p=`
        ${c} sourceLocR = coords;
        ++${u[l-1]};
        ${c} sourceLocG = coords;
        ++${u[l-2]};
        ${c} sourceLocA = coords;
        --${u[l-1]};
        ${c} sourceLocB = coords;
        --${u[l-2]};`;let f=["x","y","z","w","u","v"].slice(0,m),h="."+f[m-1],g=f.map($=>"int "+$),d=be("sourceLocR",m-1).concat("inIdx.r"),x=be("sourceLocG",m-1).concat("inIdx.g"),b=be("sourceLocB",m-1).concat("inIdx.b"),C=be("sourceLocA",m-1).concat("inIdx.a"),w=o==="max"?"greaterThan":"lessThan",S=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${d.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${b.join()}),
                             getBestIndicesAChannel(${C.join()})));`,E=`vec4(
            getAChannel(${d.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${b.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${C.join()}) : 0.)`,A=n?"":`
      float getBestIndicesAChannel(${g.join()}) {
        return getChannel(getBestIndicesA(${f.join()}),
                                          vec2(${f.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${g.join()}) {
        return getChannel(getA(${f.join()}),
                               vec2(${f.slice(-2).join()}));
      }
      ${A}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[l-1]} < ${a[l-1]-1};
        bool hasNextRow = ${u[l-2]} < ${a[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${h}, sourceLocG${h},
          sourceLocB${h}, sourceLocA${h}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${E};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${S}
          vec4 candidate = ${E};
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
    `}};function rD(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let i=I.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},l=new Jg(a,e,o==null),c=[t];o!=null&&c.push(o);let u=r.runWebGLProgram(l,c,"int32");if(u.shape[1]===1)return u;let p=rD(r,t,e,u);return r.disposeIntermediateTensorInfo(u),p}function oD(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],i=I.computeOptimalWindowSize(s),a=new Qg(n,i,e,o==null),l=o==null?[t]:[t,o],c=r.runWebGLProgram(a,l,"int32");if(c.shape.length===t.shape.length){let u=oD(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}return c}function tx(r,t,e,o){let n=[e];if(I.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!z().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],i=r.texData.get(t.dataId),a=i!==null&&i.isPacked,l=t;a&&(l=r.unpackTensor(t),s.push(l));let[c,u]=I.computeOutAndReduceShapes(l.shape,n),p=y.sizeFromShape(u),m=ot({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(m);let f=rD(r,m,o);s.push(f);let h=ot({inputs:{x:f},backend:r,attrs:{shape:c}});return s.forEach(g=>r.disposeIntermediateTensorInfo(g)),h}return oD(r,t,o)}function NK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=y.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=se({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),I.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let u=tx(e,l,i[0],"max");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var nD={kernelName:Es,backendName:"webgl",kernelFunc:NK};function TK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=y.parseAxisParam(s,n.shape),a=I.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=se({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=I.getInnerMostAxes(i.length,l.shape.length)),I.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let u=tx(e,l,i[0],"min");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var sD={kernelName:As,backendName:"webgl",kernelFunc:TK};var kK=$e+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,EK=ft({opSnippet:kK}),iD={kernelName:bn,backendName:"webgl",kernelFunc:EK};var AK=$e+"return log(x + sqrt(x * x + 1.0));",$K=ft({opSnippet:AK}),aD={kernelName:wn,backendName:"webgl",kernelFunc:$K};var DK=$e+`
  return atan(x);
`,RK=ft({opSnippet:DK}),lD={kernelName:Cn,backendName:"webgl",kernelFunc:RK};var FK=yu+`
  return atan(a, b);
`,_K=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Vr+`
  return result;
`,OK=Vt({opSnippet:FK,packedOpSnippet:_K}),cD={kernelName:In,backendName:"webgl",kernelFunc:OK};var LK=$e+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,PK=ft({opSnippet:LK}),uD={kernelName:Sn,backendName:"webgl",kernelFunc:PK};var Bo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,m=t.effectiveFilterWidth,f=t.padInfo.top,h=t.padInfo.left;this.outputShape=t.outShape;let g=e==="avg",d=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,b="0.0";if(g||(b="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${l});
        const ivec2 pads = ivec2(${f}, ${h});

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

            for (int wC = 0; wC < ${m};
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
                minMaxPosition = ${n?s?d:x:`wR * ${m} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let C="max",w=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(w="avgValue / max(count, 1.0)");let S=Math.floor(i/4)*4,E=i%4,A=`
      if (${g}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${C}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${l});
      const ivec2 pads = ivec2(${f}, ${h});
      const float initializationValue = ${b};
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
        vec4 minMaxValue = vec4(${b});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${S}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${A}
          }

          int xC = xCCorner + ${S};
          if (${E===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${E===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${E===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${A}
          }
        }
        setOutput(${w});
      }
    `}},Li=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideDepth,l=t.strideHeight,c=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,m=t.dilationWidth,f=t.effectiveFilterDepth,h=t.effectiveFilterHeight,g=t.effectiveFilterWidth,d=t.padInfo.front,x=t.padInfo.top,b=t.padInfo.left;this.outputShape=t.outShape;let C=e==="avg",w="0.0";if(C||(w="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${l}, ${c});
        const ivec3 pads = ivec3(${d}, ${x}, ${b});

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

          for (int wD = 0; wD < ${f};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${h};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${g};
                  wC += ${m}) {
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
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${h} * ${g} +
                      wR * ${g} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let S="max",E=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(E="avgValue / max(count, 1.0)");let A=Math.floor(i/4)*4,$=i%4,_=`
      if (${C}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${S}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${l}, ${c});
      const ivec3 pads = ivec3(${d}, ${x}, ${b});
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

        for (int wD = 0; wD < ${f};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${h};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${A}; wC += 4) {
              int xC = xCCorner + wC * ${m};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                getValue(batch, xD, xR, xC + 3 * ${m}, ch)
              );

              ${_}
            }

            int xC = xCCorner + ${A};
            if (${$===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${_}
            } else if (${$===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                initializationValue,
                initializationValue
              );

              ${_}
            } else if (${$===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${m}, ch),
                getValue(batch, xD, xR, xC + 2 * ${m}, ch),
                initializationValue
              );

              ${_}
            }
          }
        }
        setOutput(${E});
      }
    `}};function zK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;pn(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;y.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return we({inputs:{x:n},backend:e});let p=new Bo(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var pD={kernelName:$s,backendName:"webgl",kernelFunc:zK};function MK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,i,u,a,l,c),m=new Li(p,"avg",!1);return e.runWebGLProgram(m,[n],"float32")}var mD={kernelName:Ds,backendName:"webgl",kernelFunc:MK};var ex=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=l-1-t.padInfo.top,p=c-1-t.padInfo.left,m=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${m});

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
    `}},rx=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,m=t.effectiveFilterHeight,f=t.effectiveFilterWidth,h=p-1-t.padInfo.front,g=m-1-t.padInfo.top,d=f-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${h}, ${g}, ${d});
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

          for (int wR = 0; wR < ${m};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${f};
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
    `}};function BK(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],m=I.computePool3DInfo(i.shape,a,l,p,c,u),f=new rx(m);return e.runWebGLProgram(f,[n],i.dtype)}var fD={kernelName:nl,backendName:"webgl",kernelFunc:BK};function VK(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;pn([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=I.computePool2DInfo(i.shape,a,l,1,c),p=new ex(u);return e.runWebGLProgram(p,[n],i.dtype)}var hD={kernelName:ol,backendName:"webgl",kernelFunc:VK};function GK(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;return Ka({a:n,b:s,transposeA:i,transposeB:a,backend:e})}var dD={kernelName:Rs,backendName:"webgl",kernelFunc:GK};var ox=class{constructor(t,e,o,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let a="0.0";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="1.0";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var nx=class{constructor(t,e,o,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],I.assertAndGetBroadcastShape(t,e),I.assertAndGetBroadcastShape(t,o);let a="vec4(0.0)";n!=null&&(I.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(I.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var WK=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:i,scale:a}=r;y.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),y.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),y.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=e;l==null&&(l=.001);let c=[o,n,s],u=null;i!=null&&(u=i.shape,c.push(i));let p=null;a!=null&&(p=a.shape,c.push(a));let m=z().getBool("WEBGL_PACK_NORMALIZATION")?new nx(o.shape,n.shape,s.shape,u,p,l):new ox(o.shape,n.shape,s.shape,u,p,l);return t.runWebGLProgram(m,c,c[0].dtype)},gD={kernelName:Ws,backendName:"webgl",kernelFunc:WK};var sx=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=Tt(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=UK(this.rank),n,s=t.map((i,a)=>`sourceLoc.${eC[a]} = start[${a}] + coords.${eC[a]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},eC=["x","y","z","w","u","v"];function UK(r){if(r===1)return"sourceLoc";if(r<=6)return eC.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var ix=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=Tt(this.rank),o=be("coords",this.rank),n=be("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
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
    `}};function HK(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),i=o.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=e,i.dtype=r.dtype;let a=Pe.computeFlatOffset(t,y.computeStrides(r.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||r.dataId};let l=o.dataRefCount.get(i.slice.origDataId)||1;return o.dataRefCount.set(i.slice.origDataId,l+1),s}function Vo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o,[a,l]=Pe.parseSliceParams(n,s,i);if(Pe.assertParamsValid(n,a,l),y.sizeFromShape(l)===0)return e.makeTensorInfo(l,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),m=a$(p.values,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,m)}let{isPacked:c}=e.texData.get(n.dataId),u=Pe.isSliceContinous(n.shape,a,l);if(c||!u){let p=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new ix(l):new sx(l),m=[a];return e.runWebGLProgram(p,[n],n.dtype,m)}return e.uploadToGPU(n.dataId),HK(n,a,l,e)}var xD={kernelName:ai,backendName:"webgl",kernelFunc:Vo};var KK=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;y.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((b,C)=>b*C),l=I.getReshaped(n.shape,s,a),c=I.getPermuted(l.length,s.length),u=I.getReshapedPermuted(n.shape,s,a),p=I.getSliceBeginCoords(i,s.length),m=I.getSliceSize(u,i,s.length),f=[],h=ot({inputs:{x:n},backend:e,attrs:{shape:l}}),g=se({inputs:{x:h},backend:e,attrs:{perm:c}}),d=ot({inputs:{x:g},backend:e,attrs:{shape:u}}),x=Vo({inputs:{x:d},backend:e,attrs:{begin:p,size:m}});return f.push(h),f.push(g),f.push(d),f.forEach(b=>e.disposeIntermediateTensorInfo(b)),x},yD={kernelName:Fs,backendName:"webgl",kernelFunc:KK};function qK(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.readSync(n.dataId),l=e.readSync(s.dataId),c=Mg(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var bD={kernelName:sl,backendName:"webgl",kernelFunc:qK};var jK=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,XK=`
  return float(int(a.r) & int(b.r));
`;function YK(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=z().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=z().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([o,n])||i===1){let l=e.texData.get(o.dataId).values,c=e.texData.get(n.dataId).values,[u,p]=D2(o.shape,n.shape,l,c,o.dtype),m=e.makeTensorInfo(p,o.dtype),f=e.texData.get(m.dataId);return f.values=u,m}let a;return s?a=new Br(jK,o.shape,n.shape,!1):a=new kr(XK,o.shape,n.shape),e.runWebGLProgram(a,[o,n],o.dtype)}var wD={kernelName:Du,backendName:"webgl",kernelFunc:YK};function ZK(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),i=e.readSync(n.dataId),a=I.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var CD={kernelName:Ff,backendName:"webgl",kernelFunc:ZK};var JK="return float(a != b);",rC=Vt({opSnippet:JK,cpuKernelImpl:J2,dtype:"bool"}),SD={kernelName:Zi,backendName:"webgl",kernelFunc:rC};function ws(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return we({inputs:{x:n.complexTensorInfos.real},backend:e})}var ID={kernelName:Al,backendName:"webgl",kernelFunc:ws};var QK="return float(int(x));";function vD(r,t){let e=new Ye(r.shape,QK),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function oC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return we({inputs:{x:n},backend:e});let i=ee(n.shape),a=oC({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),l=Er({inputs:{real:a,imag:i},backend:e});return i.dispose(),e.disposeIntermediateTensorInfo(a),l}if(n.dtype==="complex64"){let i=ws({inputs:{input:n},backend:e}),a=oC({inputs:{x:i},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(i),a}if(!y.hasEncodingLoss(n.dtype,s)){let i=we({inputs:{x:n},backend:e});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let i=e.texData.get(n.dataId).values,[a,l,c]=R2(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}if(s==="int32")return vD(n,e);if(s==="bool"){let i=e.makeTensorInfo([],"bool",y.getTypedArrayFromDType("bool",1)),l=rC({inputs:{a:n,b:i},backend:e});return e.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var ND={kernelName:Wo,backendName:"webgl",kernelFunc:oC};var TD="return ceil(x);",tq=ft({opSnippet:TD,packedOpSnippet:TD,cpuKernelImpl:F2}),kD={kernelName:vn,backendName:"webgl",kernelFunc:tq};var ax=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var lx=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function eq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:i}=o,a;z().getBool("WEBGL_PACK_CLIP")?a=new lx(n.shape):a=new ax(n.shape);let l=[[s],[i]];return e.runWebGLProgram(a,[n],n.dtype,l)}var ED={kernelName:Nn,backendName:"webgl",kernelFunc:eq};var cx=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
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
    `}};function AD(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function rq(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new cx(o.shape),i=[AD(o,n.complexTensorInfos.real),AD(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,i,i[0].dtype)}var $D={kernelName:_s,backendName:"webgl",kernelFunc:rq};var ux=class{constructor(t){this.outputShape=[],this.outputShape=I.computeOutShape(t,1),this.variableNames=t.map((i,a)=>`T${a}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let i=1;i<e.length;i++)e[i]=e[i-1]+t[i][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<e.length;i++){let a=e[i-1];o.push(`else if (yC < ${e[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var mx=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=I.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=Tt(n),i=be("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((g,d)=>`T${d}`);let l=new Array(t.length-1);l[0]=t[0][e];for(let g=1;g<l.length;g++)l[g]=l[g-1]+t[g][e];let c=a[e],u=a.slice(-2),p=a.join(),m=`if (${c} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let g=1;g<l.length;g++){let d=l[g-1];m+=`
        if (${c} < ${l[g]}  && ${c} >= ${l[g-1]}) {
          return getChannel(
            getT${g}(${px(a,c,d)}),
            vec2(${px(u,c,d)}));
        }`}let f=l.length,h=l[l.length-1];m+=`
        return getChannel(
          getT${f}(${px(a,c,h)}),
          vec2(${px(u,c,h)}));`,this.userCode=`
      float getValue(${a.map(g=>"int "+g)}) {
        ${m}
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
    `}};function px(r,t,e){let o=r.indexOf(t);return r.map((s,i)=>i===o?`${s} - ${e}`:s).join()}function qa(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return we({inputs:{x:n.complexTensorInfos.imag},backend:e})}var DD={kernelName:Cl,backendName:"webgl",kernelFunc:qa};function wu(r,t,e){let o=r[0].dtype;if(o==="complex64"){let f=r.map(b=>ws({inputs:{input:b},backend:e})),h=r.map(b=>qa({inputs:{input:b},backend:e})),g=wu(f,t,e),d=wu(h,t,e),x=Er({inputs:{real:g,imag:d},backend:e});return f.forEach(b=>e.disposeIntermediateTensorInfo(b)),h.forEach(b=>e.disposeIntermediateTensorInfo(b)),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(d),x}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let f=r.map(w=>{let E=[-1,y.sizeFromShape(w.shape.slice(t))];return ot({inputs:{x:w},backend:e,attrs:{shape:E}})}),h=f.map(w=>({vals:e.readSync(w.dataId),shape:w.shape})),g=I.computeOutShape(f.map(w=>w.shape),1),d=f[0].shape[0]===1,x=_2(h,g,o,d),b=I.computeOutShape(r.map(w=>w.shape),t),C=e.makeTensorInfo(b,o,x);return f.forEach(w=>e.disposeIntermediateTensorInfo(w)),C}let s=r.filter(f=>y.sizeFromShape(f.shape)>0),i=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let f=i?new Ye(r[0].shape,mn):new Tr(r[0].shape,mn);return e.runWebGLProgram(f,r,o)}let a=z().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let f=[];for(let g=0;g<s.length;g+=a){let d=s.slice(g,g+a);f.push(wu(d,t,e))}let h=wu(f,t,e);for(let g of f)e.disposeIntermediateTensorInfo(g);return h}if(i){let f=new mx(s.map(h=>h.shape),t);return e.runWebGLProgram(f,s,o)}let{tensors2D:l,outShape:c}=oq(s,t,e),u=new ux(l.map(f=>f.shape)),p=e.runWebGLProgram(u,l,o);l.forEach(f=>e.disposeIntermediateTensorInfo(f));let m=ot({inputs:{x:p},attrs:{shape:c},backend:e});return e.disposeIntermediateTensorInfo(p),m}function oq(r,t,e){let o=I.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>ot({inputs:{x:s},attrs:{shape:[-1,y.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function nC(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=y.parseAxisParam(n,t[0].shape)[0],i=t.map(c=>c.shape);I.assertParamsConsistent(i,s);let a=I.computeOutShape(t.map(c=>c.shape),s);if(y.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(c=>y.sizeFromShape(c.shape)>0);return l.length===1?we({inputs:{x:l[0]},backend:e}):wu(l,s,e)}var RD={kernelName:Os,backendName:"webgl",kernelFunc:nC};var Cu=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let i=t.padInfo.top,a=t.padInfo.left,l=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,m=t.filterHeight,f=t.filterWidth,h=Math.floor(t.inChannels/4)*4,g=t.inChannels%4,d=t.dataFormat==="channelsLast",x=d?1:2,b=d?2:3,C=d?3:1,w="",S="";o&&(n?w=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?w=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:w=`
          float activation(float x) {
            ${o}
          }
        `,S="result = activation(result);");let E=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${w}

      const ivec2 strides = ivec2(${l}, ${c});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${C}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${b}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${m}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${f}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${h}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${d}) {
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

            if (${g===1}) {

              if (${d}) {
                dotProd +=
                    getX(batch, xR, xC, ${h}) *
                    getW(wR, wC, ${h}, d2);
              } else {
                dotProd +=
                    getX(batch, ${h}, xR, xC) *
                    getW(wR, wC, ${h}, d2);
              }

            } else if (${g===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${h}, d2),
                getW(wR, wC, ${h} + 1, d2)
              );

              if (${d}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${h}),
                  getX(batch, xR, xC, ${h} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${h}, xR, xC),
                  getX(batch, ${h} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${g===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${h}, d2),
                getW(wR, wC, ${h} + 1, d2),
                getW(wR, wC, ${h} + 2, d2)
              );

              if (${d}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${h}),
                  getX(batch, xR, xC, ${h} + 1),
                  getX(batch, xR, xC, ${h} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${h}, xR, xC),
                  getX(batch, ${h} + 1, xR, xC),
                  getX(batch, ${h} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${E}
        ${S}
        setOutput(result);
      }
    `}},fx=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,m=t.filterHeight,f=t.filterWidth,h=Math.floor(t.inChannels/4)*4,g=t.inChannels%4;this.userCode=`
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

          for (int wR = 0; wR < ${m}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${h}; d1 += 4) {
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

              if (${g===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${h}) *
                  getW(wF, wR, wC, ${h}, d2);
              } else if (${g===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${h}),
                  getX(batch, xF, xR, xC, ${h} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${h}, d2),
                  getW(wF, wR, wC, ${h} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${g===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${h}),
                  getX(batch, xF, xR, xC, ${h} + 1),
                  getX(batch, xF, xR, xC, ${h} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${h}, d2),
                  getW(wF, wR, wC, ${h} + 1, d2),
                  getW(wF, wR, wC, ${h} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var Su=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Ut(this.outputShape.length);let i=t.padInfo.left,a=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,p=u,m=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let d=0;d<u;d++)m+=`
           vec4 xTexelC${d*2};
           int xTexelC${d*2}Ready;
           vec4 xTexelC${d*2+1};
           int xTexelC${d*2+1}Ready;
           vec4 xC${d};`;m+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let d=0;d<u;d++)m+=`
           xTexelC${d*2} = vec4(0.0);
           xTexelC${d*2}Ready = 0;
           xTexelC${d*2+1} = vec4(0.0);
           xTexelC${d*2+1}Ready = 0;
           xC${d} = vec4(0.0);`;m+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let d=0;d<(p+1)/2;d++){let x=d*2;if(m+=`
           xC = xCCorner + ${x*l};
           `,a===1){if(x<u&&(i%2===1?(m+=`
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
               `,l===1&&x>0?m+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:m+=`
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
                   `):m+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let b=i%2===0?y.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(m+=`
                   xCOffset = xC + imod(pads[1], 2) + ${b};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?m+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:m+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):b===1?m+=`
                     xC${x+1} = xTexelC${x};
                     `:m+=`
                     xCOffset = xC + ${b};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(i%2===1?(m+=`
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
               `,x+1<u&&(m+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(m+=`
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
               `,x+1<u&&(m+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(m+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(m+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}m+=`
     }
   `,m+=`
     }
   `,m+=`
     }
   `;let f="",h="";o&&(n?f=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?f=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:f=`vec4 activation(vec4 x) {
           ${o}
         }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${f}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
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
     `}};var hx=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Ut(this.outputShape.length);let{dataFormat:o}=e,n=me(),s=o==="channelsLast",i=s?1:2,a=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,c="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)c+=`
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
    `}};function dx(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function gx({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let l=r.shape,c=o.texData.get(r.dataId),u=e.inChannels,p=l[0]*l[1]*l[2],m=e.outChannels,f=e.dataFormat==="channelsLast",h=!1,g=!1,d,x=[];if(s!=null){let w=dx(s.shape,f);w!=null&&(s=ot({inputs:{x:s},backend:o,attrs:{shape:w}}),x.push(s))}if(n!=null){let w=dx(n.shape,f);w!=null&&(n=ot({inputs:{x:n},backend:o,attrs:{shape:w}}),x.push(n))}if(!((p===1||m===1)&&u>tC)&&c.isPacked&&f&&c.texture!=null&&l[2]%2!==0&&y.arraysEqual(c.shape.slice(-3),l.slice(-3))){let w=l[0]*l[1]*(l[2]+1),S={dataId:r.dataId,shape:[1,w,e.inChannels],dtype:r.dtype},E=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,y.assert(Va(c.shape,S.shape),()=>`packed reshape ${c.shape} to ${S.shape} isn't free`);let A=ot({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(A);let $=Ka({a:S,b:A,backend:o,transposeA:h,transposeB:g,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),_=o.texData.get($.dataId);y.assert(_.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=E,_.shape=e.outShape,d=we({inputs:{x:$},backend:o}),d.shape=e.outShape,x.push($)}else{let w=e.outHeight*e.outWidth,S=ot({inputs:{x:r},backend:o,attrs:{shape:f?[e.batchSize,w,e.inChannels]:[e.batchSize,e.inChannels,w]}}),E=ot({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),A=Ka({a:f?S:E,b:f?E:S,transposeA:!f,transposeB:g,backend:o,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});d=ot({inputs:{x:A},backend:o,attrs:{shape:e.outShape}}),x.push(S),x.push(E),x.push(A)}for(let w of x)o.disposeIntermediateTensorInfo(w);return d}function xx({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:l,filterHeight:c,inChannels:u,outWidth:p,outHeight:m,dataFormat:f}=e,h=f==="channelsLast",g=l*c*u,d=m*p,x=[e.batchSize,g,d],b=!0,C=!1,w=[];if(s!=null){let Y=dx(s.shape,h);Y!=null&&(s=ot({inputs:{x:s},backend:o,attrs:{shape:Y}}),w.push(s))}if(n!=null){let Y=dx(n.shape,h);Y!=null&&(n=ot({inputs:{x:n},backend:o,attrs:{shape:Y}}),w.push(n))}let S=ot({inputs:{x:t},backend:o,attrs:{shape:[1,g,y.sizeFromShape(t.shape)/g]}});w.push(S);let E=new hx(x,e),A=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],$=o.runWebGLProgram(E,[r],"float32",A),_=ot({inputs:{x:$},backend:o,attrs:{shape:x}});w.push($),w.push(_);let L=n!=null,B=s!=null,W=a==="leakyrelu",H=a?bs(a,!0):null,K=new bu(h?_.shape:S.shape,h?S.shape:_.shape,h?[e.batchSize,d,e.outChannels]:[e.batchSize,e.outChannels,d],b,C,L,H,B,W),U=h?[_,S]:[S,_];if(n&&U.push(n),B&&U.push(s),W){let Y=o.makeTensorInfo([],"float32",y.createScalarValue(i,"float32"));U.push(Y),w.push(Y)}let X=o.runWebGLProgram(K,U,"float32"),et=ot({inputs:{x:X},backend:o,attrs:{shape:e.outShape}});w.push(X);for(let Y of w)o.disposeIntermediateTensorInfo(Y);return et}function nq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(l),m=I.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),f;if(m.filterHeight===1&&m.filterWidth===1&&m.dilationHeight===1&&m.dilationWidth===1&&m.strideHeight===1&&m.strideWidth===1&&(m.padInfo.type==="SAME"||m.padInfo.type==="VALID"))f=gx({x:n,filter:s,convInfo:m,backend:e});else if(m.strideWidth<=2&&p==="channelsLast"&&z().getBool("WEBGL_EXP_CONV")){let g=new Su(m),d=[[m.padInfo.top,m.padInfo.left],[m.strideHeight,m.strideWidth],[m.dilationHeight,m.dilationWidth],[m.inHeight,m.inWidth]];f=e.runWebGLProgram(g,[n,s],"float32",d)}else if(z().getBool("WEBGL_CONV_IM2COL"))f=xx({x:n,filter:s,convInfo:m,backend:e});else{let g=new Cu(m);f=e.runWebGLProgram(g,[n,s],"float32")}let h=ot({inputs:{x:f},backend:e,attrs:{shape:m.outShape}});return e.disposeIntermediateTensorInfo(f),h}var FD={kernelName:Ls,backendName:"webgl",kernelFunc:nq};var yx=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.dataFormat==="channelsLast";this.userCode=`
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
    `}},bx=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dataFormat==="channelsLast",a=e-1-t.padInfo.top,l=o-1-t.padInfo.left,c=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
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
    `}},wx=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,i=t.padInfo.top,a=t.padInfo.left;this.userCode=`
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
    `}},Cx=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=e-1-t.padInfo.front,c=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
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
    `}};function sq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o,p=I.convertConv2DDataFormat(l),m=I.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),f=new yx(m);return e.runWebGLProgram(f,[n,s],"float32")}var _D={kernelName:al,backendName:"webgl",kernelFunc:sq};var Sx=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Ut(this.outputShape.length);let e=t.filterHeight,o=t.filterWidth,n=e-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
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
    `}};function iq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o,p=I.convertConv2DDataFormat(c),m=I.computeConv2DInfo(i,s.shape,a,1,l,u,!1,p);if(z().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let f=[[m.strideHeight,m.strideWidth]],h=new Sx(m);return e.runWebGLProgram(h,[n,s],"float32",f)}else{let f=new bx(m);return e.runWebGLProgram(f,[n,s],"float32")}}var OD={kernelName:Ps,backendName:"webgl",kernelFunc:iq};function aq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=I.computeConv3DInfo(n.shape,s.shape,i,l,a),u=new fx(c);return e.runWebGLProgram(u,[n,s],"float32")}var LD={kernelName:zs,backendName:"webgl",kernelFunc:aq};function lq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o,c=I.computeConv3DInfo(n.shape,l,i,1,a),u=new wx(c);return e.runWebGLProgram(u,[n,s],"float32")}var PD={kernelName:ll,backendName:"webgl",kernelFunc:lq};function cq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o,c=I.computeConv3DInfo(l,s.shape,a,1,i),u=new Cx(c);return e.runWebGLProgram(u,[n,s],"float32")}var zD={kernelName:cl,backendName:"webgl",kernelFunc:cq};var uq=So+`
  return cos(x);
`,pq=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Vr}
  return result;
`,mq=ft({opSnippet:uq,packedOpSnippet:pq}),MD={kernelName:"Cos",backendName:"webgl",kernelFunc:mq};var fq=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,hq=ft({opSnippet:fq}),BD={kernelName:Tn,backendName:"webgl",kernelFunc:hq};var Ix=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,l,c]=t,[u]=e,[p,m]=o;this.outputShape=[u,p,m,c];let f=n==="bilinear"?1:0,[h,g]=[`${a-1}.0`,`${l-1}.0`],[d,x,b]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${h} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${h}`],[C,w,S]=m>1?[`${(l-1)/(m-1)}`,"(x2-x1) * width_ratio",`x1*${g} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${g}`];this.userCode=`
      const float height_ratio = float(${d});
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

        float in_y = ${b};
        if( in_y < 0.0 || in_y > ${h} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${S};
        if( in_x < 0.0 || in_x > ${g} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${f} == 1) {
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
    `}};var dq=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,u=new Ix(n.shape,s.shape,a,l,c);return e.runWebGLProgram(u,[n,s,i],"float32")},VD={kernelName:pl,backendName:"webgl",kernelFunc:dq};var ja;(function(r){r.Prod="*",r.Sum="+"})(ja||(ja={}));var Tf=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===ja.Prod?"1.0":"0.0",a=o?i:`getX(${GD(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${l-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${l}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${Tt(s)} coords = getOutputCoords();
        int end = ${WD(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${WD(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${GD(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function GD(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function WD(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function vx(r,t,e,o,n,s){let i=t.shape.length,a=I.getAxesPermutation([o],i),l=t;a!=null&&(l=se({inputs:{x:t},backend:e,attrs:{perm:a}}));let c=I.getInnerMostAxes(1,i)[0];if(c!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=l.shape[c],p=we({inputs:{x:l},backend:e});for(let m=0;m<=Math.ceil(Math.log2(u))-1;m++){let f=new Tf(r,l.shape,!1,s),h=[[m]],g=p;p=e.runWebGLProgram(f,[p],p.dtype,h),e.disposeIntermediateTensorInfo(g)}if(n){let m=new Tf(r,l.shape,n,s),f=p;p=e.runWebGLProgram(m,[p],p.dtype),e.disposeIntermediateTensorInfo(f)}if(a!=null){let m=I.getUndoAxesPermutation(a),f=se({inputs:{x:p},backend:e,attrs:{perm:m}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(l),f}return p}function gq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return vx(ja.Prod,n,e,s,i,a)}var UD={kernelName:ul,backendName:"webgl",kernelFunc:gq};function xq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return vx(ja.Sum,n,e,s,i,a)}var HD={kernelName:Ms,backendName:"webgl",kernelFunc:xq};function yq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=Mg(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=$2(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var KD={kernelName:ml,backendName:"webgl",kernelFunc:yq};var Nx=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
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
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function bq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o,a=n.shape[0],l=i==="NHWC"?n.shape[1]:n.shape[2],c=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=l*s,m=c*s,f=u/(s*s),h=i==="NHWC"?[a,p,m,f]:[a,f,p,m],g=new Nx(h,s,i);return e.runWebGLProgram(g,[n],n.dtype)}var qD={kernelName:fl,backendName:"webgl",kernelFunc:bq};var Iu=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Ut(this.outputShape.length);let i=t.filterHeight,a=t.filterWidth,l=t.outChannels/t.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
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
    `}};var vu=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Ut(this.outputShape.length);let i=t.outChannels/t.inChannels,a=t.padInfo.left,l=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,m=p,f=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)f+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;f+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)f+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;f+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(m+1)/2;x++){let b=x*2;if(f+=`
          xC = xCCorner + ${b*c};
          `,l===1){if(b<p&&(a%2===1?(f+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }
              `,c===1&&b>0?f+=`
                xC${b} = vec4(xTexelC${b-2}.zw, xTexelC${b}.xy);
                `:f+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${b} = vec4(previous.zw, xTexelC${b}.xy);
                  } else {
                    xC${b} = vec4(0.0, 0.0, xTexelC${b}.xy);
                  }
                  `):f+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xC${b} = xTexelC${b};
                `,b+1<p)){let C=a%2===0?y.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(f+=`
                  xCOffset = xC + imod(pads[1], 2) + ${C};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                    xTexelC${b+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${b+1}.zw = vec2(0.0);
                    }
                    xTexelC${b+1}Ready = 1;
                  }
                  `,c>1?f+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${b+1} = vec4(previous.zw, xTexelC${b+1}.xy);
                    } else {
                     xC${b+1} = vec4(0.0, 0.0, xTexelC${b+1}.xy);
                    }
                    `:f+=`
                    xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.xy);
                    `):C===1?f+=`
                    xC${b+1} = xTexelC${b};
                    `:f+=`
                    xCOffset = xC + ${C};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                      xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${b+1}.zw = vec2(0.0);
                      }
                      xTexelC${b+1}Ready = 1;
                    }

                    xC${b+1} = xTexelC${b+1};
                    `}}else b<p&&(a%2===1?(f+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.0);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
              `,b+1<p&&(f+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${b+1} = vec4(xTexelC${b+1}.xy, final.xy);
                `)):(f+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${b}Ready == 0) {
                  xTexelC${b} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${b}.zw = vec2(0.0);
                  }
                  xTexelC${b}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${b+1}Ready == 0) {
                  xTexelC${b+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${b+1}.zw = vec2(0.);
                  }
                  xTexelC${b+1}Ready = 1;
                }

                xC${b} = vec4(
                  xTexelC${b}.xy, xTexelC${b+1}.xy);
              `,b+1<p&&(f+=`
                  xC${b+1} = vec4(xTexelC${b}.zw, xTexelC${b+1}.zw);
                `)));b<p&&(f+=`
            wTexel = getW(r, ${b}, d1, q);
            dotProd += xC${b} * vec4(wTexel.xz, wTexel.xz);
          `,b+1<p&&(f+=`
              wTexel = getW(r, ${b+1}, d1, q);
              dotProd += xC${b+1} * vec4(wTexel.xz, wTexel.xz);
            `))}f+=`
    }
  `,f+=`
      }
    `;let h="",g="";o&&(n?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:h=`vec4 activation(vec4 x) {
          ${o}
        }`,g="result = activation(result);");let d=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${h}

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

        ${f}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${d}
        ${g}
        setOutput(result);
      }
    `}};function wq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o,u=l;u==null&&(u=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=I.computeConv2DInfo(n.shape,s.shape,i,u,a,c,!0),m;z().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?m=new vu(p):m=new Iu(p);let f=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(m,[n,s],"float32",f)}var jD={kernelName:Bs,backendName:"webgl",kernelFunc:wq};var Tx=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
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
    `}},kx=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=e-1-t.padInfo.top,a=o-1-t.padInfo.left,l=t.outChannels/t.inChannels;this.userCode=`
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
    `}};function Cq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o,p=I.computeConv2DInfo(n.shape,u,i,a,l,c,!0),m=new Tx(p);return e.runWebGLProgram(m,[n,s],"float32")}var XD={kernelName:hl,backendName:"webgl",kernelFunc:Cq};function Sq(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o,p=I.computeConv2DInfo(u,s.shape,i,a,l,c,!0),m=new kx(p);return e.runWebGLProgram(m,[n,s],"float32")}var YD={kernelName:dl,backendName:"webgl",kernelFunc:Sq};var Ex=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function Iq(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=y.sizeFromShape(o.shape),i=ot({inputs:{x:o},backend:e,attrs:{shape:[s]}}),a=new Ex(s),l=e.runWebGLProgram(a,[i],i.dtype),c=ot({inputs:{x:l},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),c}var ZD={kernelName:_f,backendName:"webgl",kernelFunc:Iq};var Ax=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:l,dilationHeight:c,dilationWidth:u}=t,{top:p,left:m}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${m});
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
    `}};function vq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=I.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",l),u,p=new Ax(c);u=e.runWebGLProgram(p,[n,s],"float32");let m=ot({inputs:{x:u},backend:e,attrs:{shape:c.outShape}});return e.disposeIntermediateTensorInfo(u),m}var JD={kernelName:Vs,backendName:"webgl",kernelFunc:vq};function Nq(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=I.decodeEinsumEquation(n,s.length);I.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=I.getEinsumComputePath(a,l),p=u.length,m=null,f=i.length,h=[];for(let g=0;g<p;++g){for(let d of u[g]){let{permutationIndices:x,expandDims:b}=I.getEinsumPermutation(f,l[d]),C;I.isIdentityPermutation(x)?C=s[d]:(C=se({inputs:{x:s[d]},backend:e,attrs:{perm:x}}),h.push(C));let w=C.shape.slice();for(let S=0;S<b.length;++S)w.splice(b[S],0,1);y.arraysEqual(C.shape,w)||(C=ot({inputs:{x:C},backend:e,attrs:{shape:w}}),h.push(C)),m===null?m=C:(m=vf({inputs:{a:C,b:m},backend:e}),h.push(m))}g<p-1&&(c[g]>=0&&(m=Ha({inputs:{x:m},backend:e,attrs:{axis:c[g]-(i.length-f),keepDims:!1}}),h.push(m)),f--)}for(let g of h)g!==m&&e.disposeIntermediateTensorInfo(g);return m}var QD={kernelName:gl,backendName:"webgl",kernelFunc:Nq};var Tq="return (x >= 0.0) ? x : (exp(x) - 1.0);",kq=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,Eq=ft({opSnippet:Tq,packedOpSnippet:kq}),tR={kernelName:"Elu",backendName:"webgl",kernelFunc:Eq};var Aq="return (b >= 0.0) ? a : a * (b + 1.0);",$q=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,Dq=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=z().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Br($q,o.shape,n.shape):new kr(Aq,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},eR={kernelName:xl,backendName:"webgl",kernelFunc:Dq};var Rq=`
  return vec4(equal(a, b));
`,Fq="return float(a == b);",_q=Vt({opSnippet:Fq,packedOpSnippet:Rq,dtype:"bool",cpuKernelImpl:O2}),rR={kernelName:Ui,backendName:"webgl",kernelFunc:_q};var Oq=`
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
`,Lq=ft({opSnippet:Oq}),oR={kernelName:"Erf",backendName:"webgl",kernelFunc:Lq};var Pq=So+`
  return exp(x);
`,zq=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,sC=ft({opSnippet:Pq,packedOpSnippet:zq,cpuKernelImpl:L2,dtype:"float32"}),nR={kernelName:"Exp",backendName:"webgl",kernelFunc:sC};function $x(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,i=s.shape.length,a=s.shape.slice(),l=n;return n<0&&(y.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+n+1),a.splice(l,0,1),ot({inputs:{x:s},backend:o,attrs:{shape:a}})}var sR={kernelName:Gs,backendName:"webgl",kernelFunc:$x};var iR="return exp(x) - 1.0;",Mq=ft({opSnippet:iR,packedOpSnippet:iR,cpuKernelImpl:P2}),aR={kernelName:En,backendName:"webgl",kernelFunc:Mq};var kf=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=o?`${n}.0`:"1.0",a;if(t==="real")a="return real * expR - imag * expI;";else if(t==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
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
    `}};function Dx(r,t,e){let o=e.texData.get(r.dataId),n=y.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=ot({inputs:{x:r},backend:e,attrs:{shape:[i,s]}}),l=a.shape,c=new kf("real",l,t),u=new kf("imag",l,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:l},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:l}],m=e.runWebGLProgram(c,p,"float32"),f=e.runWebGLProgram(u,p,"float32"),h=Er({inputs:{real:m,imag:f},backend:e});e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f);let g=ot({inputs:{x:h},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(h),g}function Bq(r){let{inputs:t,backend:e}=r,{input:o}=t;return Dx(o,!1,e)}var lR={kernelName:"FFT",backendName:"webgl",kernelFunc:Bq};var Rx=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Cs(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||y.inferDtype(n),s==="string"){let i=y.getArrayFromDType(s,y.sizeFromShape(o));return i.fill(n),t.makeTensorInfo(o,s,i)}else{let i=new Rx(o,n),a=[[n]];return t.runWebGLProgram(i,[],s,a)}}var cR={kernelName:yl,backendName:"webgl",kernelFunc:Cs};var Fx=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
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
    `}};var uR={kernelName:bl,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Fx(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var pR="return floor(x);",Vq=ft({opSnippet:pR,packedOpSnippet:pR,cpuKernelImpl:z2}),mR={kernelName:An,backendName:"webgl",kernelFunc:Vq};var Gq=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,Wq=`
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
`,Uq=Vt({opSnippet:Gq,packedOpSnippet:Wq,dtype:"int32"}),fR={kernelName:$n,backendName:"webgl",kernelFunc:Uq};var _x=class{constructor(t){this.variableNames=["A"];let e=me(),[o,n]=t;this.outputShape=t,this.userCode=`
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
    `}};var Ox=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=me(),[o,n]=t;this.outputShape=t,this.userCode=`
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
    `}};var hR={kernelName:Lu,backendName:"webgl",kernelFunc:Hq},Nu,iC=z().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function Hq(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,i=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[l,c]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,l],p=[c,l,s];if(a||i){let g=z().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(Nu==null||g!==iC)&&(iC=g,Nu=document.createElement("canvas").getContext("2d",{willReadFrequently:iC})),Nu.canvas.width=l,Nu.canvas.height=c,Nu.drawImage(n,0,0,l,c),n=Nu.canvas}let m=e.makeTensorInfo(u,"int32");e.texData.get(m.dataId).usage=or.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(m.dataId),n);let f=z().getBool("WEBGL_PACK")?new Ox(p):new _x(p),h=e.runWebGLProgram(f,[m],"int32");return e.disposeData(m.dataId),h}function Kq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:m,activation:f,leakyreluAlpha:h}=o,g=I.convertConv2DDataFormat(u),d=I.computeConv2DInfo(n.shape,s.shape,l,p,c,m,!1,g),x,b=[],C=i!=null,w=a!=null,S=f==="leakyrelu",E=()=>{let $=[n,s],_=(L,B)=>{if(B==="NCHW"&&L.shape.length===1&&L.shape[0]!==1){let W=ot({inputs:{x:L},backend:e,attrs:{shape:[L.shape[0],1,1]}});return b.push(W),W}return L};if(C&&$.push(_(i,u)),w&&$.push(_(a,u)),S){let L=e.makeTensorInfo([],"float32",y.createScalarValue(h,"float32"));$.push(L),b.push(L)}return $};if(d.filterHeight===1&&d.filterWidth===1&&d.dilationHeight===1&&d.dilationWidth===1&&d.strideHeight===1&&d.strideWidth===1&&(d.padInfo.type==="SAME"||d.padInfo.type==="VALID"))x=gx({x:n,filter:s,convInfo:d,backend:e,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:h});else if(d.strideWidth<=2&&g==="channelsLast"&&z().getBool("WEBGL_EXP_CONV")){let $=f?bs(f,!0):null,_=new Su(d,C,$,w,S),L=[[d.padInfo.top,d.padInfo.left],[d.strideHeight,d.strideWidth],[d.dilationHeight,d.dilationWidth],[d.inHeight,d.inWidth]],B=E();x=e.runWebGLProgram(_,B,"float32",L)}else if(z().getBool("WEBGL_CONV_IM2COL"))x=xx({x:n,filter:s,convInfo:d,backend:e,bias:i,activation:f,preluActivationWeights:a,leakyreluAlpha:h});else{let $=f?bs(f,!1):null,_=new Cu(d,C,$,w,S),L=E();x=e.runWebGLProgram(_,L,"float32")}let A=ot({inputs:{x},backend:e,attrs:{shape:d.outShape}});return b.push(x),b.forEach($=>e.disposeIntermediateTensorInfo($)),A}var dR={kernelName:Qi,backendName:"webgl",kernelFunc:Kq};function qq(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dilations:u,dimRoundingMode:p,activation:m,leakyreluAlpha:f}=o,h=[],g=u;g==null&&(g=[1,1]),y.assert(I.eitherStridesOrDilationsAreOne(l,g),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${g}'`);let d=I.computeConv2DInfo(n.shape,s.shape,l,g,c,p,!0),x=z().getBool("WEBGL_PACK_DEPTHWISECONV")&&d.strideWidth<=2&&d.outChannels/d.inChannels===1,b=m?bs(m,x):null,C=[n,s],w=i!=null,S=a!=null,E=m==="leakyrelu";if(w&&C.push(i),S&&C.push(a),E){let L=e.makeTensorInfo([],"float32",y.createScalarValue(f,"float32"));C.push(L),h.push(L)}let A;x?A=new vu(d,w,b,S,E):A=new Iu(d,w,b,S,E);let $=[[d.padInfo.top,d.padInfo.left],[d.strideHeight,d.strideWidth],[d.dilationHeight,d.dilationWidth],[d.inHeight,d.inWidth]],_=e.runWebGLProgram(A,C,"float32",$);return h.forEach(L=>e.disposeIntermediateTensorInfo(L)),_}var gR={kernelName:ta,backendName:"webgl",kernelFunc:qq};var Lx=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=Tt(o.length),i=`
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
      `}};function jq(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,i=s[s.length-1],a=y.sizeFromShape(o.shape),[l,c,u,p]=I.prepareAndValidate(o,n),m=ot({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),f=ot({inputs:{x:o},backend:e,attrs:{shape:[y.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),b=e.bufferSync(o),C=M2(x,b,o.dtype,c,i,u,p,o.shape,a);return e.makeTensorInfo(l,o.dtype,C.values)}let h=new Lx(i,p,[c,u],o.shape),g=e.runWebGLProgram(h,[f,m],f.dtype),d=ot({inputs:{x:g},backend:e,attrs:{shape:l}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(g),d}var xR={kernelName:Of,backendName:"webgl",kernelFunc:jq};var Px=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=Tt(this.rank),n=Xq(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function Xq(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function aC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o,l=y.parseAxisParam(i,n.shape)[0];if(z().get("DEBUG")){let b=e.readSync(s.dataId),C=n.shape[l];for(let w=0;w<b.length;++w){let S=b[w];y.assert(S<=C-1&&S>=0,()=>`GatherV2: the index value ${S} is not in [0, ${C-1}]`)}}let c=I.segment_util.collectGatherOpShapeInfo(n,s,l,a),u=y.sizeFromShape(s.shape),p=[],m=ot({inputs:{x:n},backend:e,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),f=ot({inputs:{x:s},backend:e,attrs:{shape:[c.batchSize,u/c.batchSize]}});p.push(m),p.push(f);let h=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let b=e.bufferSync(f),C=e.bufferSync(m),w=B2(C,b,h);return p.forEach(S=>e.disposeIntermediateTensorInfo(S)),e.makeTensorInfo(c.outputShape,w.dtype,w.values)}let g=new Px(m.shape,h),d=e.runWebGLProgram(g,[m,f],m.dtype);p.push(d);let x=ot({inputs:{x:d},backend:e,attrs:{shape:c.outputShape}});return p.forEach(b=>e.disposeIntermediateTensorInfo(b)),x}var yR={kernelName:Us,backendName:"webgl",kernelFunc:aC};var Yq="return float(a > b);",Zq=`
  return vec4(greaterThan(a, b));
`,Jq=Vt({opSnippet:Yq,packedOpSnippet:Zq,cpuKernelImpl:V2,dtype:"bool"}),bR={kernelName:Hi,backendName:"webgl",kernelFunc:Jq};var Qq="return float(a >= b);",tj=`
  return vec4(greaterThanEqual(a, b));
`,ej=Vt({opSnippet:Qq,packedOpSnippet:tj,dtype:"bool",cpuKernelImpl:G2}),wR={kernelName:Dn,backendName:"webgl",kernelFunc:ej};function rj(r){let{inputs:t,backend:e}=r,{input:o}=t;return Dx(o,!0,e)}var CR={kernelName:wl,backendName:"webgl",kernelFunc:rj};var oj="return float(!isnan(x) && !isinf(x));",nj=ft({opSnippet:oj,dtype:"bool"}),SR={kernelName:Rn,backendName:"webgl",kernelFunc:nj};var sj="return float(isinf(x));",ij=ft({opSnippet:sj,dtype:"bool"}),IR={kernelName:Fn,backendName:"webgl",kernelFunc:ij};var aj="return float(isnan(x));",lj=ft({opSnippet:aj,dtype:"bool"}),vR={kernelName:_n,backendName:"webgl",kernelFunc:lj};var cj="return float(a < b);",uj=`
  return vec4(lessThan(a, b));
`,pj=Vt({opSnippet:cj,packedOpSnippet:uj,cpuKernelImpl:W2,dtype:"bool"}),NR={kernelName:Ki,backendName:"webgl",kernelFunc:pj};var mj="return float(a <= b);",fj=`
  return vec4(lessThanEqual(a, b));
`,hj=Vt({opSnippet:mj,packedOpSnippet:fj,cpuKernelImpl:U2,dtype:"bool"}),TR={kernelName:qi,backendName:"webgl",kernelFunc:hj};function dj(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=H2(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var kR={kernelName:Lf,backendName:"webgl",kernelFunc:dj};var gj=So+`
  return x < 0.0 ? 0./0. : log(x);
`,xj=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,yj=ft({opSnippet:gj,packedOpSnippet:xj,cpuKernelImpl:K2}),ER={kernelName:"Log",backendName:"webgl",kernelFunc:yj};var bj=So+`
  return log(1.0 + x);
`,wj=ft({opSnippet:bj}),AR={kernelName:On,backendName:"webgl",kernelFunc:wj};var Cj="return float(a >= 1.0 && b >= 1.0);",Sj=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,Ij=Vt({opSnippet:Cj,packedOpSnippet:Sj,dtype:"bool"}),$R={kernelName:ji,backendName:"webgl",kernelFunc:Ij};var vj="return float(!(x >= 1.0));",Nj=ft({opSnippet:vj}),DR={kernelName:Xi,backendName:"webgl",kernelFunc:Nj};var Tj="return float(a >= 1.0 || b >= 1.0);",kj=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,Ej=Vt({opSnippet:Tj,packedOpSnippet:kj,dtype:"bool"}),RR={kernelName:Yi,backendName:"webgl",kernelFunc:Ej};var zx=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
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
    `}};var Mx=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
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
    `}};var Aj=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o,c=z().getBool("WEBGL_PACK_NORMALIZATION")?new Mx(n.shape,s,i,a,l):new zx(n.shape,s,i,a,l);return e.runWebGLProgram(c,[n],n.dtype)},FR={kernelName:"LRN",backendName:"webgl",kernelFunc:Aj};var Bx=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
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
    `}};var $j=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o,p=new Bx(n.shape,a,l,c,u);return e.runWebGLProgram(p,[n,s,i],n.dtype)},_R={kernelName:Sl,backendName:"webgl",kernelFunc:$j};function OR(r,t,e,o){let n=y.sizeFromShape(t),i=y.sizeFromShape(r.shape)/n,a=ot({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Gr(a,r.dtype,"max",o),c=ot({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}function lC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=n.shape.length,l=y.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=u!=null,m=e.shouldExecuteOnCPU([n]),f=n;if(p){if(m){let C=e.texData.get(f.dataId).values,w=new Array(a);for(let A=0;A<w.length;A++)w[A]=n.shape[u[A]];let S=Ua(C,n.shape,n.dtype,u,w);f=e.makeTensorInfo(w,n.dtype);let E=e.texData.get(f.dataId);E.values=S}else f=Oi(n,u,e);c=I.getInnerMostAxes(c.length,a)}I.assertAxesAreInnerMostDims("max",c,a);let[h,g]=I.computeOutAndReduceShapes(f.shape,c),d=h;i&&(d=I.expandShapeToKeepDim(h,l));let x;if(m){let C=e.texData.get(f.dataId).values,w=q2(C,y.sizeFromShape(g),d,n.dtype);x=e.makeTensorInfo(d,n.dtype);let S=e.texData.get(x.dataId);S.values=w}else x=OR(f,g,d,e);return p&&e.disposeIntermediateTensorInfo(f),x}var LR={kernelName:"Max",backendName:"webgl",kernelFunc:lC};var Dj=yu+`
  return max(a, b);
`,Rj=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Vr+`
  return result;
`,Fj=Vt({opSnippet:Dj,packedOpSnippet:Rj,cpuKernelImpl:j2}),PR={kernelName:Ln,backendName:"webgl",kernelFunc:Fj};function _j(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;pn(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;y.assert(I.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=I.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&y.arraysEqual(u.inShape,u.outShape))return we({inputs:{x:n},backend:e});let p=new Bo(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var zR={kernelName:Ks,backendName:"webgl",kernelFunc:_j};function Oj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dataFormat:l,dimRoundingMode:c}=o,u=[1,1,1],p=I.computePool3DInfo(n.shape,s,i,u,a,c,l),m=new Li(p,"max",!1);return e.runWebGLProgram(m,[n],n.dtype)}var MR={kernelName:qs,backendName:"webgl",kernelFunc:Oj};var Vx=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,i=t.effectiveFilterWidth,a=s-1-t.padInfo.top,l=i-1-t.padInfo.left,c=s*i-1;this.userCode=`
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
    `}},Gx=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=l-1-t.padInfo.front,m=c-1-t.padInfo.top,f=u-1-t.padInfo.left,h=l*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${m}, ${f});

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
              int maxPosValue = ${h} -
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
    `}};function Lj(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],m=I.computePool3DInfo(i.shape,a,l,p,c,u),f=new Li(m,"max",!0),h=e.runWebGLProgram(f,[i],i.dtype),g=new Gx(m),d=e.runWebGLProgram(g,[n,h],i.dtype);return e.disposeIntermediateTensorInfo(h),d}var BR={kernelName:vl,backendName:"webgl",kernelFunc:Lj};function Pj(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;pn([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,m=I.computePool2DInfo(a.shape,l,c,1,u,p),f=!0,h=new Bo(m,"max",f),g=e.runWebGLProgram(h,[a],a.dtype),d=new Vx(m),x=e.runWebGLProgram(d,[n,g],a.dtype);return e.disposeIntermediateTensorInfo(g),x}var VR={kernelName:Il,backendName:"webgl",kernelFunc:Pj};function GR(r,t,e,o){let n=new Bo(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new Bo(e,"max",!0,!0,t);let i=o.runWebGLProgram(n,[r],"float32");return[s,i]}var WR={kernelName:Pf,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;y.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];y.assert(I.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=I.computePool2DInfo(o.shape,n,s,c,i),[p,m]=GR(o,a,u,l);return[p,m]}};function UR(r,t,e,o){let n=y.sizeFromShape(t),i=y.sizeFromShape(r.shape)/n,a=ot({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Gr(a,"float32","mean",o),c=ot({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}var HR={kernelName:js,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,i=e,a=o.shape.length,l=y.parseAxisParam(s,o.shape),c=l,u=I.getAxesPermutation(c,a),p=u!=null,m=i.shouldExecuteOnCPU([o]),f=[],h=o;if(p){if(m){let w=i.texData.get(h.dataId).values,S=new Array(a);for(let $=0;$<S.length;$++)S[$]=o.shape[u[$]];let E=Ua(w,o.shape,o.dtype,u,S);h=i.makeTensorInfo(S,o.dtype);let A=i.texData.get(h.dataId);A.values=E}else h=Oi(o,u,i);f.push(h),c=I.getInnerMostAxes(c.length,a)}I.assertAxesAreInnerMostDims("sum",c,a);let[g,d]=I.computeOutAndReduceShapes(h.shape,c),x=g;n&&(x=I.expandShapeToKeepDim(g,l));let b=UR(h,d,x,i);for(let C of f)i.disposeIntermediateTensorInfo(C);return b}};function zj(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=y.parseAxisParam(s,n.shape),c=l,u=I.getAxesPermutation(c,a),p=n;u!=null&&(p=se({inputs:{x:n},backend:e,attrs:{perm:u}}),c=I.getInnerMostAxes(c.length,n.shape.length)),I.assertAxesAreInnerMostDims("min",c,a);let[m,f]=I.computeOutAndReduceShapes(p.shape,c),h=y.sizeFromShape(f),g=ot({inputs:{x:p},backend:e,attrs:{shape:[-1,h]}}),d=Gr(g,g.dtype,"min",e),x;if(i){let b=I.expandShapeToKeepDim(m,l);x=ot({inputs:{x:d},backend:e,attrs:{shape:b}})}else x=ot({inputs:{x:d},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(d),u!=null&&e.disposeIntermediateTensorInfo(p),x}var KR={kernelName:"Min",backendName:"webgl",kernelFunc:zj};var Mj=yu+`
  return min(a, b);
`,Bj=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Vr+`
  return result;
`,Vj=Vt({opSnippet:Mj,packedOpSnippet:Bj,cpuKernelImpl:X2}),qR={kernelName:Pn,backendName:"webgl",kernelFunc:Vj};var Wx=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=Tt(n),i=e.map(u=>u[0]).join(","),a=e.map((u,p)=>u[0]+t[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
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
    `}};var Ux=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=Tt(n),i=e.map(h=>h[0]).join(","),a=e.map((h,g)=>h[0]+t[g]).join(","),l=be("rc",n),c=be("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,m=o==="reflect"?0:1,f="";if(n===1){let h=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${m};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${m};
        }
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${h}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${h}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
      `}else{let h=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${m}) +
                gte * ((end - 1) * 2 - source + ${m});
        source -= start;
      `;f=`
        ${s} rc = outputLoc;
        ${h}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${h}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
        rc = outputLoc;
        ${l[n-2]} += 1;
        if(${l[n-2]} < ${this.outputShape[n-2]}) {
          ${h}
          result[2] = getChannel(getX(${c.join()}), ${p});
          ${l[n-1]} += 1;
          if(${u}) {
            ${h}
            result[3] = getChannel(getX(${c.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${f}
        setOutput(result);
      }
    `}};var Gj=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,i=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ux(o.shape,n,s):new Wx(o.shape,n,s);return t.runWebGLProgram(i,[o],o.dtype)},jR={kernelName:Xs,backendName:"webgl",kernelFunc:Gj};var Wj=`if (b == 0.0) return NAN;
  return mod(a, b);`,Uj=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Vr+`
  return result;
`,Hj=Vt({opSnippet:Wj,packedOpSnippet:Uj}),XR={kernelName:"Mod",backendName:"webgl",kernelFunc:Hj};var Hx=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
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
    `}};var Kj=`
if (a == b) {
  return 1.0;
};
return a / b;`,qj=`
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
`,cC=Vt({opSnippet:Kj,packedOpSnippet:qj,checkOutOfBounds:!0}),YR={kernelName:kn,backendName:"webgl",kernelFunc:cC};var ZR="return a - b;",uC=Vt({opSnippet:ZR,packedOpSnippet:ZR,supportsComplex:!0,cpuKernelImpl:g$}),JR={kernelName:"Sub",backendName:"webgl",kernelFunc:uC};function pC(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=y.parseAxisParam([s],n.shape),a=lC({inputs:{x:n},backend:e,attrs:{reductionIndices:i,keepDims:!1}}),l=I.expandShapeToKeepDim(a.shape,i),c=ot({inputs:{x:a},backend:e,attrs:{shape:l}}),u=uC({inputs:{a:n,b:c},backend:e}),p=sC({inputs:{x:u},backend:e}),m=Ha({inputs:{x:p},backend:e,attrs:{axis:i,keepDims:!1}}),f=ot({inputs:{x:m},backend:e,attrs:{shape:l}}),h=cC({inputs:{a:p,b:f},backend:e});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(f),h}var QR={kernelName:ui,backendName:"webgl",kernelFunc:pC};function jj(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o,l=a?n:pC({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),c=l.shape[0],u=l.shape[1],p=new Hx(c,u,s),m=[[i]],f=e.runWebGLProgram(p,[l],"int32",m);return a||e.disposeIntermediateTensorInfo(l),f}var tF={kernelName:zf,backendName:"webgl",kernelFunc:jj};var Xj=$e+`
  return -x;
`,Yj=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function Zj(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[i,a]=Z2(s.values,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,i)}let n;return z().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Tr(o.shape,Yj):n=new Ye(o.shape,Xj),e.runWebGLProgram(n,[o],o.dtype)}var eF={kernelName:"Neg",backendName:"webgl",kernelFunc:Zj};var Jj=er.nonMaxSuppressionV3Impl;function Qj(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=Jj(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var rF={kernelName:Nl,backendName:"webgl",kernelFunc:Qj};var t6=er.nonMaxSuppressionV4Impl;function e6(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:m,validOutputs:f}=t6(u,p,i,a,l,c);return[e.makeTensorInfo([m.length],"int32",new Int32Array(m)),e.makeTensorInfo([],"int32",new Int32Array([f]))]}var oF={kernelName:Tl,backendName:"webgl",kernelFunc:e6};var r6=er.nonMaxSuppressionV5Impl;function o6(r){I.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),m=i,f=a,h=l,g=c,{selectedIndices:d,selectedScores:x}=r6(u,p,m,f,h,g);return[e.makeTensorInfo([d.length],"int32",new Int32Array(d)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var nF={kernelName:kl,backendName:"webgl",kernelFunc:o6};var Kx=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var n6=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o,c=y.sizeFromShape(n.shape),u=new Kx(c,i,a,l),p=ot({inputs:{x:n},backend:e,attrs:{shape:[c]}}),m=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let f=[...n.shape,i],h=ot({inputs:{x:m},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(m),h},sF={kernelName:Zs,backendName:"webgl",kernelFunc:n6};function Ef(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=ws({inputs:{input:o},backend:e}),s=Ef({inputs:{x:n},backend:e}),i=qa({inputs:{input:o},backend:e}),a=Ef({inputs:{x:i},backend:e}),l=Er({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Cs({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var iF={kernelName:fi,backendName:"webgl",kernelFunc:Ef};function aF(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=ws({inputs:{input:o},backend:e}),s=aF({inputs:{x:n},backend:e}),i=qa({inputs:{input:o},backend:e}),a=Ef({inputs:{x:i},backend:e}),l=Er({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Cs({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var lF={kernelName:Ys,backendName:"webgl",kernelFunc:aF};function s6(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return $x({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{y.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),y.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=$x({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=nC({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var cF={kernelName:Js,backendName:"webgl",kernelFunc:s6};var qx=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=Tt(n),i=e.map(c=>c[0]).join(","),a=e.map((c,u)=>c[0]+t[u]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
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
    `}};var jx=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((g,d)=>g[0]+t[d]+g[1]);let n=t.length,s=Tt(n),i=e.map(g=>g[0]).join(","),a=e.map((g,d)=>g[0]+t[d]).join(","),l=be("rc",n),c=be("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,m=[`${s} rc = outputLoc;`,`${l[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${l[n-2]} += 1;
       if(${l[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${l[n-1]} += 1;
         if(${u}) {`],f=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",h="";for(let g=0,d=n===1?2:4;g<d;g++)h+=`
        ${m[g]}
        if (${f}) {
          result[${g}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${g}] = getChannel(getX(${c.join()}), ${p});
        }
      `;h+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${h}
        setOutput(result);
      }
    `}};var mC=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;if(y.sizeFromShape(n.shape)===0){let c=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return Cs({backend:e,attrs:{shape:c,value:i,dtype:n.dtype}})}let a=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new jx(n.shape,s,i):new qx(n.shape,s,i),l=[[i]];return e.runWebGLProgram(a,[n],n.dtype,l)},uF={kernelName:Qs,backendName:"webgl",kernelFunc:mC};var i6=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,a6=`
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
  `+Vr+`
  return result;
`,l6=Vt({opSnippet:i6,packedOpSnippet:a6}),pF={kernelName:"Pow",backendName:"webgl",kernelFunc:l6};function c6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=[],c=y.parseAxisParam(s,n.shape),u=c,p=I.getAxesPermutation(u,a),m=n;p!=null&&(m=se({inputs:{x:n},backend:e,attrs:{perm:p}}),u=I.getInnerMostAxes(u.length,a),l.push(m)),I.assertAxesAreInnerMostDims("prod",u,a);let f;if(e.shouldExecuteOnCPU([m])){let h=e.texData.get(m.dataId).values,{outVals:g,outShape:d,outDtype:x}=Q2(m.shape,m.dtype,h,u);f=e.makeTensorInfo(d,x,g)}else{let[h,g]=I.computeOutAndReduceShapes(m.shape,u),d=y.sizeFromShape(g),x=ot({inputs:{x:m},backend:e,attrs:{shape:[-1,d]}}),b=ia(n.dtype),C=Gr(x,b,"prod",e);f=ot({inputs:{x:C},backend:e,attrs:{shape:h}}),l.push(x),l.push(C)}if(i){l.push(f);let h=I.expandShapeToKeepDim(f.shape,c);f=ot({inputs:{x:f},backend:e,attrs:{shape:h}})}return l.forEach(h=>e.disposeIntermediateTensorInfo(h)),f}var mF={kernelName:ei,backendName:"webgl",kernelFunc:c6};function u6(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.readSync(x.dataId)),c=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(i.dataId),[m,f,h]=t$(l,c,u,s.shape,s.dtype,p,i.shape,a),g=m.map(x=>e.makeTensorInfo([x.length],"int32",x)),d=e.makeTensorInfo(h,s.dtype,f);return g.concat([d])}var fF={kernelName:Mf,backendName:"webgl",kernelFunc:u6};function p6(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=e$(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),m=e.makeTensorInfo([u.length],o.dtype,u);return[p,m]}var hF={kernelName:Bf,backendName:"webgl",kernelFunc:p6};function m6(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(i.dataId),m=a.map(d=>e.readSync(d.dataId)),f=a.map(d=>d.shape),[h,g]=r$(c,n.shape,u,s.shape,s.dtype,p,i.shape,m,f,l);return e.makeTensorInfo(h,s.dtype,g)}var dF={kernelName:Vf,backendName:"webgl",kernelFunc:m6};var fC=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:i}=e,a=o$(o,n,s,i);return t.makeTensorInfo([a.length],i,a)},gF={kernelName:El,backendName:"webgl",kernelFunc:fC};var f6="return 1.0 / x;",h6=ft({opSnippet:f6}),xF={kernelName:Mn,backendName:"webgl",kernelFunc:h6};var d6=$e+`
  return (x < 0.0) ? 0.0 : x;
`,g6=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,x6=ft({opSnippet:d6,packedOpSnippet:g6}),yF={kernelName:Bn,backendName:"webgl",kernelFunc:x6};var y6=$e+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,b6=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,w6=ft({opSnippet:y6,packedOpSnippet:b6}),bF={kernelName:Vn,backendName:"webgl",kernelFunc:w6};var Xx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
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
    `}};var Yx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m;s?m="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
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
    `}};function C6(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=z().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Yx(n.shape,l,c,s,i):new Xx(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],"float32")}var wF={kernelName:ni,backendName:"webgl",kernelFunc:C6};var Zx=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],m=1/u,f=1/p,h=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${h});
        const int winWidth = int(${g});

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
    `}};function S6(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new Zx(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var CF={kernelName:Dl,backendName:"webgl",kernelFunc:S6};var Jx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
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

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Qx=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],m=n?"0.5":"0.0",f;s?f="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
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

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${m})));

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
    `}};function I6(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=z().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Qx(n.shape,l,c,s,i):new Jx(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],n.dtype)}var SF={kernelName:oi,backendName:"webgl",kernelFunc:I6};var ty=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],m=1/u,f=1/p,h=Math.ceil(m)*2+2,g=Math.ceil(f)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${m});
        const float invWidthScale = float(${f});

        const int winHeight = int(${h});
        const int winWidth = int(${g});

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
    `}};function v6(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new ty(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var IF={kernelName:$l,backendName:"webgl",kernelFunc:v6};var ey=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=a=>e.indexOf(a)!==-1&&t[a]!==1?`${t[a]} - coords[${a}] - 1`:`coords[${a}]`,s=t.map((a,l)=>n(l)).join(","),i=Tt(o);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var ry=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=be("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,i=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,a=Tt(o);o===1?this.userCode=`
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
    `;function l(h){return m(h)}function c(h){return h[o-1]="("+h[o-1]+" + 1)",m(h)}function u(h){return h[o-2]="("+h[o-2]+" + 1)",m(h)}function p(h){return h[o-1]="("+h[o-1]+" + 1)",h[o-2]="("+h[o-2]+" + 1)",m(h)}function m(h){let g=t.map((b,C)=>f(C,h)),d=g.join(","),x=g.slice(-2).join(",");return`getChannel(getX(${d}), vec2(${x}))`}function f(h,g){return e.indexOf(h)!==-1&&t[h]!==1?`${t[h]} - ${g[h]} - 1`:`${g[h]}`}}};function N6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,i=n.shape.length,a=y.parseAxisParam(s,n.shape);if(i===0)return we({inputs:{x:n},backend:e});let l=z().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new ry(n.shape,a):new ey(n.shape,a);return e.runWebGLProgram(l,[n],n.dtype)}var vF={kernelName:si,backendName:"webgl",kernelFunc:N6};var oy=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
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
    `}};var NF={kernelName:Pl,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=new oy(o.shape,s),[c,u]=I.getImageCenter(i,o.shape[1],o.shape[2]),p=[[c,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(l,[o],o.dtype,p)}};var T6=`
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
`,k6=ft({opSnippet:T6}),TF={kernelName:Gn,backendName:"webgl",kernelFunc:k6};var E6="return inversesqrt(x);",A6=ft({opSnippet:E6,cpuKernelImpl:n$}),kF={kernelName:Wn,backendName:"webgl",kernelFunc:A6};var Pi=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let c=Tt(s.length),u=Tt(i.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let h=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let d=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${m});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${h};
              found = true;
            }
          }
          setOutput(mix(${d}, sum, float(found)));
        }
      `}};var ny=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let c=Tt(s.length),u=Tt(i.length),p="";o===1?p="i":o===2&&(p="i, j");let m=`getIndices(${p})`,f="";n===1?f="i":n===2&&(f="i, coords[1]");let h=`getUpdates(${f})`,g="";l&&(g="coords[0], coords[1]");let d=`getDefaultValue(${g})`,x=e>1?"strides[j]":"strides",b=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${m});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${b};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${h};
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
          setOutput(mix(${d}, sum, found));
        }
      `}};function $6(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(s,n,i),m=[p/c,c];if(p===0)return e.makeTensorInfo(i,n.dtype);let f=ot({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),h=ot({inputs:{x:s},backend:e,attrs:{shape:[l,c]}}),g=e.makeTensorInfo([],"float32",new Float32Array([0])),d;z().getBool("WEBGL_PACK")?d=new ny(l,a,f.shape.length,h.shape.length,u,m):d=new Pi(l,a,f.shape.length,h.shape.length,u,m);let x=e.runWebGLProgram(d,[h,f,g],h.dtype),b=ot({inputs:{x},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(g),b}var EF={kernelName:Gf,backendName:"webgl",kernelFunc:$6};var sy=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,a=z().getNumber("WEBGL_VERSION")===2?s:i,l=n==="left"?"<":"<=";this.userCode=`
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
     `}};function D6(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=new sy(n.shape[0],n.shape[1],s.shape[1],i),l=[[n.shape[1]]];return e.runWebGLProgram(a,[n,s],"int32",l)}var AF={kernelName:Uf,backendName:"webgl",kernelFunc:D6};var iy=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],c=[];for(let u=0;u<e.length;u++)c.push(`${a[u]}`),u<t&&l.push(`${a[u]}`);n=l.join(),s=c.join()}let i=Tt(o);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function R6(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,i=new iy(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(i,[o,n,s],Ne(n.dtype,s.dtype))}var $F={kernelName:ii,backendName:"webgl",kernelFunc:R6};var F6=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${I.SELU_SCALEALPHA};
  float scale = ${I.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,_6=ft({opSnippet:F6}),DF={kernelName:Un,backendName:"webgl",kernelFunc:_6};var O6=So+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,L6=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,P6=ft({opSnippet:O6,packedOpSnippet:L6,cpuKernelImpl:i$}),RF={kernelName:qn,backendName:"webgl",kernelFunc:P6};var z6=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,M6=ft({opSnippet:z6}),FF={kernelName:Kn,backendName:"webgl",kernelFunc:M6};var B6=So+`
  return sin(x);
`,V6=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Vr}
  return result;
`,G6=ft({opSnippet:B6,packedOpSnippet:V6}),_F={kernelName:"Sin",backendName:"webgl",kernelFunc:G6};var W6=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,U6=ft({opSnippet:W6}),OF={kernelName:Hn,backendName:"webgl",kernelFunc:U6};var H6=`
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
`,K6=ft({opSnippet:H6}),LF={kernelName:jn,backendName:"webgl",kernelFunc:K6};var q6=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;y.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((x,b)=>x*b),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<n.shape.length;++x)l.push([0,0]);let c=[],u=mC({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),p=I.getReshaped(u.shape,s,a,!1),m=I.getPermuted(p.length,s.length,!1),f=I.getReshapedPermuted(u.shape,s,a,!1),h=ot({inputs:{x:u},backend:e,attrs:{shape:p}}),g=se({inputs:{x:h},backend:e,attrs:{perm:m}}),d=ot({inputs:{x:g},backend:e,attrs:{shape:f}});return c.push(u),c.push(h),c.push(g),c.forEach(x=>e.disposeIntermediateTensorInfo(x)),d},PF={kernelName:li,backendName:"webgl",kernelFunc:q6};function j6(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.readSync(o.dataId),l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(i.dataId)[0],[p,m,f,h,g]=l$(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(m,o.dtype,p),e.makeTensorInfo([m[0]],n.dtype,f),e.makeTensorInfo([h.length],"bool",new Uint8Array(h.map(d=>Number(d)))),e.makeTensorInfo([g.length],o.dtype,new Int32Array(g))]}var zF={kernelName:Hf,backendName:"webgl",kernelFunc:j6};function X6(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.readSync(n.dataId)),a=e.readSync(o.dataId),l=Array.from(e.readSync(s.dataId)),[c,u,p]=c$(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var MF={kernelName:Kf,backendName:"webgl",kernelFunc:X6};function Y6(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=Vg(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var BF={kernelName:qf,backendName:"webgl",kernelFunc:Y6};function Z6(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=Vg(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var VF={kernelName:jf,backendName:"webgl",kernelFunc:Z6};function J6(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:m}=I.calculateShapes(s,n,a),f=!1;if(s.dtype==="string"){let x=e.bufferSync(n),b=e.bufferSync(s),C=y.decodeString(e.readSync(i.dataId)[0]),w=s$(x,b,a,m,u,c,l,p,C,f);return e.makeTensorInfo(a,w.dtype,w.values)}let h=new Pi(c,l,n.shape.length,s.shape.length,p,[m,1],f),g=e.runWebGLProgram(h,[s,n,i],s.dtype),d=ot({inputs:{x:g},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(g),d}var GF={kernelName:Xf,backendName:"webgl",kernelFunc:J6};function Q6(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=y.parseAxisParam(i,n.shape)[0],l=I.prepareSplitSize(n,s,a),c=n.shape.length,u=new Array(c).fill(0),p=n.shape.slice();return l.map(m=>{let f=[...p];f[a]=m;let h=Vo({inputs:{x:n},backend:e,attrs:{begin:u,size:f}});return u[a]+=m,h})}var WF={kernelName:ci,backendName:"webgl",kernelFunc:Q6};var UF="return sqrt(x);",tX=ft({opSnippet:UF,packedOpSnippet:UF,cpuKernelImpl:u$}),HF={kernelName:Xn,backendName:"webgl",kernelFunc:tX};var eX="return x * x;",rX=ft({opSnippet:eX}),KF={kernelName:Rl,backendName:"webgl",kernelFunc:rX};var qF="return (a - b) * (a - b);",oX=Vt({opSnippet:qF,packedOpSnippet:qF}),jF={kernelName:Yn,backendName:"webgl",kernelFunc:oX};function nX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),i=I.fromUint8ToStringArray(s),a=p$(i,"string",o);return e.makeTensorInfo(n.shape,"string",a)}var XF={kernelName:Ou,backendName:"webgl",kernelFunc:nX};function sX({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=$e+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Ye(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var YF={kernelName:Jn,backendName:"webgl",kernelFunc:sX};var ay=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=Tt(o.length),i=Tt(o.length),a="";if(n===1)a="coords * strides + begin";else{let l=0;a=o.map((c,u)=>(l++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${l-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function iX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:m}=o,{finalShapeSparse:f,finalShape:h,isIdentity:g,sliceDim0:d,isSimpleSlice:x,begin:b,end:C,strides:w}=Pe.sliceInfo(n.shape,s,i,a,l,c,u,p,m),S;if(g)S=ot({inputs:{x:n},backend:e,attrs:{shape:h}});else if(d||x){y.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=Pe.computeOutShape(b,C,w),$=Vo({inputs:{x:n},backend:e,attrs:{begin:b,size:A}});S=ot({inputs:{x:$},backend:e,attrs:{shape:h}}),e.disposeIntermediateTensorInfo($)}else if(e.shouldExecuteOnCPU([n])){let $=e.readSync(n.dataId),_=dt(n.shape,n.dtype,$),L=m$(f,_,w,b);S=e.makeTensorInfo(h,n.dtype,L.values)}else{let $=new ay(b,w,f);S=e.runWebGLProgram($,[n],n.dtype)}let E=ot({inputs:{x:S},backend:e,attrs:{shape:h}});return e.disposeIntermediateTensorInfo(S),E}var ZF={kernelName:Fl,backendName:"webgl",kernelFunc:iX};function aX(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,m=e.readSync(u.dataId),f=e.readSync(p.dataId),[h,g]=f$(m,f,n,s,i,a,l,c);return[e.makeTensorInfo([h.length],"string",h),e.makeTensorInfo(p.shape,"int32",g)]}var JF={kernelName:Yf,backendName:"webgl",kernelFunc:aX};function lX(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.readSync(s.dataId),l=e.readSync(i.dataId)[0],[c,u,p]=h$(a,l,n),m=u.length;return[e.makeTensorInfo([m,2],"int32",c),e.makeTensorInfo([m],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var QF={kernelName:Zf,backendName:"webgl",kernelFunc:lX};function cX(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.readSync(s.dataId),a=d$(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var t_={kernelName:Jf,backendName:"webgl",kernelFunc:cX};var uX="return tan(x);",pX=ft({opSnippet:uX}),e_={kernelName:"Tan",backendName:"webgl",kernelFunc:pX};var mX=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,fX=ft({opSnippet:mX}),r_={kernelName:Zn,backendName:"webgl",kernelFunc:fX};function hX(r){let{inputs:t,backend:e,attrs:o}=r,{tensor:n,indices:s,updates:i}=t,{}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=I.calculateShapes(i,s,n.shape),m=[p/c,c];if(p===0)return e.makeTensorInfo(n.shape,s.dtype);let f=ot({inputs:{x:s},backend:e,attrs:{shape:[l,a]}}),h=ot({inputs:{x:i},backend:e,attrs:{shape:[l,c]}}),g=ot({inputs:{x:n},backend:e,attrs:{shape:m}}),d=new Pi(l,a,f.shape.length,h.shape.length,u,m,!1,!0),x=e.runWebGLProgram(d,[h,f,g],g.dtype),b=ot({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(x),b}var o_={kernelName:Wf,backendName:"webgl",kernelFunc:hX};var ly=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[i]*e[i];this.outputShape=o,this.rank=o.length;let n=Tt(this.rank),s=dX(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function dX(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function hC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let l=e.readSync(n.dataId),c=n.dtype==="string"?l.map(m=>y.decodeString(m)):l,u=dt(n.shape,n.dtype,c),p=x$(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new ly(n.shape,s);return e.runWebGLProgram(i,[n],n.dtype)}var n_={kernelName:Ho,backendName:"webgl",kernelFunc:hC};var cy=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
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
     `}},uy=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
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
     `}};function Xa(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function s_(r){let t=1;for(;t<r;)t*=2;return t}function gX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o,a=z().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=z().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(e.shouldExecuteOnCPU([n])||u<a||s>l){let L=e.readSync(n.dataId),[B,W]=y$(L,c,n.dtype,s,i);return[e.makeTensorInfo(B.shape,B.dtype,B.values),e.makeTensorInfo(W.shape,W.dtype,W.values)]}if(s===0)return c[c.length-1]=0,[e.makeTensorInfo(c,n.dtype,[]),e.makeTensorInfo(c,"int32",[])];if(u===1)return[n,Cs({attrs:{shape:c,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),m=p!==null&&p.isPacked,f=m?e.unpackTensor(n):n,g=y.sizeFromShape(c)/u,d=ot({inputs:{x:f},attrs:{shape:[g,u]},backend:e});m&&Xa(e,f);let x=s_(s),b=s_(u),C=null,w=()=>C===null?[d,d]:[d,C],S=(L,B,W)=>{let H=w(),K=new cy(W),X=[[u],[C===null?1:0],[Number.NEGATIVE_INFINITY],[L],[B]],et=C;C=e.runWebGLProgram(K,H,"int32",X),Xa(e,et)};for(let L=1;L<x;L*=2){let B=L*2;for(let W=L;W>=1;W/=2)S(B,W,[g,b])}for(let L=b;L>x;L/=2){let B=w(),W=new uy([g,L/2]),K=[[u],[C===null?1:0],[x]],U=C;C=e.runWebGLProgram(W,B,"int32",K),Xa(e,U);let X=x/2,et=X*2;for(let Y=X;Y>=1;Y/=2)S(et,Y,C.shape)}let E=C;C=Vo({inputs:{x:C},backend:e,attrs:{begin:0,size:[g,s]}}),Xa(e,E);let A=aC({inputs:{x:d,indices:C},backend:e,attrs:{axis:1,batchDims:1}});Xa(e,d);let $=c.slice(0,-1);$.push(s),E=C,C=ot({inputs:{x:C},attrs:{shape:$},backend:e}),Xa(e,E);let _=A;return A=ot({inputs:{x:A},attrs:{shape:$},backend:e}),Xa(e,_),[A,C]}var i_={kernelName:_l,backendName:"webgl",kernelFunc:gX};var py=class{constructor(t,e,o,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=o==="nearest"?1:2,l;switch(n){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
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
        `}};function xX(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=o,[u,p,m,f]=n.shape,[h,g]=c??[p,m],d=[u,h,g,f],x=new py(p,m,i,a,l,d);return e.runWebGLProgram(x,[n,s],"float32")}var a_={kernelName:Ol,backendName:"webgl",kernelFunc:xX};function yX(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;pn(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=o.readSync(s.dataId),{outputValues:a,outputShape:l,indices:c}=b$(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var l_={kernelName:Ll,backendName:"webgl",kernelFunc:yX};function bX(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,l=n.shape[s],c=new Array(a-1),u=0;for(let g=0;g<a;g++)g!==s&&(c[u++]=i.shape[g]);let p=[],m=new Array(a).fill(0),f=i.shape.slice();f[s]=1;let h=new Array(l);for(let g=0;g<h.length;g++){m[s]=g;let d=Vo({inputs:{x:i},backend:e,attrs:{begin:m,size:f}}),x=ot({inputs:{x:d},backend:e,attrs:{shape:c}});h[g]=x,p.push(d)}return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var c_={kernelName:pi,backendName:"webgl",kernelFunc:bX};var my=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,i=t.numSegments,a=i*Math.ceil(s/o);this.outputShape=[n,a];let l="0.0",c="sumValue",u=Math.floor(o/4)*4,p=o%4,m=`
        sumValue += dot(values, segFilter);
    `,f="";s%o>0&&(f=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let h="";s%o>0&&(h=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${f}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${h}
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

          ${m}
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

          ${m}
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

          ${m}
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

          ${m}
        }
        setOutput(${c});
      }
    `}};function wX(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o,a=n.shape.length,l=[],c=0,u=I.getAxesPermutation([c],a),p=n;u!=null&&(p=se({inputs:{x:n},backend:e,attrs:{perm:u}}),l.push(p),c=I.getInnerMostAxes(1,a)[0]);let m=I.segment_util.computeOutShape(p.shape,c,i),f=y.sizeFromShape([p.shape[c]]),h=ot({inputs:{x:p},backend:e,attrs:{shape:[-1,f]}});l.push(h);let g=ia(n.dtype),d=(w,S,E,A,$)=>{let _=w.shape[0],L=w.shape[1],B=I.segment_util.segOpComputeOptimalWindowSize(L,$),W={windowSize:B,inSize:L,batchSize:_,numSegments:$},H=new my(W,S),K=e.compileAndRun(H,[w,E],A);if(l.push(K),K.shape[1]===$)return K;let U=fC({backend:e,attrs:{start:0,stop:$,step:1,dtype:"float32"}}),X=hC({inputs:{x:U},backend:e,attrs:{reps:[L/B]}});return l.push(U),l.push(X),d(K,S,X,A,$)},x=d(h,"unsortedSegmentSum",s,g,i),b=ot({inputs:{x},backend:e,attrs:{shape:m}}),C=b;if(u!=null){l.push(b);let w=I.getUndoAxesPermutation(u);C=se({inputs:{x:C},backend:e,attrs:{perm:w}})}return l.forEach(w=>e.disposeIntermediateTensorInfo(w)),C}var u_={kernelName:mi,backendName:"webgl",kernelFunc:wX};var CX=[K$,j$,X$,Y$,J$,Q$,tD,eD,nD,sD,iD,aD,lD,cD,uD,pD,mD,fD,hD,dD,gD,yD,bD,wD,CD,ND,kD,ED,L$,$D,RD,FD,_D,OD,LD,PD,zD,MD,BD,VD,UD,HD,KD,qD,jD,XD,YD,ZD,JD,QD,tR,eR,rR,oR,nR,sR,aR,lR,cR,uR,mR,fR,hR,dR,gR,xR,yR,bR,wR,O$,CR,DD,SR,IR,vR,P$,NR,TR,kR,ER,AR,$R,DR,RR,FR,_R,LR,PR,zR,MR,BR,VR,WR,HR,KR,qR,jR,XR,tF,B$,eF,rF,oF,nF,SD,sF,lF,cF,uF,pF,z$,mF,fF,hF,dF,gF,ID,YR,xF,yF,bF,G$,wF,CF,SF,IF,vF,NF,TF,kF,EF,AF,$F,DF,RF,FF,_F,OF,xD,QR,LF,PF,zF,MF,BF,VF,GF,WF,HF,KF,jF,XF,YF,ZF,JF,QF,t_,JR,U$,e_,r_,o_,n_,i_,a_,H$,l_,c_,u_,iF];for(let r of CX)th(r);function m_(r,t){if(!Array.isArray(r)||r.length!==5||r.some(e=>!Number.isFinite(e.probability)))throw Error("The model returned an invalid image classification.");return r.filter(e=>["Porn","Hentai",...t.includeSuggestive?["Sexy"]:[]].includes(e.className)).reduce((e,o)=>e+o.probability,0)>=t.threshold}function f_(r){let t={soft:0,strong:1,pixelate:2,cover:3};return[...r].sort((e,o)=>(t[o.style]??1)-(t[e.style]??1)||o.strength-e.strength)[0]||{style:"strong",strength:24}}function h_(r,t){return!r?.hosts?.length||r.hosts.some(e=>t===e||t.endsWith("."+e))}function vX(){let r=globalThis.browser||globalThis.chrome,t=["Drawing","Hentai","Neutral","Porn","Sexy"],e=new Map,o=new Map,n=new Set,s=[],i="",a=0,l=!1,c,u,p=!1,m=0,f=0,h=0,g=[],d={scanned:0,covered:0,unreadable:0,error:""},x=async P=>{let V=await r.runtime.sendMessage(P);if(V?.error)throw Error(V.error);return V},b=P=>Uint8Array.from(atob(P),V=>V.charCodeAt(0));async function C(P){let V=P.id+"/"+P.version+"/"+P.assets.map(G=>G.sha256).join(":");return e.has(V)||e.set(V,(async()=>{await ZC(),await uh("webgl").catch(()=>!1)||await uh("cpu");let G=await x({type:"plugin_model",id:P.id,version:P.version}),q=JSON.parse(new TextDecoder().decode(b(G.files["model.json"]))),Z=[],st=[];for(let vt of q.weightsManifest||[]){Z.push(...vt.weights);for(let Et of vt.paths){if(!G.files[Et])throw Error("A model weight file is missing.");st.push(b(G.files[Et]))}}let at=new Uint8Array(st.reduce((vt,Et)=>vt+Et.length,0)),mt=0;for(let vt of st)at.set(vt,mt),mt+=vt.length;let ht=await Ed({load:async()=>({modelTopology:q.modelTopology,weightSpecs:Z,weightData:at.buffer})});if(ht.outputs.length!==1||ht.outputs[0].shape.at(-1)!==5)throw ht.dispose(),Error("Use a five-class NSFWJS image model.");return ht})().catch(G=>{throw e.delete(V),G})),e.get(V)}async function w(P){let V=document.createElement("canvas");V.width=224,V.height=224;let G=V.getContext("2d",{willReadFrequently:!0});if(P.type==="image"&&P.node instanceof HTMLImageElement&&P.node.complete&&P.node.naturalWidth)try{return G.drawImage(P.node,0,0,224,224),G.getImageData(0,0,1,1),V}catch{V.width=224,V.height=224}let q;if(/^(data:|blob:)/.test(P.url))q=await(await fetch(P.url)).blob();else{let Z=await x({type:"plugin_image",url:P.url});q=new Blob([b(Z.data)],{type:Z.mime})}if(q.size>12*1024*1024)throw Error("This image is too large to scan.");try{let Z=await createImageBitmap(q);G.drawImage(Z,0,0,224,224),Z.close()}catch{let Z=URL.createObjectURL(q);try{let st=new Image;st.src=Z,await st.decode(),G.drawImage(st,0,0,224,224)}finally{URL.revokeObjectURL(Z)}}return V}async function S(P,V){let G=await C(V),q=M(()=>Ip.fromPixels(P,3).toFloat().div(255).reshape([1,224,224,3])),Z=G.predict(q);try{let st=await Z.data();if(st.length!==5)throw Error("This image model has an unsupported output.");return t.map((at,mt)=>({className:at,probability:st[mt]}))}finally{q.dispose(),Z.dispose()}}function E(){return f_(s.filter(P=>P.runtime==="nsfw-image-v1"))}function A(P,V,G,q="important"){let Z=P.node;P.original[V]||(P.original[V]={value:Z.style.getPropertyValue(V),priority:Z.style.getPropertyPriority(V)}),(Z.style.getPropertyValue(V)!==G||Z.style.getPropertyPriority(V)!==q)&&Z.style.setProperty(V,G,q),P.applied[V]=G}function $(P){for(let[V,G]of Object.entries(P.original))P.node.style.getPropertyValue(V)===P.applied[V]&&(G.value?P.node.style.setProperty(V,G.value,G.priority):P.node.style.removeProperty(V));P.original={},P.applied={},P.node.removeAttribute("data-lockin-image")}function _(P,V=!1,G){let q=E(),Z=Number(q.strength)||24,st=`${a}/${V?"pending":"covered"}/${q.style}/${Z}/${!!G}`;if(!(P.maskKey===st&&P.node.getAttribute("data-lockin-image")===(V?"pending":"covered")&&Object.entries(P.applied).every(([at,mt])=>P.node.style.getPropertyValue(at)===mt))){if(P.maskKey=st,P.node.setAttribute("data-lockin-image",V?"pending":"covered"),P.type==="background"){if(!G||q.style==="cover"){A(P,"background-image","linear-gradient(#171b18,#171b18)");return}let at=document.createElement("canvas");at.width=224,at.height=224;let mt=at.getContext("2d");if(q.style==="pixelate"){let ht=document.createElement("canvas");ht.width=ht.height=Math.max(3,Math.round(224/Z)),ht.getContext("2d").drawImage(G,0,0,ht.width,ht.height),mt.imageSmoothingEnabled=!1,mt.drawImage(ht,0,0,224,224)}else mt.filter=`blur(${q.style==="soft"?Z/2:Z}px)`,mt.drawImage(G,-Z,-Z,224+2*Z,224+2*Z);A(P,"background-image",`url("${at.toDataURL()}")`);return}if(q.style==="cover")A(P,"visibility","hidden");else if(A(P,"filter",`blur(${q.style==="soft"?Z/2:Z}px)`),q.style==="pixelate"&&G&&P.node instanceof HTMLImageElement){let at=document.createElement("canvas");at.width=at.height=Math.max(3,Math.round(224/Z)),at.getContext("2d").drawImage(G,0,0,at.width,at.height);let mt=document.createElement("canvas");mt.width=224,mt.height=Math.max(1,Math.round(224*(P.node.naturalHeight||224)/(P.node.naturalWidth||224)));let ht=mt.getContext("2d");ht.imageSmoothingEnabled=!1,ht.drawImage(at,0,0,mt.width,mt.height);let vt=mt.toDataURL();A(P,"content",`url("${vt}")`);let Et=new Image,Kt=a;Et.src=vt,Et.decode().then(()=>{Kt===a&&o.get(P.node)===P&&P.sensitive&&E().style==="pixelate"&&getComputedStyle(P.node).content.startsWith("url(")&&A(P,"filter","none")}).catch(()=>{})}}}function L(){clearTimeout(u),u=setTimeout(()=>{d.unreadable=[...o.values()].filter(P=>P.failed).length,d.covered=[...o.values()].filter(P=>P.sensitive).length,x({type:"plugin_report",report:{...d,pluginIds:s.map(P=>P.pluginId),active:s.length>0,imageActive:s.some(P=>P.runtime==="nsfw-image-v1"),categories:[...new Set(s.map(P=>P.categoryName))]}}).catch(()=>{})},350)}async function B(){if(!l){for(l=!0;g.length&&s.length;){let P=g.shift(),V=o.get(P),G=a;if(!(!V||!P.isConnected||V.processing)){V.processing=!0;try{let q=s.filter(at=>at.runtime==="nsfw-image-v1");if(q.some(at=>!at.package))throw Error("Install the assigned image plugin in LockIN.");let Z=await w(V),st=!1;for(let at of q)m_(await S(Z,at.package),at)&&(st=!0);if(G!==a||o.get(P)!==V)continue;d.scanned++,V.canvas=st?Z:null,V.sensitive=st,V.done=!0,st?(d.covered++,_(V,!1,Z)):($(V),P.setAttribute("data-lockin-image","safe"))}catch(q){G===a&&o.get(P)===V&&(d.unreadable++,d.error=String(q instanceof Error?q.message:q),V.failed=!0,_(V,!0))}finally{V.processing=!1,L()}await new Promise(q=>setTimeout(q,0))}}l=!1}}function W(P){if(P instanceof HTMLImageElement)return{url:P.currentSrc||P.src,type:"image"};if(P instanceof HTMLVideoElement&&P.poster)return{url:P.poster,type:"image"};if(P instanceof SVGImageElement)return{url:P.href.baseVal?new URL(P.href.baseVal,document.baseURI).href:"",type:"image"};let V=o.get(P);if(V?.type==="background"&&P.style.getPropertyValue("background-image")===V.applied["background-image"])return{url:V.url,type:"background"};let G=getComputedStyle(P).backgroundImage;if(G==="none")return null;let q=[...G.matchAll(/url\(["']?(.*?)["']?\)/g)].map(Z=>Z[1]);return q.length?{url:new URL(q[0],document.baseURI).href,type:"background",multiple:q.length>1}:null}function H(P){if(!s.some(Z=>Z.runtime==="nsfw-image-v1")||!(P instanceof HTMLElement)&&!(P instanceof SVGImageElement)||["SCRIPT","STYLE","LINK","META","SOURCE","NOSCRIPT"].includes(P.tagName))return;let V;try{V=W(P)}catch{return}if(!V?.url)return;let G=o.get(P);if(G&&G.url===V.url){G.sensitive?_(G,!1,G.canvas):G.done||_(G,!0);return}G&&$(G);let q={node:P,...V,original:{},applied:{},processing:!1,done:!1};if(o.set(P,q),_(q,!0),V.multiple){q.failed=!0,q.permanent=!0,d.unreadable++,d.error="A multi-layer background is kept covered.",L();return}g.push(P)}function K(P){let V=s.some(G=>G.runtime==="nsfw-image-v1");P instanceof Element&&V&&H(P);for(let G of P.querySelectorAll("*"))V&&H(G),G.shadowRoot&&Y(G.shadowRoot);for(let G of s.filter(q=>q.runtime==="page-rules-v1"&&q.package))for(let q of G.package.selectors||[])try{let Z=[...P.querySelectorAll(q)];P instanceof Element&&P.matches(q)&&Z.unshift(P);for(let st of Z){let at=o.get(st);at||(at={node:st,url:"page-rule",type:"rule",original:{},applied:{}},o.set(st,at)),A(at,"display","none")}}catch{d.error="A page plugin contains an unsupported selector.",L()}B()}let U=new Set;function X(P){if(!s.length)return;let V=P instanceof Event?P.target:P;if(V instanceof Element&&!["STYLE","LINK"].includes(V.tagName))U.add(V);else if(V instanceof Document||V instanceof ShadowRoot)U.add(V);else for(let G of n)U.add(G);c||(c=setTimeout(()=>{c=null;let G=[...U];if(U.clear(),s.length)for(let q of G)(!(q instanceof Element)||q.isConnected)&&K(q)},80))}let et='html:not([data-lockin-filter-ready]) img,html:not([data-lockin-filter-ready]) video[poster],html:not([data-lockin-filter-ready]) svg image{visibility:hidden!important}html[data-lockin-image-active] img:not([data-lockin-image="safe"]),html[data-lockin-image-active] video[poster]:not([data-lockin-image="safe"]),html[data-lockin-image-active] svg image:not([data-lockin-image="safe"]){filter:blur(var(--lockin-image-blur,24px))!important}:host-context(html[data-lockin-image-active]) img:not([data-lockin-image="safe"]){filter:blur(24px)!important}';function Y(P){if(n.has(P))return;n.add(P);let V=document.createElement("style");V.textContent=et,P instanceof Document?(P.head||P.documentElement)?.append(V):P.append(V),new MutationObserver(q=>{for(let Z of q)if(Z.type==="attributes")X(Z.target);else if(Z.target instanceof HTMLStyleElement)X(P);else for(let st of Z.addedNodes)st instanceof Element&&X(st)}).observe(P,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["src","srcset","poster","href","style","class"]}),P.addEventListener("load",X,!0),s.length&&K(P)}function rt(P){document.documentElement?.setAttribute("data-lockin-filter-ready","true"),P=P.filter(q=>h_(q.package,location.hostname));let V=JSON.stringify(P);if(V===i)return;i=V,a++;for(let q of o.values())$(q);o.clear(),g.length=0,s=P;let G=s.some(q=>q.runtime==="nsfw-image-v1");if(document.documentElement?.toggleAttribute("data-lockin-image-active",G),document.documentElement?.style.setProperty("--lockin-image-blur",`${E().strength||24}px`),d={scanned:0,covered:0,unreadable:0,error:""},!s.length){for(let q of e.values())q.then(Z=>Z.dispose()).catch(()=>{});e.clear()}if(document.documentElement?.removeAttribute("data-lockin-bootstrap"),s.length)for(let q of n)K(q);L()}async function nt(){let P=s.filter(V=>V.endsAt>Date.now());if(P.length!==s.length&&rt(P),!p){p=!0;try{let V=await x({type:"plugin_config"});if(rt(V.configs||[]),V.connected&&Date.now()-m>5e3){m=Date.now();for(let[G,q]of o)q.failed&&!q.permanent&&($(q),o.delete(G),H(G));B()}if(s.length&&Date.now()-h>5e3){h=Date.now();for(let G of n)X(G)}Date.now()-f>5e3&&(f=Date.now(),L())}catch{s.length||document.documentElement?.setAttribute("data-lockin-filter-ready","true")}finally{p=!1}}}Y(document),r.storage.onChanged.addListener((P,V)=>{V==="local"&&P.snapshot&&nt()}),setInterval(()=>{nt();for(let[P,V]of o)P.isConnected||($(V),o.delete(P))},1e3),nt(),r.runtime.onMessage.addListener((P,V,G)=>{if(P.type==="plugin_ping")return G({alive:!0}),!1})}if(!globalThis.__lockinContentActive){globalThis.__lockinContentActive=!0;try{vX()}catch(r){globalThis.__lockinContentActive=!1,document.documentElement?.setAttribute("data-lockin-filter-ready","true"),console.error("LockIN image plugin could not start",r)}}})();
