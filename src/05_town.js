/* ---------- buildings: what stands on each lot, and who fits in it ----------
   cw = rooms wide, fl = floors. plan() returns [floor, column, rooms wide, floors high] for each home. */
const rep=(f0,f1,ws)=>{const o=[];for(let f=f0;f<=f1;f++){let c=0;for(const w of ws){if(w>0)o.push([f,c,w,1]);c+=Math.abs(w)}}return o};
const BK={
 hut:{cw:1,fl:[1,1],plan:()=>[[0,0,1,1]]},
 longhouse:{cw:2,fl:[1,1],plan:()=>[[0,0,2,1]]},
 cottage:{cw:1,fl:[2,2],plan:()=>[[0,0,1,2]]},
 farmhouse:{cw:2,fl:[2,2],plan:()=>[[0,0,2,2]]},
 timber:{cw:2,fl:[3,3],shop:1,plan:(b,r)=>b.shop?[[1,0,2,1],[2,0,1,1],[2,1,1,1]]:[[0,0,2,1],[1,0,2,1],[2,0,1,1],[2,1,1,1]]},
 georgian:{cw:2,fl:[3,3],plan:()=>[[0,0,2,2],[2,0,2,1]]},
 mansion:{cw:3,fl:[3,3],plan:()=>[[0,0,3,2],[2,0,3,1]]},
 rowhouse:{cw:1,fl:[3,4],plan:(b)=>b.fl>3?[[0,0,1,2],[2,0,1,1],[3,0,1,1]]:[[0,0,1,1],[1,0,1,2]]},
 tenement:{cw:3,fl:[5,6],shop:1,plan:(b)=>rep(b.shop?1:0,b.fl-1,[1,1,1])},
 walkup:{cw:3,fl:[5,6],shop:1,plan:(b,r)=>{let o=[];for(let f=b.shop?1:0;f<b.fl;f++)o=o.concat(rep(f,f,r()<.5?[1,1,1]:r()<.5?[2,1]:[1,2]));return o}},
 apartment:{cw:4,fl:[10,16],shop:1,plan:(b,r)=>{let o=[];for(let f=1;f<b.fl;f++)o=o.concat(rep(f,f,r()<.45?[1,1,1,1]:r()<.5?[2,2]:[1,2,1]));return o}},
 slab:{cw:5,fl:[13,18],plan:(b)=>rep(1,b.fl-1,[1,1,1,1,1])},
 deco:{cw:4,fl:[16,26],shop:1,off:1,plan:(b)=>{const s=Math.floor(b.fl*.62);return rep(s,b.fl-2,[2,2])}},
 office:{cw:4,fl:[12,28],off:1,plan:()=>[]},
 tower:{cw:4,fl:[22,38],off:1,plan:(b,r)=>{const n=13+r.i(8),s=Math.min(b.fl-n-1,r()<.5?b.fl-n-2:Math.floor(b.fl*.35));return rep(s,s+n-1,r()<.5?[1,1,1,1]:[2,1,1])}},
 stack:{cw:5,fl:[22,30],off:1,plan:(b,r)=>{const n=Math.min(b.fl-3,19+r.i(6));return rep(2,2+n-1,[1,1,1,1,1])}},
 hive:{cw:5,fl:[27,42],off:1,plan:(b,r)=>{const n=17+r.i(7),s=Math.min(b.fl-n-1,3+r.i(16));return rep(s,s+n-1,[1,1,1,1,1])}},
 camp:{cw:1,fl:[1,1],plan:()=>[[0,0,1,1]]},
 oldhouse:{cw:1,fl:[2,2],plan:()=>[[0,0,1,2]]},
 /* places that belong to everyone */
 chapel:{cw:3,fl:[2,2],plan:()=>[[0,2,1,1]]},church:{cw:3,fl:[3,3],plan:()=>[[0,2,1,1]]},
 watermill:{cw:2,fl:[2,2],plan:()=>[[1,0,2,1]]},brickmill:{cw:4,fl:[4,4],off:1,plan:()=>[]},works:{cw:4,fl:[6,6],off:1,plan:()=>[]},
 hq1:{cw:4,fl:[30,30],off:1,plan:(b)=>rep(b.fl-2,b.fl-2,[4])},hq2:{cw:4,fl:[41,41],off:1,plan:(b)=>rep(b.fl-3,b.fl-3,[4])},hq3:{cw:4,fl:[46,46],off:1,plan:(b)=>rep(b.fl-3,b.fl-3,[4])},
 inn:{cw:2,fl:[2,2],shop:1,plan:()=>[[1,0,1,1],[1,1,1,1]]},inn2:{cw:2,fl:[3,3],shop:1,plan:()=>[[1,0,2,1],[2,0,1,1],[2,1,1,1]]},hotel:{cw:2,fl:[6,6],shop:1,plan:()=>rep(1,5,[1,1])},
 hall:{cw:2,fl:[2,2],off:1,plan:()=>[]},cityhall:{cw:2,fl:[4,4],off:1,plan:()=>[]},school:{cw:2,fl:[1,1],off:1,plan:()=>[]},school2:{cw:4,fl:[3,3],off:1,plan:()=>[]},
 hospital:{cw:4,fl:[5,5],off:1,plan:()=>[]},station:{cw:4,fl:[2,2],off:1,plan:()=>[]},theater:{cw:3,fl:[3,3],off:1,plan:()=>[]},library:{cw:3,fl:[3,3],off:1,plan:()=>[]},bank:{cw:2,fl:[3,3],off:1,plan:()=>[]},press:{cw:2,fl:[3,3],off:1,plan:()=>[[2,0,2,1]]}
};
const LAND=new Set(['chapel','church','watermill','brickmill','works','hq1','hq2','hq3','inn','inn2','hotel','hall','cityhall','school','school2','hospital','station','theater','library','bank','press']);
function construct(W,k,row,n0,t,o={}){
  const r=W.R,K=BK[k],b={id:W.B.length,k,row,n:n0,cw:K.cw,x:n0*LOTW+Math.round((K.cw*LOTW-(K.cw*CELL+2*SIDEW(K.cw)))/2),w:K.cw*CELL+2*SIDEW(K.cw),fl:o.fl||r.n(K.fl[0],K.fl[1]),y0:t,y1:Infinity,us:[],shop:0,off:K.off?1:0,org:o.org?o.org.id:0,
    nm:o.nm||'',nmOf:0,seed:r.i(1e9),lot:lotAt(W,row,n0).i,own:o.own?o.own.id:0,keep:o.keep?1:0,shops:[]};
  if(K.shop&&(r()<.62||LAND.has(k)))b.shop=1;
  W.B.push(b);
  for(let i=0;i<K.cw;i++){const L=lotAt(W,row,n0+i);if(L.b&&W.B[L.b].y1===Infinity)raze(W,W.B[L.b],t-.02,o.why||'rebuild',b);L.b=b.id;L.st.push(b.id)}
  for(const[f,c,w,h]of K.plan(b,r)){const u={id:W.U.length,b:b.id,f,c,w,h,occ:[],hh:null};W.U.push(u);b.us.push(u.id);W.vac.push(u.id)}
  if(b.org)W.G[b.org].b=b.id;
  if(!b.nm)nameBuilding(W,b,t);
  b.e=ev(W,'built',t,{a:o.own||o.by||null},{b:b.id,lot:b.lot,g:o.org||0,w:o.w!==undefined?o.w:LAND.has(k)?5:b.fl>12?2.5:.8,x:{k}}).id;
  if(b.fl>8||b.off){for(let i=0;i<K.cw;i++){const L=lotAt(W,row,n0+i);for(const h of L.hid.slice())if(h.how==='buried'||h.how==='ground')if(r()<.35)unearth(W,h,L,t,'digging the foundations')}}
  return b}
function raze(W,b,t,why,next){
  if(b.y1<Infinity)return;b.y1=t;b.why=why;const r=W.R;
  for(const uid of b.us){const u=W.U[uid],h=u.hh,i=W.vac.indexOf(uid);if(i>=0){W.vac[i]=W.vac[W.vac.length-1];W.vac.pop()}
    if(h){for(const p of h.ms)vacate(W,p,t);h.u=0;u.hh=null;W.homeless.push(h);h.ev=why}}
  const e=ev(W,'razed',t,{},{b:b.id,lot:b.lot,w:b.us.length>8||t-b.y0>90||LAND.has(b.k)?3:.6,x:{why,k:b.k,age:Math.floor(t-b.y0)},c:next&&0});b.e1=e.id;
  for(let i=0;i<b.cw;i++){const L=lotAt(W,b.row,b.n+i);if(L.b===b.id)L.b=0;
    for(const h of L.hid.slice()){if(h.b!==b.id||h.how==='buried')continue;const q=r();
      if(why==='fire'?q<.2:q<.62)unearth(W,h,L,t,why==='fire'?'in the ashes':'pulling the walls down',b);
      else if(q<.86){h.how='ground';W.O[h.o].at.wall='ground'}else{const ob=W.O[h.o];give(W,ob,{gone:1},why==='fire'?'burned':'thrown out with the rubble',t);ob.gone=t}}}}
/* a hidden thing comes to light: found by whoever would plausibly be there */
function unearth(W,h,L,t,how,b,by){
  const ob=W.O[h.o];if(!ob||ob.gone||!ob.at||ob.at.lot===undefined)return null;
  let f=by;if(!f){const jobs=/carpenter|bricklayer|mill hand|wheelwright|machinist|plumber|electrician|building super|drone tech|estate clearer|rack cleaner|repo agent|scavenger|farmer|woodcutter/;
    f=cast(W,p=>t-p.b>15&&t-p.b<70&&jobs.test(p.job),50)||cast(W,p=>t-p.b>15,30)}
  if(!f)return null;
  const e=ev(W,'found',t+.01,{a:f,h:h.by?W.P[h.by]:null},{o:ob,lot:L.i,b:b?b.id:0,w:ob.saga?7:4,x:{how,yrs:Math.floor(t-h.t),wall:h.how},c:ob.src||0});
  give(W,ob,f,'found',t+.01,{e});if(ob.onFind)ob.onFind(W,f,t+.01,e,ob);return e}

/* where to put n rooms' width: the cheapest run of lots, near the middle first */
function site(W,n,row,t,dens,o={}){
  let best=null,bc=1e9;const r=W.R,lim=LOTN-n;
  for(let i=-LOTN;i<=lim;i++){let c=0,ok=true;const seen=new Set();
    for(let j=0;j<n&&ok;j++){const L=lotAt(W,row,i+j);if(L.rsv){ok=false;break}
      if(L.b){const b=W.B[L.b];if(seen.has(b.id))continue;seen.add(b.id);
        const cut=b.n<i||b.n+b.cw>i+n;if(b.keep||(cut&&dens<130)||b.fl*b.cw>=dens||t-b.y0<(o.minAge||24)||o.empty){ok=false;break}
        c+=5+(cut?9:0)+b.us.filter(u=>W.U[u].hh).length*1.1+(LAND.has(b.k)?40:0)-Math.min(6,(t-b.y0)/25)}}
    if(!ok)continue;c+=Math.abs(i+n/2+(o.cx||0))*(o.spread||1)+r()*(o.jit||7);if(c<bc){bc=c;best=i}}
  return best}
function build(W,k,t,o={}){const K=BK[k],y=can(W,W.y),rows=y<1828?(W.R()<.6?[0,1]:[1,0]):(W.R()<.55?[0,1]:[1,0]);if(y<1702&&o.jit===undefined)o={...o,jit:4};
  for(const row of o.row!==undefined?[o.row]:rows){const n=site(W,K.cw,row,t,K.fl[1]*K.cw,o);if(n!==null)return construct(W,k,row,n,t,o)}return null}
const HOMEK={village:[['hut',7],['longhouse',2],['cottage',1.6]],town:[['cottage',3],['farmhouse',2],['timber',4],['georgian',2]],smallcity:[['rowhouse',4],['tenement',4],['timber',1],['mansion',.35]],
  city:[['walkup',4],['apartment',4],['slab',.8],['rowhouse',.7]],mega:[['tower',3],['stack',2.4],['apartment',1]],cyber:[['hive',4],['stack',1]],collapse:[['camp',1]],after:[['camp',1]],forest:[['hut',1]]};
function nameBuilding(W,b,t){const r=mk(hx(b.seed,5)),k=kb(eraK(W,t));if(['hut','cottage','longhouse','farmhouse','camp','oldhouse'].includes(b.k))return;
  const fam=W.famous.length&&r()<.4?r.k(W.famous):null;if(fam)b.nmOf=fam.id;const s=fam?fam.l||fam.f:'';
  const plain=['Marlowe','Halcyon','Belvedere','Carlyle','Winslow','Dorchester','Aldine','Fairmount','Calloway','Ansonia','Beaumont','Lenox','Orchard','Waverly','Crossing','Riverside'];
  if(k==='town'||k==='smallcity'){b.nm=b.k==='tenement'?`${s||r.k(plain)} Buildings`:b.k==='mansion'?`${s||r.k(['Hill','Elm','Orchard'])} House`:''}
  else if(k==='city')b.nm=b.k==='slab'?`${s||r.k(plain)} Houses`:b.k==='office'?`The ${s||r.k(['Mercantile','Fidelity','Merchants','Guaranty','Continental'])} Building`:r()<.5?`The ${s||r.k(plain)}`:`${s||r.k(plain)} ${r.k(['Court','Arms','Manor','Terrace','Gardens'])}`;
  else if(k==='mega')b.nm=b.k==='stack'?`${s||r.k(plain)} ${r.k(['Commons','Stack','Yards'])}`:r()<.5?`${r.n(2,99)} ${s||r.k(['River','Orchard','Mill','Ferry'])}`:`${s?s+' ':''}${r.k(['Residences','Skyhouse','Vertical','One','Loft Works'])}`;
  else if(k==='cyber')b.nm=r()<.5?`Stack ${r.n(3,40)}`:`${(s||r.k(plain)).toUpperCase()}-${r.n(2,19)}`}

/* names an organisation goes by, as the years pass */
function orgName(W,g,t){const k=eraK(W,t),c=ERAC[k],s=g.sur,n=g.nm,h=orgHeadAt(W,g,t),hs=h?h.l:s;
  switch(g.k){
    case'mill':return{v:`${s}'s mill`,t:`${s}'s Mill`,s:`${s} Works`,c:`${s} Industries`,m:s.toUpperCase(),y:s.toUpperCase()+'//ONE',k:'the Works'}[c]||'the mill';
    case'inn':return{v:`the ${n}`,t:`the ${n}`,s:`the ${n} Hotel`,c:`the ${n}`,m:`${n.split(' ').pop()} House`,y:`the ${n.split(' ').pop().toUpperCase()}`,k:`the ${n.split(' ').pop()}`}[c]||`the ${n}`;
    case'bakery':return{v:`${s}'s oven`,t:`${s}, Baker`,s:`${s}'s Bakery`,c:`${s}'s Bakery`,m:`${s} & Daughter`,y:`${s.toUpperCase()} VAT 1611`,k:'the oven'}[c]||`${s}'s oven`;
    case'church':return c==='v'&&can(W,t)<1612?'the chapel':c==='y'?`Antenna of ${n}`:c==='k'?'the church':n;
    case'forge':return{v:`${s}'s forge`,t:`${s}'s Foundry`,s:`${s} Bell & Iron Foundry`,c:`${s} Garage`,m:`${s} Repair`,y:`${s} Chop Shop`,k:'the forge'}[c]||'the forge';
    case'press':{const T=W.town;return{v:'the register',t:`the ${T} Intelligencer`,s:`the ${T} Courier`,c:`the ${T} Courier`,m:'the Courier (online)',y:'the undernet Courier',k:'the wall'}[c]||'the paper'}
    case'healer':return{v:`${s}'s door`,t:`${hs}, Apothecary`,s:'the Charity Hospital',c:`${W.town} General`,m:`${W.org.mill?W.org.mill.sur:s}Care`,y:'Clinic 9',k:'the medic\'s'}[c]||'the clinic';
    case'school':return{v:'the dame school',t:'the schoolhouse',s:'the Orchard Street School',c:'P.S. 9',m:'P.S. 9 Charter',y:'the patch school',k:'the lessons'}[c]||'the school';
    case'rail':return c==='y'?'the Lifts':c==='m'||c==='c'?'the Transit':'the Railway';case'bank':return n||'the bank';case'police':return c==='y'?`${W.org.mill?W.org.mill.sur:''} Compliance`:'the police';case'fire':return'the fire company';
    case'theater':return n||'the theater';case'library':return'the library';case'hall':return c==='y'?'the Shareholders\' Hall':c==='s'||c==='c'?'City Hall':'the hall';case'ghost':return n||'Evergreen';case'shop':return n}
  return n||g.k}
