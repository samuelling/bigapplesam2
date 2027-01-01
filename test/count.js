const E=require('./lib')(['newWorld','history','eraC'],19);const W=E.newWorld(+process.argv[2]||7,1);for(const y of E.history(W));
const c={};for(const e of W.E)if(e){const k=e.ty;c[k]=c[k]||{n:0};c[k].n++;const q=E.eraC(W,e.t);c[k][q]=(c[k][q]||0)+1}
for(const k of Object.keys(c).sort((a,b)=>c[b].n-c[a].n))console.log(k.padEnd(14),JSON.stringify(c[k]));
console.log('hidden now',W.lots.reduce((a,l)=>a+l.hid.length,0),'objects',W.O.length-1,'gone',W.O.filter(o=>o&&o.gone).length,'echoes',(W.echo||[]).length,'secrets never out',W.E.filter(e=>e&&e.s&&!e.pub).length,'of',W.E.filter(e=>e&&e.s).length);
