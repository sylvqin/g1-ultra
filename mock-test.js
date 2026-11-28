const vm = require('vm');
const src = require('fs').readFileSync('g1.js','utf8');
function run(body){
  let done;
  const ctx = { $request:{url:'https://one.google.com/x'}, $response:{body}, $done:(o)=>{done=o}, console };
  vm.createContext(ctx); vm.runInContext(src, ctx); return done;
}
const b = JSON.stringify({products:[{id:'g1.ios.20tb.m.v2',p:1},{id:'g1.ios.30tb.ai.pro.m',p:2},{id:'g1.ios.2tb.m',p:3}]});
const out = run(b);
console.log('hits body:', out.body);
console.log('no-hit returns {}:', JSON.stringify(run('{"a":1}')));
