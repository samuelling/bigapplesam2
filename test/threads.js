// prints the plot of every thread for a few seeds, to compare them
const E=require('./lib')(['newWorld','history','eraC','full','eraK'],11);for(const seed of process.argv.slice(2).map(Number)){const W=E.newWorld(seed,1);const t0=Date.now();for(const y of E.history(W));
console.log(`\n######## seed ${seed}  ${W.town}  ${Date.now()-t0}ms  ${W.P.length} people ${W.E.length} events`);
for(const s of W.saga)if(!['sam','again','dogs','cake','joke','saying','watch','rhyme','deer','tree'].includes(s.fam))console.log(' '+s.k.padEnd(10),s.title.slice(0,46).padEnd(47),s.ev.map(i=>Math.floor(W.E[i].t)+' '+W.E[i].ty+(W.E[i].x.k!==undefined?'.'+W.E[i].x.k:'')).join(' → '))}
