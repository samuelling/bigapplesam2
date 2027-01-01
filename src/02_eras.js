/* ---------- the shape of one cycle ----------
   Years are the ones people count in this valley. Every cycle counts the same years again: nobody remembers there was another. */
const ERAK=['forest','village','town','smallcity','city','mega','cyber','collapse','after'];
const ERANAME={forest:'Forest',village:'Village',town:'Town',smallcity:'Small city',city:'City',mega:'Megacity',cyber:'Cyberpunk',collapse:'Collapse',after:'Forest'};
const ERAC={forest:'f',village:'v',town:'t',smallcity:'s',city:'c',mega:'m',cyber:'y',collapse:'k',after:'f'};  // one-letter codes used to tag text
const ERABASE=[1500,1584,1702,1828,1912,2016,2094,2168,2238,2400];
/* people counted, by year: a village of dozens to a city of thousands and back */
const POPK=[[1584,30],[1592,40],[1610,62],[1650,118],[1702,205],[1760,360],[1828,680],[1870,1050],[1912,1500],[1950,1850],[2000,2150],[2016,2250],[2055,2700],[2094,3000],[2130,2950],[2160,2700],[2167.5,2600],[2170,1500],[2174,760],[2180,360],[2190,170],[2200,92],[2212,44],[2224,17],[2233,5],[2238,0]];
function eraBounds(seed){const r=mk(hx(seed,11));return ERABASE.map((y,i)=>i===0||i===1||i===ERABASE.length-1?y:y+r.n(-9,9))}
function eraIx(W,t){const B=W.EB;for(let i=B.length-2;i>=0;i--)if(t>=B[i])return i;return 0}
const eraK=(W,t)=>ERAK[eraIx(W,t)];
const eraC=(W,t)=>ERAC[ERAK[eraIx(W,t)]];
function popTarget(W,y){const B=W.EB,K=POPK;/* stretch the curve so its corners sit on this cycle's own era boundaries */
  const map=x=>{for(let i=0;i<ERABASE.length-1;i++)if(x>=ERABASE[i]&&x<=ERABASE[i+1])return B[i]+(x-ERABASE[i])/(ERABASE[i+1]-ERABASE[i])*(B[i+1]-B[i]);return x};
  for(let i=0;i<K.length-1;i++){const a=map(K[i][0]),b=map(K[i+1][0]);if(y>=a&&y<b)return lerp(K[i][1],K[i+1][1],(y-a)/(b-a))}return y<B[1]?0:0}
/* when things exist here */
const TECH={press:1716,post:1740,school:1690,photo:1856,rail:1852,telegraph:1860,gas:1846,electric:1898,phone:1910,radio:1927,tv:1953,computer:1981,bbs:1985,web:1995,cell:2003,feed:2015,ghost:2101};
const has=(k,t)=>t>=TECH[k];
