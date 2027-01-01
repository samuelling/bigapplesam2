const E=require('./lib')(['newWorld','history','eraC','full','fdate'],19);const W=E.newWorld(+process.argv[2]||7,1);const t0=Date.now();for(const y of E.history(W));
console.log('ms',Date.now()-t0,'people',W.P.length,'events',W.E.length);
const nm=i=>{const p=W.P[i];return p?E.full(p)+(p.star>9?'*':''):'?'};
for(const s of W.saga){console.log('\n== '+s.k+' — '+s.title,JSON.stringify(s.x).slice(0,140));for(const i of s.ev){const e=W.E[i];console.log('  ',Math.floor(e.t),e.ty+(e.s?' [secret]':''),Object.entries(e.r).map(([k,v])=>k+':'+(Array.isArray(v)?v.length+' people':nm(v))).join(', '),JSON.stringify(e.x).slice(0,70))}}
const top=W.P.filter(Boolean).sort((a,b)=>b.star-a.star).slice(0,16);console.log('\nmost entangled:',top.map(p=>E.full(p)+' '+Math.floor(p.b)+'-'+Math.floor(p.d)+' ★'+Math.round(p.star)+' ['+(p.sgs||[]).map(i=>W.saga[i].k)+']').join('\n   '));
