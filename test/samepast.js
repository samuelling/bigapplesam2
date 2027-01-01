// the futures must share one past: every event up to the end of the city has to be identical
const E=require('./lib')(['newWorld','history','PATHS'],39);const seed=+process.argv[2]||7;let base=null,bad=0;
for(const path of Object.keys(E.PATHS)){const W=E.newWorld(seed,1,null,{path});for(const y of E.history(W));const T=W.EB[5];const sig=W.E.filter(e=>e&&e.t<T-1).sort((a,b)=>a.t-b.t||a.id-b.id).map(e=>e.ty+e.t.toFixed(3)+JSON.stringify(e.r)).join('|');
if(base===null)base=sig;let i=0;while(i<sig.length&&sig[i]===base[i])i++;const ok=sig===base;if(!ok)bad++;console.log(path.padEnd(10),W.town,'branch at',T,'events before',sig.split('|').length,ok?'same past':'DIFFERS at '+sig.slice(Math.max(0,i-60),i+80))}
process.exitCode=bad?1:0;
