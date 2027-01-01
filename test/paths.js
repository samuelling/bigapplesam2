// every future, every pace: does it run, and what shape does it have?
const E=require('./lib')(['newWorld','history','eraC','eraK','full','PATHS','PACES','can'],11);let bad=0;
for(const path of Object.keys(E.PATHS))for(const pace of process.argv[2]?[process.argv[2]]:['steady','sudden']){const seed=100+Object.keys(E.PATHS).indexOf(path)*7;const t0=Date.now();try{const W=E.newWorld(seed,1,null,{path,pace});const pop={};for(const y of E.history(W)){}
for(const k of[1,2,3,4,5,6,7])pop[W.EK[k]]=W.bld[Math.min(W.bld.length-1,Math.floor((W.EB[k]+W.EB[k+1])/2)-1584)];console.log(path.padEnd(10),pace.padEnd(7),W.EB.slice(1).join(' '),'|',Date.now()-t0+'ms',W.P.length,'people',W.E.length,'events |',JSON.stringify(pop),'| pubs',Object.keys(W.pubs).length,'| lives of Sam',W.sams?W.sams.length:'-')}catch(e){bad++;console.log(path,pace,'FAILED',e.stack.split('\n').slice(0,4).join('\n'))}}
process.exitCode=bad?1:0;
