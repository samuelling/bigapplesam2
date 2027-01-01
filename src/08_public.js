/* ---------- things that happen to everybody at once ----------
   Each is one event with a list of the dead, somebody who saved people and usually somebody who
   didn't; dozens of people write about the same night from different windows. */
const PUBN={wolves:'the wolf winter',sickness:'the sickness',flood:'the flood',pox:'the smallpox year',war1:'the war in the south',fire:'the great fire',riot:'the bread riot',comet:'the comet',cholera:'the cholera',war2:'the river war',millfire:'the mill fire',strike:'the long strike',crash:'the crash',flu:'the influenza',war3:'the long war',blackout:'the blackout',blizzard:'the blizzard',
  hush:'the quiet spring',flood2:'the big water',heat:'the week of the heat',outage:'the outage',incorporated:'Incorporation Day',rain:'the black rain',debt:'the debt riots',ghoststrike:'the ghost strike',liftfall:'the lift fall',quiet:'the Quiet',firesummer:'the fire summer',books:'the winter of books',lastlift:'the last elevator',wolves2:'the return of the wolves',
  murrain:'the murrain',cold1:'the year without a summer',lights:'the night of the lights',frostfair:'the frost fair',elephant:'the elephant',hedgewar:'the hedge war',balloon:'the balloon',rats:'the year of the rats',bigshow:'the night they turned the lights on',smog:'the fog',garbage:'the garbage summer',moonwalk:'the night of the moon',parade:'the parade',
  bees:'the summer without bees',voice:'the day they all said it',faces:'the day of the wrong faces',newsky:'the new sky',market:'the first market',storm:'the storm they were ready for',longmeeting:'the nine-day meeting',forgiving:'the Forgiving',fruit:'the great glut',boredom:'the boredom',takedown:'the taking down of the Tower',bigplanting:'the big planting',lastmeeting:'the last meeting',
  whale:'the whale in the avenue',surge:'the surge',regatta:'the first regatta',saltyear:'the salt year',lowwater:'the low water',fever3:'the marsh fever',lastboat:'the last boat',perfectday:'the perfect day',kindness:'the recall of unkindness',lastvote:'the last vote',recall:'the recall',oldfilm:'the night of the old film',lights2:'the night the lights came on',bakery2:'the bakery that kept baking',fair:'the Fair',bigsell:'the offer',
  opening:'the Opening',risen:'the night the water stayed',handover:'the Handover',enoughvote:'the vote for Enough',gone3:'the three days',handback:'the Handing Back',lastpump:'the stopping of the pumps',goodnight:'the Goodnight'};
function disaster(W,k,t,o={}){
  const r=W.R,L=W.live.slice();const n=Math.min(o.max||99,Math.round(L.length*(o.dead||0)));const e=ev(W,'pub',t,{},{x:{k,n:0},w:o.w||9,lot:o.lot!==undefined?o.lot:lotAt(W,0,o.n0||0).i,c:o.c});W.pubs=W.pubs||{};W.pubs[k]=e.id;
  let pool=L.filter(p=>!p.keep&&p.d0>t&&(!o.f||o.f(p)));const dead=[];
  /* disasters fall on households, not on random names */
  while(dead.length<n&&pool.length){const p=pool.splice(r.i(pool.length),1)[0];if(!here(p))continue;dead.push(p);if(r()<(o.fam||0)&&p.hh)for(const q of p.hh.ms)if(dead.length<n&&!q.keep&&!dead.includes(q)&&r()<.5&&q.d0>t&&(!o.f||o.f(q)))dead.push(q)}
  const alive_=W.live.filter(p=>!dead.includes(p)&&t-p.b>15&&t-p.b<70);
  const hero=alive_.length?alive_.reduce((a,p)=>{const s=p.tr[WARM]+p.star*4+h1(p.id,e.id)*60;return s>a[1]?[p,s]:a},[null,-1])[0]:null;
  const fled=alive_.length>4?alive_.reduce((a,p)=>{if(p===hero||p.cam)return a;const s=(100-p.tr[HON])+h1(p.id,e.id,2)*60;return s>a[1]?[p,s]:a},[null,-1])[0]:null;
  if(o.hero!==0&&hero){e.r.hero=hero.id;hero.ev.push(e.id);hero.star+=2}if(o.fled&&fled){e.r.fled=fled.id;fled.ev.push(e.id)}
  e.x.n=dead.length;e.r.dead=dead.map(p=>p.id);
  for(const p of dead)kill(W,p,t+r()*(o.span||.02)+.0005,o.cause||PUBN[k],{c:e,w:3});
  if(hero&&o.saved!==0){const s=alive_.filter(p=>p!==hero&&p.hh!==hero.hh);if(s.length){const q=r.k(s);e.r.saved=q.id;q.ev.push(e.id);bond(W,hero,q,'saved',9,t,e);(W.debts=W.debts||[]).push({a:hero.id,b:q.id,e:e.id,k:'saved'})}}
  for(const h of[hero,fled])if(h)h.star+=1;
  if(o.met){/* some people meet because of it */const s=alive_.filter(p=>single(W,p)&&!p.nowed&&t-p.b<40&&t-p.b>18);for(let i=0;i<o.met&&s.length>1;i++){const a=r.k(s),b=s.find(x=>x!==a&&fits(a,x)&&Math.abs(a.b-x.b)<9&&!related(W,a,x)&&x.hh!==a.hh);if(b&&single(W,a)&&single(W,b))at(W,t+.4+r()*1.4,(W,t2)=>{if(okT(t2,a,b)&&single(W,a)&&single(W,b))wed(W,a,b,t2,{met:PUBN[k],c:e,w:3})})}}
  return e}
function burn(W,e,t,n,row){const r=W.R;const A=W.B.filter(b=>b&&b.y1===Infinity&&!b.keep&&b.fl<8&&!LAND.has(b.k));if(!A.length)return[];const c=r.k(A);A.sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x));const B=A.slice(0,n);for(const b of B)raze(W,b,t+r()*.004,'fire');e.x.burned=B.length;e.x.bl=B.map(b=>b.id);if(B[0])e.lot=B[0].lot;return B}
function war(W,k,t,yrs,go,die){const r=W.R;const men=W.live.filter(p=>t-p.b>17.5&&t-p.b<34&&!p.keep&&p.d0>t+yrs+1&&(p.g==='m'||can(W,t)>1980));const n=Math.min(men.length,Math.max(2,Math.round(W.live.length*go)));const A=r.ks(men,n);const e=ev(W,'pub',t,{},{x:{k,n:0,went:A.length},w:8,lot:lotAt(W,0,0).i});W.pubs=W.pubs||{};W.pubs[k]=e.id;e.r.went=A.map(p=>p.id);const lost=[];
  for(const p of A){const e2=ev(W,'towar',t+r()*.3,{a:p,b:spouse(W,p)||W.P[p.ma]&&here(W.P[p.ma])&&W.P[p.ma]||null},{x:{k},w:3,c:e});p.warfrom=t;
    if(r()<die){lost.push(p);kill(W,p,t+.4+r()*(yrs-.4),PUBN[k],{c:e2,w:4})}else at(W,t+yrs+r()*.4,(W,t2)=>{if(okT(t2,p))ev(W,'fromwar',t2,{a:p},{x:{k,how:r.i(7)},w:3,c:e2})})}
  e.x.n=lost.length;e.r.dead=lost.map(p=>p.id);return e}
GRAM(String.raw`
~invention
t>built an engine that pumped water by itself // pumps water by itself
t>made a boat that went up the river with nobody pulling // goes up the river with nobody pulling
t>worked out how to make a hundred pins in the time it took to make one // makes pins, more pins than anyone could want
s>put a fire in a box and made the box move // moves, with a fire in it
s>made a loom that did not need anybody // weaves, with nobody at it
s>found that a wire could be made to carry a message // carries a message down a wire
c>made a light that you could leave on // stays on
c>made a voice come out of a box // talks, out of a box
c>taught a machine to add, and then forgot to tell it when to stop // adds
m>taught a machine to finish people's sentences // finishes your sentences
m>made a battery out of sand // runs on sand
m>made a wall that could be told where to go // goes where it's told
y>worked out how to keep somebody talking after they had died // keeps people talking, after
y>printed a heart, and it caught // prints hearts
y>found out how to sell people their own weather // sells you weather
g>found that a house could be grown // grows houses
g>worked out how to get meetings down to an hour // keeps meetings to an hour
w>made a glue that set under water // sets under water
w>made a house that did not mind floating // floats, and has a kitchen
z>made a machine that could make a better one // makes better ones
z>asked a machine what it would do if it were us, and it did it // does what we'd have done, sooner
e>worked out, on the back of a menu, how much was enough // tells you when to stop
`);
/* Which of these a cycle gets, and when, is drawn fresh each time: a few from each era's list. */
const t_old=(W,p)=>{const a=W.y-p.b;return a>58||a<3};
function publicTimes(W){
  let r=mk(hx(W.seed,808));const B=W.EB;const put=(t,f)=>at(W,t,(W,t2)=>f(t2));const wint=y=>Math.floor(y)+.04+r()*.1,summ=y=>Math.floor(y)+.5+r()*.12,any=y=>y;
  const D=(k,w,o={})=>({k,w,f:t=>disaster(W,k,t,o)});
  const draw=(i,n,A)=>{const P=A.slice(),out=[];const span=B[i+1]-B[i];n=Math.max(1,Math.min(A.length,Math.round(n*clamp(span/(ERABASE[i+1]-ERABASE[i]),.34,1.3))));while(out.length<n&&P.length){const x=r.w(P.map((p,j)=>[j,p.p||1]));out.push(P.splice(x,1)[0])}
    r.sh(out).forEach((x,j)=>{const t=x.w(B[i]+span*(.06+.9*(j+.2+r()*.6)/out.length));put(Math.max(t,B[i]+.1),x.f)})};
  draw(1,3.4,[D('wolves',wint,{dead:.07,span:.12,cause:'the hard winter',fam:.4,fled:1}),D('sickness',summ,{dead:.11,span:.3,fam:.7,met:2}),D('flood',any,{dead:.03,fam:.5,n0:9,met:1}),D('murrain',summ,{dead:.05,span:.6,cause:'hunger',fam:.4}),D('cold1',summ,{dead:.05,span:.5,cause:'the year without a summer',fam:.3,met:1}),D('lights',wint,{dead:0,saved:0,hero:0})]);
  draw(2,4.4,[D('pox',wint,{dead:.075,span:.4,fam:.6}),{k:'war1',w:any,f:t=>war(W,'war1',t,3,.045,.34)},{k:'fire',w:summ,p:1.6,f:t=>{const e=disaster(W,'fire',t,{dead:.018,fam:.6,fled:1,met:2,max:9});burn(W,e,t,9);W.greatfire=e}},D('riot',any,{dead:.004,max:3,n0:-5}),D('comet',any,{dead:0,saved:0,hero:0}),D('frostfair',wint,{dead:.002,max:1,met:3}),D('elephant',summ,{dead:0,saved:0,hero:0}),D('hedgewar',any,{dead:.003,max:2,n0:9,fled:1})]);
  draw(3,4.4,[D('cholera',summ,{dead:.045,span:.25,fam:.6}),{k:'war2',w:any,f:t=>war(W,'war2',t,4,.05,.36)},{k:'millfire',w:wint,f:t=>{if(!W.lockedOn)disaster(W,'millfire',t,{dead:.02,max:26,n0:7,fled:1,f:p=>p.org===(W.org.mill&&W.org.mill.id)})}},D('strike',any,{dead:.002,max:3,n0:7,fled:1}),D('crash',any,{dead:0,saved:0,hero:0}),D('balloon',summ,{dead:0,saved:0}),D('rats',any,{dead:.004,max:4}),D('bigshow',wint,{dead:0,saved:0,hero:0})]);
  draw(4,4.6,[D('flu',wint,{dead:.03,span:.3,fam:.4,met:2}),{k:'war3',w:any,f:t=>war(W,'war3',t,4,.045,.24)},D('blackout',summ,{dead:.0006,max:1,saved:1,met:4}),D('blizzard',wint,{dead:.0015,max:3,met:2}),D('smog',wint,{dead:.006,span:.02,cause:'the fog',f:p=>t_old(W,p)}),D('garbage',summ,{dead:0,saved:0,hero:0}),D('moonwalk',summ,{dead:0,saved:0,hero:0}),D('parade',any,{dead:0,saved:0,met:2})]);
  /* from here on it depends which way the city went (its own dice, so the past never notices) */
  r=mk(hx(W.seed,809,hs(W.path)));
  const Q={mega:[3,[D('hush',any,{dead:.014,span:.5,met:2}),D('flood2',any,{dead:.006,fam:.4,fled:1,met:2}),D('heat',summ,{dead:.009,span:.02,cause:'the heat',f:p=>t_old(W,p)}),D('outage',any,{dead:.0005,max:1,met:2}),D('bees',summ,{dead:0,saved:0,hero:0}),D('voice',any,{dead:0,saved:0,hero:0})]],
    cyber:[3.6,[D('rain',any,{dead:.006,fam:.3}),D('debt',any,{dead:.005,fled:1,n0:7,met:1}),D('ghoststrike',any,{dead:0,saved:0}),D('liftfall',any,{dead:.005,max:16,fam:.3,fled:1}),D('faces',any,{dead:0,saved:0,hero:0}),D('newsky',any,{dead:.001,max:2})]],
    collapse:[3.4,[D('firesummer',summ,{dead:.05,span:.12,cause:'the fires',fam:.5,fled:1}),D('books',wint,{dead:.05,span:.12,cause:'the cold',fam:.3}),D('lastlift',any,{dead:0,saved:0}),D('wolves2',wint,{dead:0,saved:0}),D('market',any,{dead:.004,max:2,met:2})]],
    garden:[3.4,[D('storm',any,{dead:.0006,max:1}),D('longmeeting',wint,{dead:0,saved:0,hero:0}),D('forgiving',summ,{dead:0,saved:0,met:3}),D('fruit',summ,{dead:0,saved:0,hero:0}),D('boredom',any,{dead:0,saved:0})]],
    hush:[2.4,[D('takedown',any,{dead:0,saved:0}),D('bigplanting',any,{dead:0,saved:0,met:1}),D('lastmeeting',wint,{dead:0,saved:0,hero:0}),D('wolves2',wint,{dead:0,saved:0})]],
    tide:[3.2,[D('whale',any,{dead:0,saved:0}),D('surge',any,{dead:.006,fam:.3,fled:1}),D('regatta',summ,{dead:0,saved:0,hero:0,met:2}),D('saltyear',summ,{dead:.004,max:8}),D('lowwater',wint,{dead:0,saved:0})]],
    marsh:[2.6,[D('fever3',summ,{dead:.06,span:.2,fam:.4}),D('lastboat',any,{dead:0,saved:0}),D('firesummer',summ,{dead:.03,span:.12,cause:'the fires',fam:.5,fled:1}),D('wolves2',wint,{dead:0,saved:0})]],
    machine:[3.2,[D('perfectday',any,{dead:0,saved:0,hero:0}),D('kindness',any,{dead:0,saved:0,hero:0}),D('lastvote',any,{dead:0,saved:0}),D('recall',any,{dead:.003,max:5}),D('oldfilm',any,{dead:0,saved:0,hero:0})]],
    empty:[2.2,[D('lights2',wint,{dead:0,saved:0}),D('bakery2',any,{dead:0,saved:0,hero:0}),D('wolves2',wint,{dead:0,saved:0})]],
    enough:[3,[D('fair',summ,{dead:0,saved:0,hero:0,met:2}),D('storm',any,{dead:.0006,max:1}),D('bigsell',any,{dead:0,saved:0}),D('blizzard',wint,{dead:.0015,max:3,met:2}),D('boredom',any,{dead:0,saved:0})]]};
  for(const i of[5,6,7]){const q=Q[W.EK[i]];if(q)draw(i,q[0]*(i===5?1:i===6?1:1),q[1].filter(x=>!(W.pubs0=W.pubs0||{})[x.k]&&(W.pubs0[x.k]=1)))}
  /* the day each future begins, and the night it ends */
  const start={cyber:'incorporated',garden:'opening',tide:'risen',machine:'handover',enough:'enoughvote'}[W.EK[6]];put(B[W.path==='enough'?5:6]+.35,t=>disaster(W,start,t,start==='risen'?{dead:.012,fam:.4,fled:1,met:3,span:.05}:{dead:0,saved:0,hero:0,n0:7}));
  const endk={collapse:W.path==='ash'?'gone3':'quiet',hush:'handback',marsh:'lastpump',empty:'goodnight'}[W.EK[7]];put(B[7]+.02,t=>{disaster(W,endk,t,endk==='quiet'?{dead:.03,span:.1,w:10,cause:'the first night of the Quiet',met:2}:endk==='gone3'?{dead:.02,span:.1,w:10,cause:'the last rush'}:{dead:0,saved:0,w:10});W.quietAt=t});
  r=mk(hx(W.seed,811));
  for(const i of W.leaps||[])put(B[i]+Math.min(1.5,(B[i+1]-B[i])*.1),t=>{const q=mk(hx(W.seed,812,i));const a=jobP(W,t,/engineer|smith|clockmaker|apothecary|machinist|programmer|student|carpenter|tinker|electrician|artist|doctor/);if(!a)return;const[inv,invw]=gen(q,'invention',medS(W,t)).split(' // '),s=saga(W,'leap','The year it all happened',{inv,invw});const L=Math.round(B[i+1]-B[i]),N=ERABASE[i+1]-ERABASE[i];
    sev(W,s,'leap',t,{a},{w:8,c:0,x:{n:N,yrs:L,k:W.EK[i]}});a.star+=5;if(!W.famous.includes(a))W.famous.push(a);for(const f of[.45,.95,1.4])at(W,t+L*f,(W,t2)=>{const p=part_(W,t2,p=>p!==a,{min:48,s:p=>(t2-p.b)/60});if(p)sev(W,s,'whiplash',t2,{a:p},{w:4,sw:1})})});
  /* the first of everything belonged to somebody */
  const FIRST=[['printed book',1640],['clock',1668],['window glass',1650],['cup of coffee',1712],['umbrella',1781],['gaslight',TECH.gas],['camera',TECH.photo],['bicycle',1880],['telephone',TECH.phone],['motorcar',1908],['radio',TECH.radio],['refrigerator',1931],['television',TECH.tv],['computer',TECH.computer],['modem',TECH.bbs],['homepage',TECH.web],['cell phone',TECH.cell],['robot dog',2047],['printed heart',2069],['neural lace',2091],['ghost',TECH.ghost],['leased face',2119]];
  for(const[w,y]of FIRST)put(yr(W,y+r()*2),t=>{const p=cast(W,q=>grown(q,t,20)&&!q.sam,50,q=>q.cl*.3+q.tr[CUR]/50);if(p&&okT(t,p))ev(W,'first',t,{a:p},{x:{what:w},w:3.5})});
}
