/* ============================================================
   Once a cycle is over: the threads that can only be seen from outside
   it. None of this changes what happened, only who can be seen to be
   connected: two people four centuries apart who are each other's
   ghosts, a rhyme made of old crimes, a line of dogs, and Sam.
   ============================================================ */
function peopleAt(W,t,f){const o=[];for(const p of W.P)if(p&&p.b<=t&&p.d>t&&!p.out&&(!p.left||p.left>t||(p.back&&p.back<=t))&&(!p.arr||p.arr<=t)&&p.homes.length&&(!f||f(p)))o.push(p);return o}
function homeAt(W,p,t){for(let i=p.homes.length-1;i>=0;i--){const h=p.homes[i];if(h[1]<=t)return h[2]>t?W.U[h[0]]:null}return null}
function houseAt(W,p,t){const u=homeAt(W,p,t);return u?u.occ.filter(o=>o[1]<=t&&o[2]>t).map(o=>W.P[o[0]]):[p]}
function neighborsAt(W,p,t,wide){const u=homeAt(W,p,t);if(!u)return[];const b=W.B[u.b],o=[];const add=bb=>{for(const id of bb.us)if(id!==u.id)for(const x of W.U[id].occ)if(x[1]<=t&&x[2]>t)o.push(W.P[x[0]])};add(b);if(o.length<4||wide)for(const d of[-1,1,-2,2,-3,3]){const l=W.lots[b.lot+(d>0?b.cw-1+d:d)];if(!l||l.row!==b.row)continue;for(const bi of l.st){const q=W.B[bi];if(q.y0<=t&&q.y1>t&&q!==b){add(q);break}}if(o.length>24)break}return o}
function finish(W){
  W.R=mk(hx(W.seed,909));let fk=0;const rr=()=>mk(hx(W.seed,910,++fk));   // every part has its own dice, so another future never changes the past
  for(const p of W.P)if(p){if(p.d===Infinity&&p.left){p.dx=Math.max(p.left+.2,p.d0);p.d=p.dx;p.lost=1}if(p.d===Infinity)p.d=p.d0}
  haunting(W,rr());rhyme(W,rr());watchers(W,rr());dogs(W,rr());prophecy(W,rr());smallThings(W);sams(W,rr());bark(W,rr());relics(W,rr());deerline(W);
  for(const p of W.P)if(p)p.ev.sort((a,b)=>W.E[a].t-W.E[b].t||a-b);
  for(const a of W.EY.values())a.sort((x,y)=>W.E[x].t-W.E[y].t||x-y);
  for(const s of W.saga)s.ev.sort((a,b)=>W.E[a].t-W.E[b].t||a-b);
  for(const l of W.lots)if(l.ev)l.ev.sort((a,b)=>W.E[a].t-W.E[b].t);
  W.big=W.E.filter(e=>e&&e.w>=6).map(e=>e.id).sort((a,b)=>W.E[a].t-W.E[b].t);W.done=1}

/* someone with a history, but not the same someone every time */
/* how tangled up somebody was, as far as could be told at the time */
const starAt=(W,p,t)=>t<W.EB[5]&&p.s5!==undefined?p.s5:p.star,sgsAt=(W,p,t)=>t<W.EB[5]&&p.g5!==undefined?p.g5:p.sgs?p.sgs.length:0;
function notable(W,A,r,s,t){let b=null,bs=-9;for(const p of A){const z=Math.min(starAt(W,p,t),12)*.06+r()-(s&&s.cast.includes(p.id)?1.3:0)-sgsAt(W,p,t)*.09;if(z>bs){bs=z;b=p}}return b}

/* ---------- each other's ghosts ---------- */
function haunting(W,r){
  const t1=yr(W,1996.8+r()*3),yA=yr(W,1712),yB=yr(W,1716),yC=yr(W,1600),c=[];
  for(const p of peopleAt(W,t1,p=>!p.cam&&t1-p.b>21&&t1-p.b<70&&p.lit)){const u=homeAt(W,p,t1);if(!u)continue;const b=W.B[u.b];for(let i=0;i<b.cw;i++){const l=W.lots[b.lot+i];for(const bi of l.st){const q=W.B[bi];if(q.y0>yA||q===b)continue;for(const uid of q.us)for(const[pid,a,z]of W.U[uid].occ){const A=W.P[pid];if(!A.cam&&a<yB-1&&z-a>2&&a-A.b>-1){const m=clamp((a+z)/2,A.b+19,z-.3);if(m>a&&m<z&&m<yB&&m>yC)c.push([p,A,m,l.i])}}}}if(c.length>500)break}
  if(!c.length)return;let best=c[0],bs=-1;for(const x of c){const s=starAt(W,x[0],t1)*.1+starAt(W,x[1],t1)*.16+r()*2+(x[1].lit?1:0)+(x[0].g!==x[1].g?-.3:0);if(s>bs){bs=s;best=x}}
  const[B,A,m,lot]=best,s=saga(W,'haunt','Each other\'s ghosts',{a:A.id,b:B.id});const t0=Math.floor(m)+.93;const ta=t0<m+1&&t0>A.b+18&&t0<A.d?t0:m;
  A.lit=1;B.web=1;const e1=sev(W,s,'saw',ta,{a:A},{w:7,c:0,lot,x:{of:B.id,k:'then'}});e1.b=(homeAt(W,A,ta)||{b:0}).b;
  const mids=[[1745,'maid'],[1872,'seance'],[1953,'pipes'],[2047,'meter'],[2131,'residual'],[2216,'both']];
  for(const[y,k]of mids){const t=yr(W,y+r.r(-6,6));let P=livedAt(W,lot,t,p=>t-p.b>9);if(!P.length)for(const d of[-1,1,-2,2,-3,3]){P=W.lots[lot+d]?livedAt(W,lot+d,t,p=>t-p.b>9):[];if(P.length)break}if(!P.length&&k==='both')P=peopleAt(W,t,p=>t-p.b>9);if(P.length)sev(W,s,'sawbit',t,{a:P.reduce((a,b)=>starAt(W,b,t)>starAt(W,a,t)?b:a)},{w:4,lot,x:{k}})}
  const e2=sev(W,s,'saw',t1,{a:B},{w:7,lot,x:{of:A.id,k:'now'}});e1.x.tw=e2.id;e2.x.tw=e1.id;s.x.e1=e1.id;s.x.e2=e2.id;W.hauntLot=lot}

/* ---------- a counting rhyme, every line of it something that happened ---------- */
function rhyme(W,r){
  const E=k=>{const s=W.sg[k];return s?s.ev.map(i=>W.E[i]):[]},one=(k,ty)=>E(k).find(e=>e.ty===ty)||null,pub=k=>W.pubs&&W.pubs[k]?W.E[W.pubs[k]]:null;const L=[];
  const add=(e,a,b)=>{if(e)L.push([e.id,a,b])};const v=W.sg.sin?W.sg.sin.x.v:'';const sn=one('sin','sin');
  /* [event, ending in "-ell/-ide/…" pairs]: each candidate carries a rhyme sound */
  const C=[];const c=(e,snd,tx)=>{if(e)C.push({e:e.id,snd,tx})};
  if(v==='left'){c(sn,'one','for the girl that they left by the stone');c(sn,'ed','for the girl and her three loaves of bread')}
  if(v==='spring'){c(sn,'ell','for the woman who lived at the well');c(sn,'ow','for the woman asleep in the snow')}
  if(v==='brother'){c(sn,'ame','for the brother who took back the name');c(sn,'ed','for the brother who lay down for dead')}
  c(one('hanged','hanged'),'ee','for the stranger who swung from the tree');c(one('hanged','hanged'),'ope','for the stranger who came to the rope');
  c(one('bell','belllost'),'ell','for the river that swallowed the bell');c(one('bell','bellcast'),'ed','for the bell with the names of the dead');
  c(pub('wolves'),'oor','for the wolf with its foot in the door');c(pub('wolves'),'ow','for the eyes going by in the snow');
  c(pub('sickness'),'ed','for the sickness that sat on the bed');c(pub('sickness'),'oor','for the cross that they chalked on the door');c(pub('flood'),'ee','for the river that thought it was sea');
  c(one('lamp','vanished'),'ight','for the child who went out in the night');c(one('lamp','lamplit'),'ight','for the lamp that is always alight');c(one('lamp','vanished'),'one','for the child who went walking alone');
  c(one('feud','feudstart'),'ight',{stone:'for the stone that began the whole fight',cow:'for the cow that began the whole fight',dog:'for the dog that began the whole fight',goose:'for the goose that began the whole fight',bell:'for the bell that began the whole fight',promise:'for the promise that turned to a fight'}[W.sg.feud.x.over]);
  c(one('feud','feudburn'),'ame','for the barn that went up in a flame');c(one('treasure','goldtruth'),'old','for the fool who goes digging for gold');c(pub('wolves'),'old','for the winter that died of the cold');c(one('starter','starter'),'ed','for the baker who never was dead');
  c(one('herb','herb'),'oor','for the weed by the healing-wife\'s door');c(one('tune','tune'),'ow','for the tune that I don\'t seem to know');
  const by={};for(const x of C)(by[x.snd]=by[x.snd]||[]).push(x);let pairs=[];for(const k in by){const A=r.sh(by[k]);for(let i=0;i<A.length;i++)for(let j=i+1;j<A.length;j++)if(A[i].e!==A[j].e)pairs.push([A[i],A[j],r()])}
  pairs.sort((a,b)=>b[2]-a[2]);const used=new Set(),pick=[];for(const[a,b]of pairs){if(used.has(a.e)||used.has(b.e)||pick.some(p=>p[0].snd===a.snd))continue;pick.push([a,b]);used.add(a.e);used.add(b.e);if(pick.length===3)break}
  if(!pick.length)return;const N=['One','Two','Three','Four','Five','Six'];let n=0;const lines=[];for(const[a,b]of pick)for(const x of[a,b]){lines.push({n:N[n]+' ',tx:x.tx,e:x.e});n++}
  const tmax=Math.max(...lines.map(l=>W.E[l.e].t));const s=saga(W,'rhyme','A counting rhyme',{lines,out:r.k(['and out goes the one with the light','and out you go into the snow','and you are the one who must stay','and nobody\'s counting but you'])});
  const ys=[tmax+9,...[1752,1841,1899,1958,1998,2058,2126,2209].map(y=>yr(W,y))].filter(y=>y>=tmax+5);
  for(const y of ys){const t=y+(h1(W.seed,78,Math.floor(y))-.5)*8;const A=peopleAt(W,t,p=>t-p.b>5&&t-p.b<12);if(!A.length)continue;const a=notable(W,A,mk(hx(W.seed,77,Math.floor(y))),s,t);sev(W,s,'rhyme',t,{a},{sw:1,w:4,c:s.ev.length?undefined:lines[0].e})}}

/* ---------- people who watch the windows across the way ---------- */
function watchers(W,r){
  const s=saga(W,'watch','The ones who watched the windows',{});
  for(const[y,k]of[[1797,'glass'],[1889,'bed'],[1957,'nights'],[1998,'page'],[2043,'cam'],[2134,'contract']]){const t=yr(W,y+r.r(-4,4)+.9);let best=null,bs=-1;
    for(const p of peopleAt(W,t,p=>t-p.b>(k==='bed'?11:22)&&t-p.b<(k==='bed'?24:80)&&p.lit)){const u=homeAt(W,p,t);if(!u||p.cam||h1(p.id,77)<.8)continue;const b=W.B[u.b];for(const d of[3,-3,4,-4,5,-5,6]){const l=W.lots[b.lot+d];if(!l||l.row!==b.row)continue;const q=l.st.map(i=>W.B[i]).find(q=>q.y0<=t&&q.y1>t&&q!==b);if(!q)continue;const us=q.us.filter(i=>W.U[i].occ.some(o=>o[1]<=t&&o[2]>t));if(us.length<(y<1850?1:4))continue;const sc=Math.min(us.length,9)*.1+starAt(W,p,t)*.05+h1(W.seed,p.id,79);if(sc>bs){bs=sc;best=[p,q,us]}}}
    if(!best)continue;const[p,q,us]=best;if(k==='page')p.web=1;const pick=r.sh(us).sort((a,b)=>star1(W,b,t)-star1(W,a,t)).slice(0,6);sev(W,s,'watch',t,{a:p},{sw:2,w:5,c:s.ev.length?undefined:0,x:{k,b:q.id,us:pick}})}}
const star1=(W,uid,t)=>W.U[uid].occ.reduce((a,o)=>o[1]<=t&&o[2]>t?Math.max(a,starAt(W,W.P[o[0]],t)):a,0);

/* ---------- one line of brindle dogs ---------- */
const DOGN={v:sp('Biter Moll Captain Ruff Tansy Gyp Nettle Turk Bran'),t:sp('Juno Pompey Towser Sable Caesar Fan Ranger Duchess'),s:sp('Prince Nell Bounce Jip Flossie General Patch Queenie'),c:sp('Skipper Rusty Duke Peanut Sparky Ginger Lucky Checkers Biscuit Waffles'),m:sp('Mochi Pixel Oat Beans Pickle Tofu Noodle'),y:sp('Error Diesel Volt Sixer Null Gasket'),k:sp('Dog Ash Tin Bones Wolf Friend')};
function dogs(W,r){const D=W.dogs=[];const s=saga(W,'dogs','The brindle dogs',{});let own=W.leader,t=1584.3,nm=W.sg.treasure?W.sg.treasure.x.dog:r.k(DOGN.v),i=0;
  while(t<W.EB[8]-3&&i<140){const life=r.r(9,14);D.push({i,t0:t-1,t1:t+life,nm,own:own?own.id:0});const e=sev(W,s,'pup',t,{a:own,b:i&&D[i-1].own&&W.P[D[i-1].own]!==own?W.P[D[i-1].own]:null},{sw:.4,w:2,c:s.ev.length?undefined:0,x:{i,nm}});D[i].e=e.id;
    const t2=t+r.r(5,8.5);let n=null;if(own&&own.d>t2&&!own.left){const q=r();const A=q<.42?neighborsAt(W,own,t2).filter(p=>t2-p.b>7):q<.7?own.rel.filter(x=>x.t<=t2).map(x=>W.P[x.q]).filter(p=>p.b<t2-7&&p.d>t2&&(!p.left||p.left>t2)&&(!p.arr||p.arr<t2)&&p.homes.length):own.ch.map(c=>W.P[c]).filter(p=>p.b<t2-6&&p.d>t2&&(!p.left||p.left>t2));if(A.length)n=r.k(A)}
    if(!n||n===own){const A=own&&homeAt(W,own,t2-1)?neighborsAt(W,own,Math.min(t2,own.d-.1),1).filter(p=>p.d>t2&&t2-p.b>6&&(!p.left||p.left>t2)):[];n=A.length?r.k(A):null}
    if(!n){const A=peopleAt(W,t2,p=>t2-p.b>7&&t2-p.b<70);n=A.length?notable(W,A,r,s,t2):null}
    if(!n)break;own=n;t=t2;nm=r.k(DOGN[eraC(W,t)]||DOGN.k);i++}
  const l=D[D.length-1],L=W.P[l.own];l.t1=Math.min(W.EB[8]-1,l.t0+12);sev(W,s,'dogleft',l.t1,{a:L&&L.d>l.t1?L:W.P[W.E[W.stayed].r.a]},{w:5,x:{i:l.i,nm:l.nm}})}
const dogAt=(W,p,t)=>W.dogs?W.dogs.find(d=>d.own===p.id&&d.t0+1<=t&&d.t1>t):null;

/* ---------- what somebody said in 1618 and what it turned out to mean ---------- */
const pubE=(...k)=>W=>{for(const x of k)if(W.pubs[x])return W.pubs[x];return 0};
const bldE=k=>W=>{const b=W.B.find(b=>b&&b.k===k);return b?b.e:0};
const PROPH=[['When the river stands up and walks into the houses',pubE('flood','flood2','risen','surge')],['When they tie the night to a post and make it shine',W=>firstOf(W,'gaslight')],['When a man talks to his wife and she is not in the room',W=>firstOf(W,'telephone')],['When there is a room that climbs',bldE('hq1')],['When everyone walks looking into the palm of one hand',W=>firstOf(W,'cell phone')],['When the sea comes up the river to ask for its salt',pubE('flood2','risen')],['When the dead are put to work',W=>firstOf(W,'ghost')],['When it rains ink',pubE('rain')],['When every star comes down and sits in a window, and then goes home again',pubE('quiet')],['When the deer walks in at the front door',W=>{const e=W.E.find(e=>e&&e.ty==='deer'&&e.t>W.EB[7]+6);return e&&e.id}],
 ['When a great grey beast walks up the high street and eats a hat',pubE('elephant')],['When a whale looks in at an upper window',pubE('whale')],['When they give the tower back to the birds',pubE('takedown','handback')],['When the houses go on lighting their own lamps',pubE('goodnight','lights2')],['When there is not one tree, and then there is one',W=>W.path==='ash'?W.quietE||W.pubs.gone3:0],['When nobody owes anybody',pubE('debt','opening','forgiving')],['When they all meet in one room and agree',pubE('enoughvote','longmeeting')],['When a man floats over the church in a basket',pubE('balloon')],['When bread is made by nobody, for nobody, every morning',pubE('bakery2')],['When people go up to bed by boat',pubE('risen')]];
const firstOf=(W,w)=>{const e=W.E.find(e=>e&&e.ty==='first'&&e.x.what===w);return e&&e.id};
/* she says the same things whatever happens; each future makes different ones come true */
function prophecy(W,r){const t=yr(W,1618+r()*9);const A=peopleAt(W,t,p=>t-p.b>24&&p.cl<2&&!p.cam);if(!A.length)return;const a=A.reduce((x,y)=>y.tr[CUR]+y.tr[PIE]+h1(y.id,4)*50>x.tr[CUR]+x.tr[PIE]+h1(x.id,4)*50?y:x);a.star+=4;
  const P=r.ks(PROPH,8).map(([l,f])=>({l,e:f(W)||0}));const s=saga(W,'proph',`What ${a.f} said`,{a:a.id,lines:P});W.proph=s;sev(W,s,'prophecy',t,{a},{w:6,c:0,x:{n:P.length}});for(const x of P)if(x.e&&!s.ev.includes(x.e))s.ev.push(x.e)}

/* ---------- a joke, a cake and a saying, and who had them from whom ---------- */
function smallThings(W){
  const chain=(k,title,y0,n)=>{const r=mk(hx(W.seed,920,hs(k))),s=saga(W,k,title,{});let t=y0,own=null;const B=W.EB;const step=(B[8]-4-y0)/n;for(let i=0;i<n;i++,t=y0+step*i+r.r(-5,5)){let p=null;if(own&&own.d>t&&homeAt(W,own,t)){const A=[...neighborsAt(W,own,t),...own.ch.map(c=>W.P[c])].filter(q=>q.d>t&&t-q.b>9&&q.b<t&&homeAt(W,q,t));if(A.length)p=r.k(A)}
      if(!p){const A=peopleAt(W,t,q=>t-q.b>10&&t-q.b<75);if(!A.length)continue;p=notable(W,A,r,s,t)}
      sev(W,s,k,t,{a:p,b:own&&own!==p&&own.d>t-40?own:null},{sw:.6,w:2.5,c:s.ev.length?undefined:0});own=p}return s};
  chain('cake','Apple cake',yr(W,1641),17);chain('joke','The joke about the miller',yr(W,1652),15);chain('saying','A thing people say',yr(W,1606),13)}

/* ---------- Sam ---------- */
function sams(W,r){const s=W.sg.sam||saga(W,'sam','The same man',{});
  for(const p of W.sams||[]){const a=Math.max(1584.6,p.arr),b=Math.min(p.left||p.d,W.EB[8]+12),n=5+r.i(4);
    for(let i=0;i<n;i++){const t=a+1+(b-a-2)*(i+r())/n;const A=peopleAt(W,t,q=>t-q.b>6&&!q.cam&&q.star>1);const B=A.length?A:peopleAt(W,t,q=>t-q.b>6&&!q.cam);if(!B.length)continue;
      const q=notable(W,B,r,s,t);sev(W,s,'metsam',t,{a:q,b:p},{sw:.8,w:3,c:0,lot:lotAt(W,0,-1).i,x:{said:r.i(12),i:p.sam}})}}
  W.samCount=3+W.cyc+hx(W.seed,3)%38;
  /* he was there */const seen=[];for(const g of W.saga)for(const i of g.ev){const e=W.E[i];if(e.w>=6&&g.k!=='sam')seen.push(i)}for(const k in W.pubs)if(!seen.includes(W.pubs[k]))seen.push(W.pubs[k]);W.samSaw=[...new Set(seen)].sort((a,b)=>W.E[a].t-W.E[b].t)}
const samAt=(W,t)=>W.sams?W.sams.find(p=>p.arr<=t&&(p.left||p.d)>t):null;

/* ---------- what people cut into the apple tree ---------- */
function bark(W,r){const C=[];for(const u of W.N)if(u&&u.t>yr(W,1600)&&u.t<W.EB[8]){const a=W.P[u.a],b=W.P[u.b];const st=starAt(W,a,u.t)+starAt(W,b,u.t);if(h1(u.id,31)<.004+Math.min(st,14)*.007)C.push({t:u.t-r()*.8,a:a.id,b:b.id,k:'love'})}
  for(const e of W.E)if(e&&(e.ty==='affair'||e.ty==='pined')&&h1(e.id,32)<.03)C.push({t:e.t+.2,a:e.r.a,b:e.r.b,k:e.ty,e:e.id});
  C.sort((a,b)=>a.t-b.t);W.bark=C;
  const s=saga(W,'tree','The apple tree',{});const B=W.EB,A=(t,f)=>{const P=peopleAt(W,t,p=>t-p.b>7&&(!f||f(p)));return P.length?notable(W,P,mk(hx(W.seed,930,Math.floor(t))),s,t):null};
  for(const[t,k,f]of[[1585.3,'planted',null],[yr(W,1601.7),'fruit',p=>yr(W,1601)-p.b<14],[B[1]+(B[2]-B[1])*.9,'split'],[B[2]+(B[3]-B[2])*.5,'graft'],[B[3]+(B[4]-B[3])*.3,'railing'],[B[4]+(B[5]-B[4])*.35,'bench'],[B[4]+(B[5]-B[4])*.72,'chained'],[B[5]+(B[6]-B[5])*.5,'sensors'],[B[6]+(B[7]-B[6])*.15,'dome'],[B[7]+2.3,'dome2'],[B[7]+33,'windfall']]){const a=A(t,f);if(a)sev(W,s,'tree',t+.6-(t%1)*.6,{a},{sw:1,w:k==='planted'||k==='dome2'?5:3.5,c:s.ev.length?undefined:0,lot:lotAt(W,0,-1).i,x:{k}})}}

/* ---------- things from the last time around ---------- */
function relics(W,r){const P=W.prev;if(!P||!P.relics||!P.relics.length)return;const s=saga(W,'relic','Things in the ground',{});
  const ys=[1586,1603,1629,1668,1719,1794,1862,1909,1961,1999,2052,2119,2188];P.relics.slice(0,ys.length).forEach((q,i)=>{const t=yr(W,ys[i]+r.r(-2,5));const A=peopleAt(W,t,p=>t-p.b>8);if(!A.length)return;const a=A.reduce((x,y)=>starAt(W,y,t)*.1+h1(y.id,i+50)>starAt(W,x,t)*.1+h1(x.id,i+50)?y:x);const ob=thing(W,'relic',q.as,t,null,{to:a,tie:1,saga:'relic',x:{real:q}});sev(W,s,'relic',t,{a},{w:5,c:s.ev.length?undefined:0,o:ob,x:{i,k:q.k}})})}
/* what this cycle leaves in the ground for the next */
function leftovers(W){const o=[];const add=(k,as,was,t,who)=>o.push({k,as,was,t:Math.floor(t),who:who||'',town:W.town});const E=(s,ty)=>W.sg[s]?W.sg[s].ev.map(i=>W.E[i]).find(e=>e.ty===ty):null;
  const st=E('statue','statue');if(st)add('foot','a stone foot as long as a man\'s arm','the left foot of the statue on the green',st.t,full(W.P[st.r.a]));
  add('mirror','a flat black stone that shows your face','somebody\'s phone',2031,'');add('sign','a blue plate with white marks nobody can read','a street sign: ONE WAY',1957,'');
  const bl=E('bell','bellcast');if(bl)add('bell','a great cup of green metal, upside down, with marks around the rim','the bell with the names of the dead in it',bl.t,full(W.P[bl.r.a]));
  const kx=E('keybox','boxmade');if(kx)add('key','a small toothed rod','a key',kx.t,full(W.P[kx.r.a]));add('coin','a round of metal with a man\'s face worn flat','twenty-five cents',1988,'');
  const ss=W.sg.starter;if(ss)add('jar','a jar of grey dust that smells, faintly, of bread',`the starter called ${ss.x.nm}`,1611,full(W.P[W.E[ss.ev[0]].r.a]));
  const lp=E('lamp','lamplit');if(lp)add('lamp','a little clay boat with a burned lip','the lamp from the window',lp.t,full(W.P[lp.r.a]));
  const bk=E('book','novel');if(bk)add('page','a leaf of something pale, covered in rows of ants',`the last page of ${W.sg.book.x.nm}`,bk.t,full(W.P[bk.r.a]));
  add('bone','a white bone that will not burn','a plastic fork',2024,'');add('wire','a vine made of copper, growing straight down','the riser cable of the tower',1926,'');
  const sn=W.sg.sin;if(sn)add('token',sn.x.v==='brother'?'two halves of a coin that fit':'two halves of an apple-wood token that fit','the two halves, together again',1584,'');
  add('box','a box under the roots of an apple tree','the last box',W.E[W.lastbox?W.O[W.lastbox].ev[0]||W.lastday:W.lastday].t,full(W.P[W.last]));
  return{seed:W.seed,cyc:W.cyc,town:W.town,last:full(W.P[W.last]),relics:mk(hx(W.seed,414)).sh(o)}}
function deerline(W){const s=saga(W,'deer','The white deer',{});for(const e of W.E)if(e&&e.ty==='deer'){s.ev.push(e.id);if(!e.sg)e.sg=s.id}if(!s.ev.length)W.saga.pop()}
const nextSeed=s=>hx(s,0x5A17)>>>0;
