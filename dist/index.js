"use strict";var o=function(e,r){return function(){try{return r||e((r={exports:{}}).exports,r),r.exports}catch(i){throw (r=0, i)}};};var f=o(function(F,c){
var s=require('@stdlib/math-base-special-abs/dist'),_=require('@stdlib/strided-base-reinterpret-complex128/dist');function b(e,r,i,R){var t,n,v,a,q,x,u;if(e<1)return-1;if(v=0,e===1)return v;for(t=_(r,0),q=i*2,a=R*2,n=s(t[a])+s(t[a+1]),a+=q,u=1;u<e;u++)x=s(t[a])+s(t[a+1]),x>n&&(v=u,n=x),a+=q;return v}c.exports=b
});var p=o(function(G,d){
var w=require('@stdlib/strided-base-stride2offset/dist'),E=f();function O(e,r,i){return E(e,r,i,w(e,i))}d.exports=O
});var j=o(function(H,z){
var g=require('@stdlib/utils-define-nonenumerable-read-only-property/dist'),y=p(),h=f();g(y,"ndarray",h);z.exports=y
});var k=require("path").join,A=require('@stdlib/utils-try-require/dist'),B=require('@stdlib/assert-is-error/dist'),C=j(),m,l=A(k(__dirname,"./native.js"));B(l)?m=C:m=l;module.exports=m;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
