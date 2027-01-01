// the futures must share one past: every event, birth, home and job up to the day the futures part has to be identical
//   node test/samepast.js 5,7,12
const E=require('./lib')(['newWorld','annals','PATHS','nameAt'],39);let bad=0;
for(const seed of(process.argv[2]||'7').split(','))for(const path of Object.keys(E.PATHS)){const W=E.newWorld(+seed,1,null,{path});for(const y of E.annals(W));const T=W.EB[5];
  const sig=W.E.filter(e=>e&&e.t<T).sort((a,b)=>a.t-b.t||a.id-b.id).map(e=>e.ty+e.t.toFixed(4)+JSON.stringify(e.r)).concat(W.P.filter(p=>p&&p.b<T&&!(p.arr>=T)).map(p=>'P'+[p.id,E.nameAt(W,p,Math.min(T,p.d)-.001),p.g,p.b.toFixed(3),p.d<T?p.d.toFixed(3):'',p.arr<T?p.arr:''].join()+p.homes.filter(h=>h[1]<T).map(h=>h[0]+'@'+h[1].toFixed(3)+(h[2]<T?'-'+h[2].toFixed(3):''))+(p.jobs||[]).filter(j=>(j.t||j[1]||0)<T).map(j=>JSON.stringify([j.k||j[0],j.t||j[1]]))));
  if(path===Object.keys(E.PATHS)[0])globalThis.base=sig;let i=0;while(i<sig.length&&sig[i]===base[i])i++;const ok=i===sig.length&&i===base.length;if(!ok)bad++;
  console.log(seed.padEnd(6),path.padEnd(10),W.town.padEnd(14),'parts in',T,String(sig.length).padStart(6),'things before that',ok?'same past':'DIFFERS: '+String(base[i]).slice(0,110)+'  |  '+String(sig[i]).slice(0,110))}
process.exitCode=bad?1:0;
