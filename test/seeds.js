// are two valleys two different histories? threads, turning points and plain sentences compared, with the names taken out
const E=require('./lib')(['newWorld','history','capt','plain','full'],59);
const seeds=(process.argv[2]||'5,7,12,21,3,1999,88,404').split(',').map(Number),show=process.argv[3]!=='q';const R=[];
for(const s of seeds){const W=E.newWorld(s,1,null,{path:'neon',pace:'steady'});for(const y of E.history(W));const names=new Set();for(const p of W.P)if(p)for(const w of E.full(p).split(/[ -]/))names.add(w);
 const mask=t=>t.split(/(\W+)/).map(w=>names.has(w)||w===W.town?'#':w).join('').replace(/\d+/g,'0');
 const sg=W.saga.filter(g=>g.ev&&g.ev.length);const titles=sg.map(g=>g.title||g.fam);const big=W.E.filter(e=>e&&(e.w||0)>=7).sort((a,b)=>a.t-b.t);
 const lines=new Set(big.map(e=>mask(E.plain(E.capt(W,e)))));R.push({s,W,fam:new Set(sg.map(g=>g.fam)),titles,lines,big,sig:big.map(e=>e.ty+'@'+Math.round(e.t))});
 if(show){console.log(`\n=== seed ${s}: ${W.town}, ${W.P.length} people, ${sg.length} threads`);console.log('threads: '+titles.join(' | '));const step=Math.max(1,Math.floor(big.length/14));for(let i=0;i<big.length;i+=step)console.log('  '+Math.floor(big[i].t)+' '+E.plain(E.capt(W,big[i])).slice(0,170))}}
const J=(a,b)=>{let n=0;for(const x of a)if(b.has(x))n++;return n/(a.size+b.size-n)};
console.log('\nshared between pairs of valleys (0 = nothing in common, 1 = the same):');let T=[0,0,0],n=0;for(let i=0;i<R.length;i++)for(let j=i+1;j<R.length;j++){T[0]+=J(R[i].fam,R[j].fam);T[1]+=J(new Set(R[i].titles),new Set(R[j].titles));T[2]+=J(R[i].lines,R[j].lines);n++}
console.log(' kinds of thread',(T[0]/n).toFixed(2),' thread titles',(T[1]/n).toFixed(2),' big-event sentences, names masked',(T[2]/n).toFixed(3));
