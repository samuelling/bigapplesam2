// the forest comes back and something else is founded in it: run two or three cycles and see what carries over
const E=require('./lib')(['newWorld','history','leftovers','nextSeed','capt','plain','full','pageOf','setG:(w,t,a)=>{G=w;T=t;AHEAD=a}'],59);
const[,,seed='5',path='neon',n='3']=process.argv;let W=null,prev=null,s=+seed;for(let c=1;c<=+n;c++){const t0=Date.now();W=E.newWorld(s,c,prev,c===1?{path}:{});for(const y of E.history(W));const L=E.leftovers(W);
 console.log(`\ncycle ${c} seed ${s} ${W.path} ${W.pace} town ${W.town} years ${W.EB.map(Math.round).join(' ')} people ${W.P.length} ms ${Date.now()-t0}`);
 if(prev){const R=W.E.filter(e=>e&&e.ty==='relic');console.log(' relics found:',R.length);for(const e of R.slice(0,7))console.log('  ',Math.floor(e.t),E.plain(E.capt(W,e)))}
 console.log(' leaves behind:',JSON.stringify(L).slice(0,420));E.setG(W,W.EB[9]-1,0);for(const id of['desk','tree','sam','n'+Math.floor(W.EB[1]+30),'yard'])E.pageOf(W,id);prev=L;s=E.nextSeed(s)}
