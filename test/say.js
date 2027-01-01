// every event in a cycle, said by everyone who could say something about it: looks for holes in the text
const E=require('./lib')(['newWorld','annals','TX','linesFor','speak','capt','plain','med','full','PATHS','choose','fill','hx','mk'],39);
const[,,seed0='7',path='neon',show='']=process.argv;const bad={},miss={},seen=new Set();let n=0;
for(const seed of seed0.split(',')){const W=E.newWorld(+seed,1,null,{path});for(const y of E.annals(W));
for(const e of W.E){if(!e)continue;if(!E.TX[e.ty]){miss[e.ty]=(miss[e.ty]||0)+1;continue}
 const out=[];const tr=(who,s)=>{if(s==null)return;n++;s=E.plain(s);out.push([who,s]);if(/undefined|NaN|\[object|[{}\[\]]|\?>|null|  |(?<!\.)\.\.[^.]|,,| ,|@|~|\bsomebody's somebody|\ba a |\bthe the |, \.|’/.test(s)){const k=e.ty+'/'+who;(bad[k]=bad[k]||new Set()).add(s.slice(0,230))}};
 tr('s',E.capt(W,e));const r=E.mk(E.hx(e.id,99));
 const roles=Object.keys(e.r).filter(k=>!Array.isArray(e.r[k])&&e.r[k]);for(const k of roles){const me=W.P[e.r[k]];tr(k,E.speak({W,e,me,t:e.t+.01,m:E.med(W,e.t),r,said:new Set()},k))}
 for(const k of['w','n','doc','g','all'])if(!e.s||k==='g'||k==='doc')tr(k,E.speak({W,e,me:k==='w'||k==='g'?W.P[W.E.length%W.P.length]||W.P[1]:null,t:e.t+.01,m:E.med(W,e.t),r,said:new Set()},k==='g'||k==='w'||k==='n'||k==='doc'||k==='all'?k:k));
 const inThread=e.sg!==undefined&&W.saga[e.sg];if(show==='threads'&&inThread||show&&show===e.ty||show&&inThread&&W.saga[e.sg].fam===show){const key=show==='threads'?e.ty+JSON.stringify(e.x.k||e.x.v||''):Math.random();if(!seen.has(key)){seen.add(key);console.log(`\n${Math.floor(e.t)} ${e.ty} ${inThread?'['+W.saga[e.sg].title+']':''}`);for(const[w,s]of out)console.log('   '+w.padEnd(4)+s)}}}}
console.log('\n',n,'lines; types without text:',JSON.stringify(miss));for(const k in bad)console.log('BAD',k,[...bad[k]].slice(0,2).join('\n      '));
