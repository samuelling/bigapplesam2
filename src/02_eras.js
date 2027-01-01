/* ---------- the shape of one cycle ----------
   Every rule in the engine is written for the years of one ordinary cycle: a village from 1584, a town from 1702,
   a city from 1912 and so on ("canonical" years). A real cycle has its own clock: it can run slow or fast, or leap
   fifty years in nine, and after the city it can go more than one way. can() turns this cycle's years into canonical
   ones and yr() turns them back.
   The calendar never goes back. The first cycle has its village in 1584; the next one starts in the year the one before it
   ended (`from`), and has its village when somebody finds the place again, in the 2300s or 2400s, and so on, without end.
   W.sh is how many years later than the first time everything is. */
const ERABASE=[1500,1584,1702,1828,1912,2016,2094,2168,2238,2400];
const ERANAME={forest:'Forest',village:'Village',town:'Town',smallcity:'Small city',city:'City',mega:'Megacity',cyber:'Cyberpunk',collapse:'Collapse',garden:'Garden city',hush:'The quiet years',tide:'City of water',marsh:'Marsh',machine:'Machine city',empty:'Nobody home',enough:'Enough',waste:'The grey',after:'Forest'};
const ERAC={forest:'f',village:'v',town:'t',smallcity:'s',city:'c',mega:'m',cyber:'y',collapse:'k',garden:'g',hush:'h',tide:'w',marsh:'k',machine:'z',empty:'x',enough:'e',waste:'x',after:'f'};   // one-letter codes used to tag text
/* which ordinary era an unusual one behaves like, where it has no rules of its own */
const BASEK={garden:'mega',hush:'collapse',tide:'mega',marsh:'collapse',machine:'cyber',empty:'collapse',enough:'city',waste:'collapse'};
const BASEC={g:'m',h:'k',w:'m',z:'y',e:'m',x:'k'};
const kb=k=>BASEK[k]||k;
/* the ways it can go. All of them share the same past: the same people, the same secrets, up to the end of the city. */
const PATHS={
 neon:{nm:'Neon',k:['mega','cyber','collapse','after'],line:'The city becomes a company, the dead are licensed, and then one night everything stops.',
  pop:[[2016,2250],[2055,2700],[2094,3000],[2130,2950],[2160,2700],[2167.5,2600],[2170,1500],[2174,760],[2180,360],[2190,170],[2200,92],[2212,44],[2224,17],[2233,5],[2238,0]]},
 garden:{nm:'Garden',k:['mega','garden','hush','after'],line:'The same towers, the same neon, and nobody owns any of it. It works. There are a lot of meetings. In the end they take it down themselves, and plant it.',
  pop:[[2016,2250],[2055,2500],[2094,2300],[2130,1900],[2168,1400],[2185,620],[2200,260],[2215,90],[2228,26],[2234,6],[2238,0]]},
 ash:{nm:'Ash',k:['mega','cyber','collapse','waste'],line:'Every last tree goes. Then everybody does, in three days. And then, very slowly, with nobody there to see it, the forest comes back.',long:260,
  pop:[[2016,2350],[2055,2900],[2094,3300],[2130,3500],[2160,3400],[2168,2600],[2172,700],[2180,300],[2195,120],[2212,44],[2226,12],[2234,5],[2238,0]]},
 tide:{nm:'Tide',k:['mega','tide','marsh','after'],line:'The sea comes up the river and stays. They move upstairs, and buy boats.',
  pop:[[2016,2250],[2055,2600],[2088,2400],[2094,1700],[2130,1750],[2168,1300],[2185,560],[2200,210],[2215,70],[2228,22],[2234,6],[2238,0]]},
 clockwork:{nm:'Clockwork',k:['mega','machine','empty','after'],line:'The machines are very good at it. They go on looking after the city long after there is anybody in it.',long:120,
  pop:[[2016,2250],[2055,2600],[2094,2500],[2120,1700],[2145,800],[2168,300],[2185,110],[2200,48],[2215,22],[2228,9],[2235,4],[2238,0]]},
 enough:{nm:'Enough',k:['enough','enough','hush','after'],line:'At a meeting one wet Tuesday the city decides that it is big enough. It is the strangest future of all.',
  pop:[[2016,2100],[2055,1500],[2094,1150],[2130,900],[2168,620],[2185,330],[2200,170],[2215,70],[2228,22],[2234,6],[2238,0]]}};
/* how fast: every era gets its own stretch, and "sudden" means some of them go by in a few years */
const PACES={slow:'Slow',steady:'As it comes',quick:'Quick',sudden:'Sudden leaps'};
function makePath(seed,o={}){const r=mk(hx(seed,11)),r2=mk(hx(seed,12));const dp=r.w([['steady',5],['slow',1.4],['quick',1.6],['sudden',2.2]]),dq=r2.w([['neon',3],['garden',2],['ash',2],['tide',1.6],['clockwork',1.6],['enough',1.2]]);const pace=o.pace&&PACES[o.pace]?o.pace:dp,/* left to itself it doesn't go the same way twice running */rest=Object.keys(PATHS).filter(k=>k!==o.not),path=o.path&&PATHS[o.path]?o.path:dq===o.not?rest[hx(seed,14)%rest.length]:dq;
  const P=PATHS[path],EK=['forest','village','town','smallcity','city',...P.k],F=o.from,EB=F?[F,F+(o.wait||28+hx(seed,13)%33)]:[1500,1584],leaps=[];
  for(let i=1;i<8;i++){const q=i<5?r:r2,n=ERABASE[i+1]-ERABASE[i];let f=.78+q()*.5;if(pace==='slow')f*=1.4;if(pace==='quick')f*=.58;if(pace==='sudden'){const z=q();f=z<.4?.14+q()*.12:z<.75?.8+q()*.5:1.3+q()*.5;if(i===1)f=Math.max(f,.7);if(i===7)f=Math.max(f,.55);if(i===4)f=Math.max(f,.62)}
    let L=Math.round(n*f);L=Math.max(L,i===1?60:i===7?38:11);if(f<.34&&i>1)leaps.push(i);EB.push(EB[i]+L)}
  EB.push(EB[8]+(P.long||46));return{path,pace,EK,EB,leaps,CB:ERABASE.slice(0,9).concat([2238+(P.long||46)])}}
function mapY(A,B,t){let i=0;while(i<A.length-2&&t>=A[i+1])i++;return B[i]+(t-A[i])*(B[i+1]-B[i])/(A[i+1]-A[i])}
const can=(W,t)=>mapY(W.EB,W.CB,t),yr=(W,y)=>mapY(W.CB,W.EB,y);
/* while the years before the split are being worked out, nothing can see which way it will go */
function eraIx(W,t){const B=W.EB;if(W.y<B[5]&&t>=B[5])return 4;for(let i=B.length-2;i>=0;i--)if(t>=B[i])return i;return 0}
const eraK=(W,t)=>W.EK[eraIx(W,t)];
const eraC=(W,t)=>ERAC[W.EK[eraIx(W,t)]];
/* people counted, by canonical year: a village of dozens to a city of thousands and back */
const POPK=[[1584,30],[1592,40],[1610,62],[1650,118],[1702,205],[1760,360],[1828,680],[1870,1050],[1912,1500],[1950,1850],[2000,2150],[2016,2250]];
function popTarget(W,y){const c=can(W,y),K=W.PK||(W.PK=POPK.concat(PATHS[W.path].pop.slice(1)));for(let i=0;i<K.length-1;i++)if(c>=K[i][0]&&c<K[i+1][0])return lerp(K[i][1],K[i+1][1],(c-K[i][0])/(K[i+1][0]-K[i][0]));return 0}
/* when things exist, in canonical years */
const TECH={press:1716,post:1740,school:1690,photo:1856,rail:1852,telegraph:1860,gas:1846,electric:1898,phone:1910,radio:1927,tv:1953,computer:1981,bbs:1985,web:1995,cell:2003,feed:2015,ghost:2101};
