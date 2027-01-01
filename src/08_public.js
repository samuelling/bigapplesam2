/* ---------- things that happen to everybody at once ----------
   Each is one event with a list of the dead, somebody who saved people and usually somebody who
   didn't; dozens of people write about the same night from different windows. */
const PUBN={wolves:'the wolf winter',sickness:'the sickness',flood:'the flood',pox:'the smallpox year',war1:'the war in the south',fire:'the great fire',riot:'the bread riot',comet:'the comet',cholera:'the cholera',war2:'the river war',millfire:'the mill fire',strike:'the long strike',crash:'the crash',flu:'the influenza',war3:'the long war',blackout:'the blackout',blizzard:'the blizzard',
  hush:'the quiet spring',flood2:'the big water',heat:'the week of the heat',outage:'the outage',incorporated:'Incorporation Day',rain:'the black rain',debt:'the debt riots',ghoststrike:'the ghost strike',liftfall:'the lift fall',quiet:'the Quiet',firesummer:'the fire summer',books:'the winter of books',lastlift:'the last elevator',wolves2:'the return of the wolves'};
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
function war(W,k,t,yrs,go,die){const r=W.R;const men=W.live.filter(p=>t-p.b>17.5&&t-p.b<34&&!p.keep&&p.d0>t+yrs+1&&(p.g==='m'||t>1980));const n=Math.min(men.length,Math.max(2,Math.round(W.live.length*go)));const A=r.ks(men,n);const e=ev(W,'pub',t,{},{x:{k,n:0,went:A.length},w:8,lot:lotAt(W,0,0).i});W.pubs=W.pubs||{};W.pubs[k]=e.id;e.r.went=A.map(p=>p.id);const lost=[];
  for(const p of A){const e2=ev(W,'towar',t+r()*.3,{a:p,b:spouse(W,p)||W.P[p.ma]&&here(W.P[p.ma])&&W.P[p.ma]||null},{x:{k},w:3,c:e});p.warfrom=t;
    if(r()<die){lost.push(p);kill(W,p,t+.4+r()*(yrs-.4),PUBN[k],{c:e2,w:4})}else at(W,t+yrs+r()*.4,(W,t2)=>{if(okT(t2,p))ev(W,'fromwar',t2,{a:p},{x:{k,how:r.i(7)},w:3,c:e2})})}
  e.x.n=lost.length;e.r.dead=lost.map(p=>p.id);return e}
function publicTimes(W){
  const r=W.R,B=W.EB,Y=(i,f,j=3)=>B[i]+(B[i+1]-B[i])*f+r.r(-j,j);const put=(t,f)=>at(W,t,(W,t2)=>f(t2));const wint=y=>Math.floor(y)+.04+r()*.1,summ=y=>Math.floor(y)+.5+r()*.12;
  put(wint(Y(1,.21)),t=>disaster(W,'wolves',t,{dead:.07,span:.12,cause:'the hard winter',fam:.4,fled:1}));
  put(summ(Y(1,.46)),t=>disaster(W,'sickness',t,{dead:.11,span:.3,fam:.7,met:2}));
  put(Y(1,.74),t=>disaster(W,'flood',t,{dead:.03,fam:.5,n0:9,met:1}));
  put(wint(Y(2,.16)),t=>disaster(W,'pox',t,{dead:.075,span:.4,fam:.6}));
  put(Y(2,.42),t=>war(W,'war1',t,3,.045,.34));
  put(summ(Y(2,.62)),t=>{const e=disaster(W,'fire',t,{dead:.018,fam:.6,fled:1,met:2,max:9});burn(W,e,t,9);W.greatfire=e});
  put(Y(2,.76),t=>disaster(W,'riot',t,{dead:.004,max:3,n0:-5}));
  put(Y(2,.88),t=>disaster(W,'comet',t,{dead:0,saved:0,hero:0}));
  put(summ(Y(3,.07)),t=>disaster(W,'cholera',t,{dead:.045,span:.25,fam:.6}));
  put(Y(3,.4,2),t=>war(W,'war2',t,4,.05,.36));
  put(wint(Y(3,.55)),t=>{if(!W.sagaOn||!W.sagaOn.locked)disaster(W,'millfire',t,{dead:.02,max:26,n0:7,fled:1,f:p=>p.org===(W.org.mill&&W.org.mill.id)})});
  put(Y(3,.77),t=>disaster(W,'strike',t,{dead:.002,max:3,n0:7,fled:1}));
  put(Y(3,.92),t=>disaster(W,'crash',t,{dead:0,saved:0,hero:0}));
  put(wint(Y(4,.07,1.5)),t=>disaster(W,'flu',t,{dead:.03,span:.3,fam:.4,met:2}));
  put(Y(4,.29,2),t=>war(W,'war3',t,4,.045,.24));
  put(summ(Y(4,.6)),t=>disaster(W,'blackout',t,{dead:.0006,max:1,saved:1,met:4}));
  put(wint(Y(4,.67)),t=>disaster(W,'blizzard',t,{dead:.0015,max:3,met:2}));
  put(Y(5,.07,1)+.1,t=>disaster(W,'hush',t,{dead:.014,span:.5,met:2}));
  put(Y(5,.33),t=>disaster(W,'flood2',t,{dead:.006,fam:.4,fled:1,met:2}));
  put(summ(Y(5,.52)),t=>disaster(W,'heat',t,{dead:.009,span:.02,cause:'the heat',f:p=>t-p.b>58||t-p.b<3}));
  put(Y(5,.74),t=>disaster(W,'outage',t,{dead:.0005,max:1,met:2}));
  put(B[6]+.35,t=>disaster(W,'incorporated',t,{dead:0,saved:0,hero:0,n0:7}));
  put(Y(6,.2),t=>disaster(W,'rain',t,{dead:.006,fam:.3}));
  put(Y(6,.42),t=>disaster(W,'debt',t,{dead:.005,fled:1,n0:7,met:1}));
  put(Y(6,.6),t=>disaster(W,'ghoststrike',t,{dead:0,saved:0}));
  put(Y(6,.78),t=>disaster(W,'liftfall',t,{dead:.005,max:16,fam:.3,fled:1}));
  put(B[7]+.02,t=>{const e=disaster(W,'quiet',t,{dead:.03,span:.1,w:10,cause:'the first night of the Quiet',met:2});W.quietAt=t});
  put(summ(B[7]+3.2),t=>{const e=disaster(W,'firesummer',t,{dead:.05,span:.12,cause:'the fires',fam:.5,fled:1})});
  put(wint(B[7]+9),t=>disaster(W,'books',t,{dead:.05,span:.12,cause:'the cold',fam:.3}));
  put(B[7]+15.6,t=>disaster(W,'lastlift',t,{dead:0,saved:0}));
  put(wint(B[7]+27),t=>disaster(W,'wolves2',t,{dead:0,saved:0}));
  /* the first of everything belonged to somebody */
  const FIRST=[['printed book',1640],['clock',1668],['window glass',1650],['cup of coffee',1712],['umbrella',1781],['gaslight',TECH.gas],['camera',TECH.photo],['bicycle',1880],['telephone',TECH.phone],['motorcar',1908],['radio',TECH.radio],['refrigerator',1931],['television',TECH.tv],['computer',TECH.computer],['modem',TECH.bbs],['homepage',TECH.web],['cell phone',TECH.cell],['robot dog',2047],['printed heart',2069],['neural lace',2091],['ghost',TECH.ghost],['leased face',2119]];
  for(const[w,y]of FIRST)put(y+r()*2,t=>{const p=cast(W,q=>grown(q,t,20)&&!q.sam,50,q=>q.cl*.3+q.tr[CUR]/50);if(p&&okT(t,p))ev(W,'first',t,{a:p},{x:{what:w},w:3.5})});
}
