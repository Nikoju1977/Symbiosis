/* Local exhibition instrumentation. CPU-side timings, not electrical measurements. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.Exhibit=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
function smooth(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function fade(seconds,duration=8){const t=((seconds%300)+300)%300;return Math.min(smooth(t/duration),smooth((300-t)/duration))}
function create(){let frames=0,pixels=0,ms=0,peak=0;return {record(duration,area){if(!Number.isFinite(duration)||duration<0||!Number.isFinite(area)||area<0)return;frames++;pixels+=area;ms+=duration;peak=Math.max(peak,duration)},snapshot(){return {frames,pixels,drawMs:Math.round(ms*100)/100,meanMs:frames?Math.round(ms/frames*100)/100:0,peakMs:Math.round(peak*100)/100}},reset(){frames=pixels=ms=peak=0}}}
function nextCadence(current,limit,mean,streak){const rates=[1,6,12,24].filter(x=>x<=limit);if(!rates.length)return 0;let i=Math.max(0,rates.indexOf(current));if(mean>1000/current*.35&&streak>=3)i=Math.max(0,i-1);else if(streak<=-12&&mean<1000/current*.1)i=Math.min(rates.length-1,i+1);return rates[i]}
return {fade,create,nextCadence};
});
