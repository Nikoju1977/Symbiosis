/* SYMBIOSIS — original bounded generative geometry, no dependencies. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Living=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const chapters=Object.freeze([
{title:'I · Le néant',poem:'Avant la forme, le silence.',scene:'sphere',stress:.35},
{title:'II · L’apparition',poem:'Une forme émerge de presque rien.',scene:'genesis',stress:.12},
{title:'III · La croissance',poem:'Chaque branche se souvient.',scene:'tree',stress:.08},
{title:'IV · La symbiose',poem:'Nous existons par nos liens.',scene:'network',stress:.16},
{title:'V · L’effondrement',poem:'L’équilibre n’est jamais acquis.',scene:'morph',stress:.84},
{title:'VI · La renaissance',poem:'Le vivant recommence autrement.',scene:'infinity',stress:.04}
].map(Object.freeze));
function chapterAt(seconds){const t=Number.isFinite(seconds)?Math.max(0,seconds):0;return Math.floor((t%1800)/300)}
function phyllotaxis(count=180){count=Math.max(1,Math.min(240,Math.floor(count)||1));const a=Math.PI*(3-Math.sqrt(5));return Array.from({length:count},(_,i)=>{const r=Math.sqrt((i+.5)/count),angle=i*a;return [r*Math.cos(angle),r*Math.sin(angle)]})}
function morphogenesis(rng,size=36,steps=96){size=Math.max(12,Math.min(48,Math.floor(size)||36));steps=Math.max(0,Math.min(160,Math.floor(steps)||0));const n=size*size;let a=new Float32Array(n).fill(1),b=new Float32Array(n),aa=new Float32Array(n),bb=new Float32Array(n);for(let k=0;k<8;k++){const x=3+Math.floor(rng()*(size-6)),y=3+Math.floor(rng()*(size-6));for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){const i=(y+dy)*size+x+dx;a[i]=.5;b[i]=.25+rng()*.15}}
for(let t=0;t<steps;t++){for(let y=0;y<size;y++)for(let x=0;x<size;x++){const i=y*size+x,l=y*size+(x+size-1)%size,r=y*size+(x+1)%size,u=((y+size-1)%size)*size+x,d=((y+1)%size)*size+x;const A=a[i],B=b[i],reaction=A*B*B,la=(a[l]+a[r]+a[u]+a[d])/4-A,lb=(b[l]+b[r]+b[u]+b[d])/4-B;aa[i]=Math.max(0,Math.min(1,A+.8*la-reaction+.036*(1-A)));bb[i]=Math.max(0,Math.min(1,B+.4*lb+reaction-(.036+.06)*B))}[a,aa]=[aa,a];[b,bb]=[bb,b]}
return {size,values:b}}
// Stateless variations: no growing collection of scenes or persistent timer.
function variation(seed,seconds){const t=Number.isFinite(seconds)?Math.max(0,seconds):0,cycle=Math.min(Number.MAX_SAFE_INTEGER,Math.floor(t/1800)),chapter=chapterAt(t);let h=2166136261;const key=String(seed).slice(0,128)+':'+cycle+':'+chapter;for(let i=0;i<key.length;i++)h=Math.imul(h^key.charCodeAt(i),16777619)>>>0;function next(){h=(Math.imul(h,1664525)+1013904223)>>>0;return h/4294967296}return {cycle,chapter,geometrySeed:String(seed).slice(0,128)+':cycle:'+cycle,rotation:(next()-.5)*.24,scale:.91+next()*.18,hue:Math.round((next()-.5)*18),transpose:Math.floor(next()*5)-2,stress:(next()-.5)*.12,tempo:.8+next()*.4}}
// Artistic analogies across scales, not a physical model or literal magnification.
const scaleNames=Object.freeze(['Cellule','Tissu','Végétal','Constellation','Galaxie']);
function scaleAtlas(count=180){count=Math.max(1,Math.min(180,Math.floor(count)||1));const frames=Array.from({length:5},()=>new Float32Array(count*2));const golden=Math.PI*(3-Math.sqrt(5));for(let i=0;i<count;i++){const u=(i+.5)/count,a=i*golden,r=Math.sqrt(u),arm=i%3,branch=i%5;const xy=[[Math.cos(a)*(.65+.22*r),Math.sin(a)*(.65+.22*r)],[.48*Math.cos(branch*2*Math.PI/5)+.28*r*Math.cos(a),.48*Math.sin(branch*2*Math.PI/5)+.28*r*Math.sin(a)],[r*Math.cos(a),r*Math.sin(a)],[r*Math.cos(a)*(.7+.3*Math.sin(i*3.1)),r*Math.sin(a)*(.7+.3*Math.sin(i*3.1))],[r*Math.cos(arm*2*Math.PI/3+u*5.2+.22*Math.sin(a)),r*Math.sin(arm*2*Math.PI/3+u*5.2+.22*Math.sin(a))]];for(let k=0;k<5;k++){frames[k][i*2]=xy[k][0];frames[k][i*2+1]=xy[k][1]}}return frames}
function scaleJourney(seconds){const t=Number.isFinite(seconds)?Math.max(0,seconds):0,p=(t%240)/30,k=Math.floor(p),f=p-k,a=k<=4?k:8-k,b=k<4?k+1:7-k;const mix=f*f*(3-2*f);return {a,b,mix,zoom:1+.16*Math.sin(Math.PI*mix),label:scaleNames[mix<.5?a:b]}}
return {chapters,chapterAt,phyllotaxis,morphogenesis,variation,scaleAtlas,scaleJourney};
});
