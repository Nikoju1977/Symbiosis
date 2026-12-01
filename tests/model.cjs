const fs=require('node:fs'), assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const js=html.match(/<script>([\s\S]*?)<\/script>/)[1];
new Function(js);
const advance=js.match(/function advance\(dt\)\{[^\n]+/)[0];
const result=new Function("const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));const state={v:.55,water:.65,stress:.18,eco:true,paused:false,phase:0,t:0,care:0};"+advance+";for(let i=0;i<200;i++)advance(.1);const balanced=state.v;state.stress=1;state.water=0;for(let i=0;i<200;i++)advance(.1);const damaged=state.v,phase=state.phase;state.stress=0;state.water=1;state.care=1;for(let i=0;i<200;i++)advance(.1);return {balanced,damaged,phase,recovered:state.v}")();
assert.ok(result.balanced>.5);assert.ok(result.damaged<.25);assert.equal(result.phase,2);assert.ok(result.recovered>.8);console.log(result);

const Alea=require('../vendor/alea.js');const a=Alea('symbiosis'),b=Alea('symbiosis');for(let i=0;i<1000;i++){const value=a();assert.equal(value,b());assert.ok(value>=0&&value<1)}
const parts=[js.match(/let seed='symbiosis-2027'[^\n]+/)[0],js.match(/function makePoints\(\)\{[^\n]+/)[0],js.match(/function makeBotanical\(\)\{[^\n]+/)[0]].join('\n');
const graph=new Function('Alea','let points=[];'+parts+';makePoints();makeBotanical();return {nodes:points.length,branches:botanical.length,valid:points.every((p,i)=>i===0?p.parent===-1:p.parent>=0&&p.parent<i),finite:botanical.every(b=>[b.x,b.y,b.nx,b.ny].every(Number.isFinite))}')(Alea);assert.deepEqual(graph,{nodes:180,branches:155,valid:true,finite:true});console.log(graph);

const Living=require('../living.js');
assert.deepEqual([0,300,600,900,1200,1500,1800].map(Living.chapterAt),[0,1,2,3,4,5,0]);
const spiral=Living.phyllotaxis();assert.equal(spiral.length,180);assert.ok(spiral.every(([x,y])=>Number.isFinite(x)&&Number.isFinite(y)&&Math.hypot(x,y)<=1));
const m1=Living.morphogenesis(Alea('test')),m2=Living.morphogenesis(Alea('test'));assert.equal(m1.values.length,1296);assert.deepEqual(m1.values,m2.values);assert.ok(m1.values.every(v=>Number.isFinite(v)&&v>=0&&v<=1));assert.ok(m1.values.some(v=>v>.06));
console.log('Living geometry and chapter cycle passed');

const Score=require('../score.js');for(let ch=0;ch<6;ch++)for(let t=0;t<1800;t+=13){const p=Score.plan(.7,.3,ch,t);assert.equal(p.frequencies.length,4);assert.ok(p.frequencies.every(f=>Number.isFinite(f)&&f>0&&f<500));assert.ok(p.level>=0&&p.level<=.14);assert.deepEqual(p,Score.plan(.7,.3,ch,t));}assert.equal(Score.plan(.5,.2,0,0).level,0);assert.ok(Score.plan(.5,.2,3,100).level>0);console.log('Score: 834 deterministic musical states passed');

const Memory=require('../memory.js');const mem=Memory.empty();assert.equal(mem.cells.length,144);assert.equal(Memory.summary(mem).total,0);for(let i=0;i<1000;i++)Memory.record(mem,'care',.2,.3);assert.equal(mem.care,1000);assert.equal(Math.max(...mem.cells),255);assert.equal(Memory.summary(mem).active,1);Memory.record(mem,'pressure',.9,.9);assert.equal(mem.pressure,1);assert.equal(Memory.summary(mem).active,2);assert.equal(Memory.record(mem,'care',NaN,0),false);assert.deepEqual(Memory.validate(JSON.parse(JSON.stringify(mem))),mem);assert.ok(Memory.validate(mem).cells!==mem.cells);for(const invalid of [null,{...mem,schema:2},{...mem,care:-1},{...mem,cells:[0]},{...mem,cells:Array(144).fill(256)}]){let failed=false;try{Memory.validate(invalid)}catch{failed=true}assert.ok(failed)}console.log('Ecological memory: bounds, validation and roundtrip passed');

const clean=Memory.phenotype(Memory.empty());assert.deepEqual(clean,{maturity:0,bias:0,diversity:0,x:0,y:0});const positive=Memory.empty(),negative=Memory.empty();for(let i=0;i<1000;i++){Memory.record(positive,'care',.9,.2);Memory.record(negative,'pressure',.1,.8)}const pp=Memory.phenotype(positive),nn=Memory.phenotype(negative);assert.equal(pp.maturity,1);assert.equal(pp.bias,1);assert.equal(nn.bias,-1);assert.ok(pp.x>0&&pp.y<0&&nn.x<0&&nn.y>0);assert.deepEqual(Memory.phenotype(Memory.validate(JSON.parse(JSON.stringify(positive)))),pp);assert.ok(Score.plan(.7,.3,2,100,pp).frequencies[2]>Score.plan(.7,.3,2,100,nn).frequencies[2]);assert.ok(Score.plan(.7,.3,2,100,pp).cutoff>Score.plan(.7,.3,2,100,nn).cutoff);console.log('Evolution: memory phenotype and harmonic response passed');
