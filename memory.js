/* SYMBIOSIS — anonymous bounded ecological memory. Original local module. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.EcoMemory=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const SIZE=12,LIMIT=1000000,MAX=255;
function empty(){return {schema:1,care:0,pressure:0,cells:Array(SIZE*SIZE).fill(0)}}
function validCount(n,max){return Number.isSafeInteger(n)&&n>=0&&n<=max}
function validate(value){if(!value||value.schema!==1||!validCount(value.care,LIMIT)||!validCount(value.pressure,LIMIT)||!Array.isArray(value.cells)||value.cells.length!==SIZE*SIZE||!value.cells.every(v=>Number.isSafeInteger(v)&&v>=-MAX&&v<=MAX))throw Error('Mémoire incompatible');return {schema:1,care:value.care,pressure:value.pressure,cells:value.cells.slice()}}
function record(m,kind,x=.5,y=.5){if(!['care','pressure'].includes(kind)||!Number.isFinite(x)||!Number.isFinite(y))return false;const i=Math.min(SIZE-1,Math.max(0,Math.floor(x*SIZE))),j=Math.min(SIZE-1,Math.max(0,Math.floor(y*SIZE))),k=j*SIZE+i,d=kind==='care'?1:-1;m[kind]=Math.min(LIMIT,m[kind]+1);m.cells[k]=Math.max(-MAX,Math.min(MAX,m.cells[k]+d));return true}
function summary(m){const total=m.care+m.pressure;return {total,balance:total?(m.care-m.pressure)/total:0,active:m.cells.filter(v=>v!==0).length}}
// Derive a compact artistic phenotype only when memory changes.
function phenotype(m){const {total,balance,active}=summary(m);let weight=0,x=0,y=0;for(let i=0;i<m.cells.length;i++){const a=Math.abs(m.cells[i]);weight+=a;x+=a*((i%SIZE+.5)/SIZE-.5);y+=a*((Math.floor(i/SIZE)+.5)/SIZE-.5)}const maturity=Math.min(1,Math.log1p(total)/Math.log(1001));return {maturity,bias:balance*maturity,diversity:active/(SIZE*SIZE),x:weight?x/weight:0,y:weight?y/weight:0};}
return {SIZE,LIMIT,empty,validate,record,summary,phenotype};
});
