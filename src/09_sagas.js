/* ============================================================
   Threads: stories no single person lives long enough to see whole.
   Each is a chain of events decades or centuries apart, cast from
   whoever is actually alive, and preferring people already caught up
   in another thread, so the threads knot together.
   ============================================================ */
function saga(W,k,title,o={}){const s={id:W.saga.length,k,title,ev:[],cast:[],obs:[],lots:[],x:o,docs:[]};W.saga.push(s);W.sg=W.sg||{};W.sg[k]=s;return s}
function sev(W,s,ty,t,r,o={}){if(o.c===undefined&&s.ev.length)o.c=s.ev[s.ev.length-1];if(o.w===undefined)o.w=7;
  /* nobody plays two parts in the same scene */
  const sn=[];for(const k in r){const p=r[k];if(!p||Array.isArray(p))continue;if(sn.includes(p)){const q=W.live.length>3?part_(W,t,null,{min:18,not:sn}):null;if(q)r[k]=q;else{delete r[k];continue}}sn.push(r[k])}
  const sw=o.sw===undefined?3:o.sw;const e=ev(W,ty,t,r,o);e.sg=s.id;s.ev.push(e.id);
  for(const k in r){const A=Array.isArray(r[k])?r[k]:[r[k]];for(const p of A)if(p&&k!=='all'){p.star+=sw;(p.sgs=p.sgs||[]);if(!p.sgs.includes(s.id))p.sgs.push(s.id);if(!s.cast.includes(p.id))s.cast.push(p.id)}}
  if(e.lot>=0&&!s.lots.includes(e.lot))s.lots.push(e.lot);return e}
/* find someone for a part: heirs of earlier parts first, then people already in a story, then anybody who fits */
function part_(W,t,f,o={}){const ok=p=>here(p)&&!p.sam&&!p.cam&&p.d0>t+.05&&(!o.min||t-p.b>=o.min)&&(!o.max||t-p.b<=o.max)&&(!o.not||!o.not.includes(p))&&(!f||f(p));
  if(o.of)for(const a of Array.isArray(o.of)?o.of:[o.of]){if(!a)continue;const c=descAll(W,a,ok,14);if(c.length){const p=c.reduce((x,y)=>y[0].star>x[0].star?y:x)[0];guard(W,p,t+(o.live||2));return p}}
  if(o.only)return null;let best=null,bs=-1;const n=Math.min(W.live.length,o.n||160);for(let i=0;i<n;i++){const p=W.live[W.live.length<=n?i:W.R.i(W.live.length)];if(!ok(p))continue;const s=Math.min(p.star,14)*.12+W.R()+(o.s?o.s(p):0)-(p.sgs&&p.sgs.length>4?2:0);if(s>bs){bs=s;best=p}}
  if(best)guard(W,best,t+(o.live||2));return best}
const HD=(W,k)=>W.house[k]&&W.house[k].cur?W.P[W.house[k].cur]:null;
/* people who lived on a lot at a time in the past */
function livedAt(W,lot,t,f){const L=W.lots[lot],o=[];for(const bi of L.st){const b=W.B[bi];if(b.y0<=t&&b.y1>t)for(const uid of b.us)for(const[pid,a,z]of W.U[uid].occ)if(a<=t&&z>t){const p=W.P[pid];if(!f||f(p))o.push(p)}}return o}
function outsider(W,f,g,b,o={}){const p=person(W,{f,l:o.l||'',g,b,tr:newTraits(W.R),look:newLook(W.R,null,null,FOLK[0]),cl:0,folk:FOLK[0]});p.out=1;p.d0=b+60;return p}
const token=(W,nm,t,to,o={})=>thing(W,o.k||'token',nm,t,o.by||null,{to,tie:1,saga:o.saga||'',x:o.x||{}});

function setupSagas(W){
  const r=W.R,B=W.EB,H=W.house,Y=(i,f,j=0)=>B[i]+(B[i+1]-B[i])*f+(j?r.r(-j,j):0);
  const put=(t,f)=>at(W,t,(W,t2)=>f(t2));
  const OPT=['hanged','lamp','statue','book','herb','bell','treasure','keybox','letter','face','locked','capsule','banns'];
  const on=W.sagaOn={};for(const k of['sin','feud','starter','tune'])on[k]=1;const pick=r.sh(OPT);for(const k of pick.slice(0,10))on[k]=1;
  W.deadLetters=[];

  /* ---------- 1. what the founders did ---------- */
  {const v=r.k(['left','spring','brother']),s=saga(W,'sin',{left:'The girl at the stone',spring:'The woman at the spring',brother:'The name he took'}[v],{v});
   const A=HD(W,r()<.6?'mill':'orchard'),heads=['mill','orchard','word','heal','hearth','forge'].map(k=>HD(W,k));W.leader=A;
   put(1584.29,t=>{let D;
     if(v==='left'){D=outsider(W,r.k(['Ysel','Nan','Merrit','Petronel','Sabine']),'f',1584.29-r.r(6,9));D.d=1584.3+r.r(48,66)}
     else if(v==='spring'){D=outsider(W,r.k(['Old Maud','Mother Ebb','Granny Thirl','Old Wenna']),'f',1584-r.r(66,79));D.d=1585.03;D.cause='the first winter'}
     else{D=outsider(W,A.f,A.g,A.b-2.4,{l:A.l});D.d=1584.24;D.cause='the road';D.tr=A.tr;s.x.real=r.k(FN[0][A.g==='f'?2:1].filter(n=>n!==A.f));A.alias=s.x.real+' '+A.l}
     s.x.d=D.id;const e=sev(W,s,'sin',v==='brother'?1584.24:t,{a:A,d:D,all:heads.filter(p=>p!==A)},{s:1,kn:heads,w:9,c:0,x:{v}});
     const e2=sev(W,s,'oath',t+.31,{a:A,all:heads.filter(p=>p!==A)},{s:1,kn:heads,w:7,x:{v}});
     const ob=thing(W,'oath','paper with seven marks on it',t+.31,HD(W,'word'),{saga:'sin'});ob.src=e2.id;ob.hold=1;s.obs.push(ob.id);hide(W,ob,lotAt(W,0,SPOT.church[0]).i,t+3.9,'buried',HD(W,'word'),{e:e2});
     const half=token(W,v==='brother'?'half of a cut coin':'half of a carved apple-wood token',t,HD(W,'word'),{saga:'sin'});s.obs.push(half.id);s.x.half=half.id});
   put(Y(1,.24,3),t=>{const a=part_(W,t,p=>p.kn!==0&&(p.sec||[]).includes(s.ev[0]),{min:40})||heads.find(here),b=HD(W,'heal');if(a&&b&&a!==b)sev(W,s,'slip',t,{a,b},{w:5,s:1,kn:[b],x:{v}})});
   put(Y(2,.2,4),t=>{const g=r()<.5?'f':'m';const p=arrival(W,t,{g,age:r.r(22,30),l:H.stray.sur,f:firstName(r,g,Math.floor(t-25),null),folk:FOLK[0],cl:1,hs:'stray'});p.look.mg=H.stray.mark;p.look.mk=H.stray.mark;p.lit=1;household(W,[p],t);p.keep=1;guard(W,p,t+30);
     H.stray.heads.push([p.id,t,Infinity]);H.stray.cur=p.id;H.stray.first=p.id;const ob=token(W,v==='brother'?'half of a cut coin':'half of a carved apple-wood token',1584.2,p,{saga:'sin'});ob.x.other=1;s.obs.push(ob.id);s.x.half2=ob.id;
     p.are=ev(W,'arrived',t,{a:p},{w:3,x:{from:'over the hills',why:'a question',folk:'hill'}}).id;p.from='over the hills';
     const w=HD(W,'word');if(w)sev(W,s,'stranger',t+.2,{a:p,b:w},{x:{v}});if(w)sev(W,s,'hidhalf',t+.24,{a:w,b:p},{s:1,kn:[w],w:6,x:{v}})});
   put(Y(3,.79,4),t=>{const a=part_(W,t,p=>/bricklayer|mill hand|teamster|stevedore|undertaker/.test(p.job),{min:18,max:60})||part_(W,t,null,{min:18}),b=part_(W,t,p=>p.lit,{of:W.P[H.word.first],min:25,max:75})||HD(W,'word');const ob=W.O[s.obs[0]];ob.hold=0;
     if(a&&b){const L=lotAt(W,0,SPOT.church[0]),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,'shoring up the church',null,a);give(W,ob,{g:W.org.hall?W.org.hall.id:0,lot:undefined},'framed and hung in the hall',t+.2);ob.at={g:W.org.hall?W.org.hall.id:0};sev(W,s,'misread',t+.12,{a:b,b:a},{x:{v}})}});
   put(Y(4,.86,3),t=>{const a=part_(W,t,p=>p.lit,{of:W.P[H.stray.first],min:20,max:70})||HD(W,'stray'),b=part_(W,t,p=>/librarian|teacher|reporter|clerk/.test(p.job),{min:22})||HD(W,'word');if(a&&b)sev(W,s,'matched',t,{a,b},{w:8,x:{v}})});
   put(Y(5,.55,4),t=>{const a=part_(W,t,p=>p.cl>=2,{min:30}),b=HD(W,'stray');if(a&&b)sev(W,s,'apology',t,{a,b},{x:{v}})});
   put(Y(6,.5,5),t=>{const b=part_(W,t,null,{of:W.P[H.stray.first],min:18})||HD(W,'stray');if(b)sev(W,s,'ghosttells',t,{b,g:A},{w:8,x:{v}})});
   s.x.end=1}

  /* ---------- 2. the feud ---------- */
  {const s=saga(W,'feud','',{over:r.k(['stone','cow','dog','goose','bell','promise'])});const X=()=>HD(W,'mill'),Yh=()=>HD(W,'orchard');s.title=`The ${H.mill.sur}s and the ${H.orchard.sur}s`;
   const yng=(k,t,o={})=>part_(W,t,p=>!o.g||p.g===o.g,{of:W.P[H[k].first],min:17,max:32,only:0,...o});
   put(Y(1,.22,4),t=>{const a=X(),b=Yh();const c=part_(W,t,p=>p!==a&&p!==b,{min:6,max:11});if(!a||!b)return;const e=sev(W,s,'feudstart',t,{a,b},{c:0,x:{over:s.x.over}});bond(W,a,b,'enemy',9,t,e);if(c){guard(W,c,t+45);const e2=sev(W,s,'feudtruth',t-.01,{a:c,b:a,d:b},{s:1,kn:[c],w:7,c:0,x:{over:s.x.over}});e.c.push(e2.id);e2.fx.push(e.id);s.x.kid=c.id}});
   put(Y(1,.52,5),t=>{const a=yng('orchard',t),b=X();if(a&&b&&a!==b){const e=sev(W,s,'feudburn',t,{a,b},{w:8,s:1,kn:[a],x:{over:s.x.over}});e.pubk=1;const v=cast(W,p=>t-p.b<13&&t-p.b>3&&p.d0>t&&p.hh&&b.hh&&p.hh===b.hh&&!p.keep,60);if(v&&r()<.6){kill(W,v,t+.001,'the barn fire',{c:e,w:7});e.r.dead=[v.id]}}});
   put(Y(1,.86,4),t=>{const a=X(),b=Yh();if(a&&b)sev(W,s,'feudcourt',t,{a,b},{w:5,x:{over:s.x.over}})});
   put(Y(2,.27,4),t=>{const a=part_(W,t,p=>single(W,p),{of:W.P[H.mill.first],min:18,max:27})||yng('mill',t);if(!a)return;const b=part_(W,t,p=>p!==a&&single(W,p)&&fits(a,p)&&!related(W,a,p),{of:W.P[H.orchard.first],min:18,max:29});if(!b)return;const e=sev(W,s,'feudlove',t,{a,b,c:X(),d:Yh()},{x:{over:s.x.over}});if(single(W,a)&&single(W,b))wed(W,a,b,t+.1,{met:'the orchard wall, at night',c:e,w:4});s.x.love=[a.id,b.id]});
   put(Y(2,.68,4),t=>{const a=yng('mill',t,{g:'m'}),b=yng('orchard',t,{g:'m',not:[a]});if(!a||!b)return;const z=r()<.4?2:r()<.5?1:0;const e=sev(W,s,'feudduel',t,{a,b},{x:{out:z,over:s.x.over}});if(z===2){const d=b.keep?a:b;if(!d.keep){e.x.dead=d.id;kill(W,d,t+.002,'a duel',{c:e,w:6})}else e.x.out=1}});
   put(Y(3,.27,4),t=>{const a=X(),b=Yh();if(a&&b)sev(W,s,'feudswindle',t,{a,b},{x:{over:s.x.over}})});
   put(Y(3,.76,3),t=>{const a=yng('orchard',t,{max:50}),b=X();if(a&&b){setJob(W,a,'mill hand',t-.1,W.org.mill);sev(W,s,'feudstrike',t,{a,b},{c:W.pubs&&W.pubs.strike||undefined})}});
   put(Y(4,.24,4),t=>{const a=yng('mill',t,{min:28,max:66}),b=yng('orchard',t,{min:28,max:66,not:[a]});if(a&&b)sev(W,s,'feudvote',t,{a,b},{w:6,x:{won:r()<.5?1:0,by:r.n(3,41)}})});
   put(Y(4,.55,4),t=>{const a=Yh(),b=X();if(a&&b)sev(W,s,'holdout',t,{a,b},{w:8})});
   put(Y(4,.87,2),t=>{const a=yng('mill',t,{min:15,max:45}),b=yng('orchard',t,{min:15,max:60,not:[a]});if(a&&b){a.web=b.web=1;sev(W,s,'flamewar',t,{a,b},{x:{over:s.x.over}})}});
   put(Y(5,.6,5),t=>{const a=X(),b=Yh();if(a&&b)sev(W,s,'feudoffer',t,{a,b},{x:{n:r.n(3,90)}})});
   put(Y(6,.43,4),t=>{const a=part_(W,t,null,{of:W.P[H.orchard.first],min:18}),g=W.P[H.mill.first],h=W.P[H.orchard.first];const sx=W.E[s.ev.find(i=>W.E[i].ty==='feudstart')]||null;if(!a)return;const g1=sx?W.P[sx.r.a]:g,g2=sx?W.P[sx.r.b]:h;const e=sev(W,s,'ghostfeud',t,{a,g:g1,h:g2},{x:{over:s.x.over}});
     if(s.x.kid)put(t+1.4,t2=>{const b=part_(W,t2,null,{of:W.P[H.mill.first],min:14,not:[a]})||part_(W,t2,null,{min:18,not:[a]});const e2=sev(W,s,'truthout',t2,{a,b,g:W.P[s.x.kid]},{w:8,x:{over:s.x.over}});const tr=s.ev.map(i=>W.E[i]).find(e=>e.ty==='feudtruth');if(tr){tr.pub=t2;e2.c.push(tr.id)}})});
   put(Y(7,.86,2),t=>{const a=part_(W,t,null,{of:W.P[H.mill.first],min:9}),b=part_(W,t,p=>p!==a,{of:W.P[H.orchard.first],min:9});if(a&&b)sev(W,s,'lastfire',t,{a,b},{w:8,x:{over:s.x.over}})})}

  /* ---------- 3. the starter: one jar of dough, fed every day for six hundred years ---------- */
  {const s=saga(W,'starter','The starter',{nm:r.k(['Old Tom','Mother','Gurgle','the Beast','Bess','Himself'])});
   const step=(t,k,o={})=>put(t,t2=>{const a=o.a?o.a(t2):HD(W,'hearth');if(a)sev(W,s,'starter',t2,{a,b:o.b?o.b(t2):null},{w:o.w||5,x:{k,nm:s.x.nm}})});
   put(1611+r.n(0,3)+.8,t=>{const a=HD(W,'hearth');if(!a)return;const ob=thing(W,'starter',`crock of starter called ${s.x.nm}`,t,a,{to:a,tie:1,saga:'starter'});s.obs.push(ob.id);s.x.o=ob.id;sev(W,s,'starter',t,{a},{w:6,c:0,x:{k:'born',nm:s.x.nm},o:ob})});
   const pupil=t=>part_(W,t,p=>p.org===W.org.bakery.id||/baker/.test(p.job),{min:13,max:40})||part_(W,t,null,{min:13,max:30});
   step(Y(1,.62,4)+.04,'bed');step(Y(2,.62,1)+.06,'fire',{b:pupil});step(Y(2,.44),'hat',{a:pupil});step(Y(3,.41),'soup',{b:t=>part_(W,t,p=>p.cl<2,{min:16})});step(Y(4,.18,2),'line');step(Y(4,.64,3),'almost',{b:pupil});step(Y(4,.89,1),'web');step(Y(5,.08)+.25,'share',{b:t=>part_(W,t,null,{min:18})});step(Y(6,.35,4),'illegal',{b:t=>part_(W,t,p=>/compliance|repo|brand/.test(p.job),{min:22})});step(Y(6,.8,3),'cell');step(B[7]+.5,'quiet');step(Y(7,.55,2),'acorn');step(Y(7,.88,1),'dried',{w:7})}

  /* ---------- 4. the tune ---------- */
  {const s=saga(W,'tune','The tune',{nm:''});const CH=W.tune=[];   // who hummed it, and who they got it from
   const carry=t=>{for(let i=CH.length-1;i>=0;i--){const p=W.P[CH[i][1]];if(here(p)&&p.d0>t)return p}return null};
   const pass=(t,k,q,o={})=>{const a=o.a||carry(t);const e=sev(W,s,'tune',t,{a:q,b:a&&a!==q?a:null},{w:o.w||5,x:{k,nm:s.x.nm,...o.x}});CH.push([t,q.id,k]);q.hum=1;guard(W,q,t+12);return e};
   put(Y(1,.3,5),t=>{const a=part_(W,t,p=>p.g==='f'&&p.ch.some(i=>here(W.P[i])&&t-W.P[i].b<7),{min:19,max:42,live:12})||part_(W,t,p=>p.g==='f',{min:19,live:12});if(!a)return;const c=a.ch.map(i=>W.P[i]).find(q=>here(q)&&t-q.b<9);s.x.maker=a.id;s.x.kid=c?c.id:0;const e=sev(W,s,'tune',t,{a,b:c||null},{c:0,w:7,x:{k:'made'}});CH.push([t,a.id,'made']);a.hum=1;if(c){at(W,t+3,()=>{if(here(c)){CH.push([W.y+.1,c.id,'child']);c.hum=1;guard(W,c,W.y+30)}})}});
   /* handed on every twenty years or so, mostly without anyone noticing */
   for(let y=Y(1,.3)+16;y<B[8]-6;y+=r.r(15,25))put(y,t=>{const a=carry(t);let q=null;if(a){q=a.ch.map(i=>W.P[i]).find(c=>here(c)&&t-c.b<30&&!c.hum&&c.d0>t+10)||a.ch.flatMap(i=>W.P[i].ch).map(i=>W.P[i]).find(c=>here(c)&&t-c.b<20&&c.d0>t+10)||near(W,a,10).find(c=>t-c.b<34&&c.d0>t+10&&!c.hum)}
     if(!q)q=part_(W,t,null,{min:5,max:30,live:20});if(q&&q!==a)pass(t,a?'heard':'wall',q,{w:2.5})});
   const musician=(t,j)=>part_(W,t,p=>j.test(p.job),{min:18,max:60})||part_(W,t,p=>p.tr[WIT]>55,{min:18,max:50});
   put(Y(2,.33,3)+.5,t=>{const q=musician(t,/fiddler|peddler|bargeman/);if(q){s.x.nm=`${W.P[s.x.maker]?W.P[s.x.maker].f:'Joan'}'s Reel`;pass(t,'reel',q)}});
   put(Y(2,.72,3),t=>{const q=W.org.church&&orgCur(W,W.org.church);if(q)pass(t,'hymn',q)});
   put(Y(3,.5,3),t=>{const q=musician(t,/piano|actor|music/);if(q){s.x.nm='Come Home by the River';pass(t,'parlor',q)}});
   put(Y(4,.23,3),t=>{const q=musician(t,/musician|bartender|waitress/);if(q){s.x.nm='River Home Blues';pass(t,'record',q)}});
   put(Y(4,.86,2),t=>{const q=part_(W,t,p=>t-p.b<40,{min:13,max:40});if(q){q.web=1;pass(t,'midi',q)}});
   put(Y(5,.42,3),t=>{const q=musician(t,/influencer|podcaster|musician/);if(q)pass(t,'viral',q)});
   put(Y(6,.3,3),t=>{const q=HD(W,'mill');if(q)pass(t,'mark',q)});put(Y(6,.38,3),t=>{const q=part_(W,t,p=>p.g==='f'&&p.ch.some(i=>here(W.P[i])&&t-W.P[i].b<6),{min:20});if(q)pass(t,'fined',q,{w:6})});
   put(B[7]+.03,t=>{const q=carry(t)||part_(W,t,null,{min:6});if(q)pass(t,'dark',q,{w:6})});put(Y(7,.6,2),t=>{const q=carry(t)||part_(W,t,null,{min:6});if(q)pass(t,'watch',q)})}

  /* ---------- the wrong man ---------- */
  if(on.hanged){const s=saga(W,'hanged','',{});let N=null,K=null,Wt=null,J=null,R=null;const t0=Y(1,.62,8)+.7;
   put(t0-3,t=>{N=arrival(W,t,{g:'m',age:r.r(30,44),l:r.k(['Loon','Farr','Scant','Hollow','Ashpole','Marl']),cl:0,folk:FOLK[0]});N.keep=0;guard(W,N,t0+1);setJob(W,N,r.k(['charcoal burner','peddler','ropemaker']),t);const d=person(W,{f:firstName(r,'f',1650,null),l:N.l,g:'f',b:t-r.r(5,11),pa:N,tr:newTraits(r,N),look:newLook(r,N),cl:0,folk:FOLK[0]});d.d0=t+48;d.arr=t;enter(W,d,t);s.x.girl=d.id;household(W,[N,d],t);N.are=d.are=ev(W,'arrived',t,{a:N,b:d},{w:2,x:{from:'the salt road',why:'nothing they would say',folk:'hill'}}).id;s.x.n=N.id;s.title=`The hanging of ${full(N)}`});
   put(t0,t=>{if(!N||!here(N))return;K=part_(W,t,p=>p.hs&&p!==HD(W,'word')&&p.tr[HON]<62,{min:22,max:55,live:9})||part_(W,t,null,{min:22,live:9});const V=part_(W,t,p=>p!==K&&!p.keep&&p.hh!==N.hh,{min:18,max:70,not:[K,N]});Wt=part_(W,t,null,{min:14,max:50,live:20,not:[K,N,V]});J=HD(W,'mill')===K?HD(W,'orchard'):HD(W,'mill');R=HD(W,'word');if(!K||!V||!Wt||!J)return;
     const e=sev(W,s,'crime',t,{a:K,b:V,c:Wt},{s:1,kn:[K,Wt],w:8,c:0,x:{why:r.i(5)}});kill(W,V,t+.0005,'a blow to the head, by the ford',{c:e,w:6});deadAt(W,V,t);K.star+=4;
     const e2=sev(W,s,'accused',t+.03,{a:J,b:N,c:Wt},{w:7,x:{proof:r.i(5)}});const e3=sev(W,s,'hanged',t+.09,{a:N,b:J,c:Wt,d:K},{w:9,c:e2,lot:lotAt(W,0,-1).i,x:{words:r.i(6)}});kill(W,N,t+.091,'the rope',{c:e3,w:6});deadAt(W,N,t);if(!W.famous.includes(N))W.famous.push(N);
     const d=W.P[s.x.girl];if(here(d)){const to=HD(W,'heal');if(to&&to.hh){joinHH(W,d,to.hh,t+.1);bond(W,d,to,'raised',9,t,e3);ev(W,'orphan',t+.1,{a:d,b:to},{w:5,x:{n:1,kin:0},c:e3})}}
     put(t+1.05,t2=>{if(here(Wt))sev(W,s,'flowers',t2,{a:Wt,b:N},{w:5,s:1,kn:[Wt],c:e3})});
     put(t+r.r(5,17),t2=>{const R2=HD(W,'word');if(here(K)&&R2&&R2!==K){const e4=sev(W,s,'confessed',t2,{a:K,b:R2,c:N},{w:8,s:1,kn:[K,R2],c:e});learn(R2,e);const u=homeU(W,R2);const ob=thing(W,'confession','folded confession',t2,R2,{saga:'hanged'});ob.src=e4.id;ob.hold=1;s.obs.push(ob.id);s.x.o=ob.id;s.x.k=K.id;const L=lotAt(W,0,SPOT.church[1]);hide(W,ob,L.i,t2+.02,'wall',R2,{e:e4})}})});
   for(const[f,k]of[[Y(1,.93),'daughter'],[Y(2,.5),'why'],[Y(3,.5),'day'],[Y(4,.4),'florist'],[Y(5,.4),'app'],[Y(6,.5),'plastic'],[Y(7,.6),'weeds']])put(f,t=>{const a=part_(W,t,null,{of:Wt||undefined,min:9,max:70});if(a&&N)sev(W,s,'flowersday',t,{a,b:N},{w:3.5,x:{k}})});
   put(Y(2,.7,4),t=>{const a=part_(W,t,p=>p.lit&&p.cl>=2,{min:30,max:75});if(a&&N&&K){W.histo=a.id;sev(W,s,'villain',t,{a,b:N},{w:5})}});
   put(Y(3,.7,4),t=>{const a=part_(W,t,p=>/actor|reporter|typesetter|music/.test(p.job),{min:20})||part_(W,t,null,{min:20});if(a&&N)sev(W,s,'penny',t,{a,b:N},{w:5,x:{nm:`The Fiend of ${W.town}`}})});
   put(Y(4,.67,4)+.8,t=>{const a=part_(W,t,null,{min:7,max:13});if(a&&N)sev(W,s,'mask',t,{a,b:N},{w:4})});
   put(Y(4,.9,3),t=>{const ob=s.x.o&&W.O[s.x.o];if(!ob||!N)return;ob.hold=0;const a=part_(W,t,p=>/plumber|electrician|super|pastor|janitor|librarian/.test(p.job),{min:20})||part_(W,t,null,{min:20});if(!a)return;const L=lotAt(W,0,SPOT.church[1]),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,'mending the vestry wall',null,a);a.web=1;const c=s.ev.map(i=>W.E[i]).find(e=>e.ty==='crime');const cf=s.ev.map(i=>W.E[i]).find(e=>e.ty==='confessed');if(c)c.pub=t+.2;if(cf)cf.pub=t+.2;const d=part_(W,t,null,{of:W.P[s.x.girl],min:18,only:1});sev(W,s,'cleared',t+.2,{a,b:N,c:d,k:K},{w:9})});
   put(Y(5,.45,4),t=>{const a=part_(W,t,p=>/podcaster|reporter|influencer/.test(p.job),{min:20})||part_(W,t,null,{min:20});if(a&&N)sev(W,s,'podcast',t,{a,b:N,k:K},{w:5})});
   put(Y(6,.35,4),t=>{const a=part_(W,t,p=>/ghost|memory|dream/.test(p.job),{min:22})||part_(W,t,null,{min:22});if(a&&N)sev(W,s,'attraction',t,{a,g:N},{w:7})});
   put(Y(7,.62,2),t=>{const a=part_(W,t,null,{min:5,max:12})||part_(W,t,null,{min:5});if(a&&N)sev(W,s,'bogey',t,{a,b:N},{w:5})})}

  /* ---------- the lamp ---------- */
  if(on.lamp){const s=saga(W,'lamp','The lamp in the window',{});const t0=Y(1,.42,9)+.83;let C=null,M=null,lot=-1;
   put(t0,t=>{C=part_(W,t,p=>p.ma&&here(W.P[p.ma])&&!p.keep&&!W.lots[homeB(W,p)?homeB(W,p).lot:0].rsv,{min:5,max:10,live:30});if(!C)return;M=W.P[C.ma];const b=homeB(W,M);lot=b.lot;guard(W,M,t+21);W.lampLot=lot;W.lampFrom=t;const e=sev(W,s,'vanished',t,{a:C,b:M},{w:8,c:0,lot,x:{how:r.i(4)}});depart(W,C,t+.001,'nobody knows',{c:e,w:1});C.vanish=1;C.d0=t+r.r(44,63);sev(W,s,'lamplit',t+.02,{a:M,b:C},{w:6,lot});s.x.c=C.id;s.x.m=M.id;
     sev(W,s,'vanishtruth',t+.004,{a:C},{w:6,s:1,kn:[C],lot,x:{how:e.x.how}})});
   for(let y=t0+22;y<B[7];y+=r.r(27,46))put(y,t=>{if(lot<0)return;let A=[];for(const d of[0,1,-1,2,-2]){const l=W.lots[lot+d];if(!l||!l.b)continue;for(const u of W.B[l.b].us){const h=W.U[u].hh;if(h)A.push(...h.ms.filter(p=>t-p.b>20&&p.d0>t+3))}if(A.length)break}if(!A.length)return;A.sort((a,b)=>b.star-a.star);const a=A[0];guard(W,a,t+10);sev(W,s,'lampkeep',t,{a,b:C},{w:3.5,lot,x:{n:Math.floor(t-t0)}})});
   put(Y(3,.72,5),t=>{if(!C)return;const g=r()<.5?'f':'m',p=arrival(W,t,{g,age:r.r(21,33),cl:1});p.anc=C.id;household(W,[p],t);p.are=ev(W,'arrived',t,{a:p},{w:3,x:{from:'the coast',why:'a story of her grandmother\'s',folk:p.folk[0]}}).id;const k=s.ev.map(i=>W.E[i]).filter(e=>e.ty==='lampkeep').pop();const b=k&&here(W.P[k.r.a])?W.P[k.r.a]:part_(W,t,null,{min:20});if(b)sev(W,s,'lampback',t+.1,{a:p,b,c:C},{w:8,lot})});
   put(B[7]+.04,t=>{const a=part_(W,t,p=>{const b=homeB(W,p);return b&&Math.abs(b.lot-lot)<=3},{min:9})||part_(W,t,null,{min:9});if(a)sev(W,s,'lampdark',t,{a,b:C},{w:9,lot});W.lampTo=B[8]-.4})}

  /* ---------- the statue of the wrong man ---------- */
  if(on.statue){const s=saga(W,'statue','The statue on the green',{});
   put(Y(2,.62)+4.1,()=>{});const t0=Y(3,.18,4)+.6;let Hh,T;
   put(t0,t=>{Hh=part_(W,t,p=>p.g==='m'&&p.cl>=2,{min:28,max:55,live:18});T=part_(W,t,p=>p.g==='f'&&p.cl===0,{min:17,max:28,live:30});const V=part_(W,t,null,{min:3,max:9,live:30});if(!Hh||!T)return;s.x.h=Hh.id;s.x.t=T.id;const e=sev(W,s,'heropublic',t,{a:Hh,b:V},{w:7,c:0,lot:lotAt(W,0,10).i});const e2=sev(W,s,'herotrue',t-.0005,{a:T,b:V,c:Hh},{w:8,s:1,kn:[T,Hh],c:0,lot:lotAt(W,0,10).i});e.c.push(e2.id);T.star+=4;
     const d=thing(W,'diary',`diary of ${full(T)}`,t,T,{to:T,saga:'statue'});d.src=e2.id;s.obs.push(d.id);d.onFind=(W,f,t2)=>{if(t2>1950){e2.pub=t2;sev(W,s,'petition',t2+.3,{a:f,b:T,c:Hh},{w:7})}}});
   put(t0+r.r(3,7),t=>{if(Hh)sev(W,s,'statue',t,{a:Hh,b:T&&here(T)?T:null},{w:7,lot:lotAt(W,0,-2).i});W.statue=t});
   put(Y(4,.56,4),t=>{const a=part_(W,t,null,{min:15,max:19}),b=part_(W,t,p=>p!==a,{min:15,max:19});if(a&&Hh)sev(W,s,'headstolen',t,{a,b,c:Hh},{w:5,lot:lotAt(W,0,-2).i})});
   put(Y(5,.7,4),t=>{const a=HD(W,'mill');if(a&&Hh)sev(W,s,'statuelobby',t,{a,b:Hh},{w:4,lot:lotAt(W,0,-2).i})});
   put(Y(7,.45,3),t=>{const a=part_(W,t,null,{min:9});if(a&&Hh)sev(W,s,'scarecrow',t,{a,b:Hh},{w:5,lot:lotAt(W,0,-2).i})})}

  /* ---------- the book about the neighbors ---------- */
  if(on.book){const s=saga(W,'book','',{});let N,A=[];
   put(Y(3,.62,5),t=>{N=part_(W,t,p=>p.lit&&!p.keep,{min:26,max:55,live:9,s:p=>p.tr[WIT]/60+p.tr[CUR]/90});if(!N)return;A=[...new Set([...near(W,N,14),...ties(W,N,['friend','enemy','rival'])])].filter(p=>p!==N&&grown(p,t)&&okT(t,p)).slice(0,14);A=r.ks(A,3);while(A.length<3){const q=part_(W,t,null,{min:20,not:[N,...A]});if(!q)break;A.push(q)}
     s.x.nm=r.k([`The House by the ${r.k(['Mill','River','Crossing'])}`,'The Good Neighbors',`A Street in ${W.town}`,'What the Stairs Heard','The Lamplighters','Everybody Knows']);s.title=`“${s.x.nm}”`;s.x.n=N.id;s.x.chars=A.map(p=>[p.id,firstName(r,p.g,1850,null),r.k(sp('Grimble Fairlow Pargeter Slope Winnow Tuck Merriman Dredge Lovelace Crisp Bundle Havisack'))]);N.star+=6;
     const e=sev(W,s,'novel',t,{a:N,b:A[0],c:A[1],d:A[2]},{w:8,c:0,x:{nm:s.x.nm}});const ob=thing(W,'book',`first printing of ${s.x.nm}`,t,N,{to:N,saga:'book'});ob.src=e.id;s.obs.push(ob.id);
     put(t+.3,t2=>{const a=A.find(p=>here(p));if(a)sev(W,s,'novelmad',t2,{a,b:N},{w:5,x:{nm:s.x.nm}})})});
   put(Y(4,.48,4),t=>{const a=part_(W,t,p=>/teacher|librarian|reporter/.test(p.job),{min:22});if(a&&N)sev(W,s,'bookfound',t,{a,b:N},{w:6,x:{nm:s.x.nm}});if(N&&!W.famous.includes(N))W.famous.push(N)});
   put(Y(4,.66,3),t=>{const a=part_(W,t,null,{min:13,max:16});if(a&&N)sev(W,s,'bookschool',t,{a,b:N},{w:4,x:{nm:s.x.nm}})});
   put(Y(4,.88,2),t=>{const a=part_(W,t,p=>p.lit,{min:14,max:50});if(a&&N){a.web=1;sev(W,s,'bookfan',t,{a,b:N},{w:4,x:{nm:s.x.nm}})}});
   put(Y(5,.36,4),t=>{const a=part_(W,t,p=>A.some(q=>p.star>0),{of:A[0],min:20});if(a&&N)sev(W,s,'bookshow',t,{a,b:N},{w:5,x:{nm:s.x.nm}})});
   put(Y(6,.28,4),t=>{const a=part_(W,t,p=>p.tr[PIE]>45,{min:22});if(a&&N)sev(W,s,'bookcult',t,{a,b:N},{w:6,x:{nm:s.x.nm}})});
   put(Y(7,.35,3),t=>{const a=part_(W,t,p=>p.lit,{min:18}),b=part_(W,t,null,{min:6,max:13});if(a&&N){if(b)b.lit=1;sev(W,s,'booklesson',t,{a,b,c:N},{w:6,x:{nm:s.x.nm}})}});
   put(Y(7,.9,1),t=>{const a=part_(W,t,null,{min:6});if(a&&N)sev(W,s,'bookpage',t,{a,b:N},{w:6,x:{nm:s.x.nm}})})}

  /* ---------- the healer's weed ---------- */
  if(on.herb){const s=saga(W,'herb','The weed by the spring',{nm:r.k(['widow\'s ease','marrowmint','stillwort','fever-daisy','grey balm'])});const h=()=>HD(W,'heal');
   const st=(t,k,f,w)=>put(t,t2=>{const R=f(t2);if(R&&R.a)sev(W,s,'herb',t2,R,{w:w||5,x:{k,nm:s.x.nm}})});
   put(Y(1,.12,3),t=>{const a=h();if(a)sev(W,s,'herb',t,{a},{c:0,w:5,x:{k:'found',nm:s.x.nm}})});
   st(Y(1,.68,5),'witch',t=>{const a=h(),b=part_(W,t,p=>p.tr[PIE]>50&&p!==a,{min:28});if(b)s.x.acc=b.id;return{a,b}},8);st(Y(1,.7,1)+6,'asked',t=>({a:h(),b:s.x.acc&&here(W.P[s.x.acc])?W.P[s.x.acc]:part_(W,t,null,{min:28})}),6);
   st(Y(2,.36,4),'copied',t=>({a:part_(W,t,p=>/apothecary|surgeon|clerk|merchant/.test(p.job),{min:24}),b:h()}));st(Y(3,.6,4),'tonic',t=>({a:part_(W,t,p=>p.tr[AMB]>50&&p.tr[HON]<60,{min:24}),b:h()}));st(Y(4,.45,4),'pill',t=>({a:part_(W,t,p=>/pharmacist|doctor|secretary/.test(p.job),{min:25}),b:h()}));
   st(Y(5,.62,4),'price',t=>({a:HD(W,'mill'),b:part_(W,t,p=>p.cl<2,{min:30})}),6);st(Y(6,.4,4),'patent',t=>({a:h(),b:HD(W,'mill')}),7);st(Y(7,.3,3),'journal',t=>({a:h()||part_(W,t,null,{min:16})}),7);st(Y(7,.8,2),'over',t=>({a:part_(W,t,null,{min:8})}),5)}

  /* ---------- the bell ---------- */
  if(on.bell){const s=saga(W,'bell','The bell under the river',{});let ob=null;const lot=lotAt(W,0,SPOT.church[1]).i;
   put(Y(1,.5,3)+2,t=>{const a=HD(W,'forge');if(!a)return;ob=thing(W,'bell','bell with names cast in it',t,a,{saga:'bell'});s.obs.push(ob.id);ob.at={g:W.org.church.id};ob.ch.push([t,0,'hung in the church',0,lot,W.org.church.id]);const P=W.pubs&&W.pubs.sickness?W.E[W.pubs.sickness].r.dead.slice(0,24):[];s.x.names=P;sev(W,s,'bellcast',t,{a},{c:W.pubs&&W.pubs.sickness||0,w:7,lot,x:{n:P.length},o:ob})});
   put(Y(1,.74)+.02,t=>{if(!ob)return;const a=part_(W,t,p=>p.g==='m',{min:18,max:55});ob.at={river:1};ob.ch.push([t,0,'lost in the river',0,lotAt(W,0,11).i,0]);sev(W,s,'belllost',t,{a},{c:W.pubs&&W.pubs.flood||undefined,w:7,lot:lotAt(W,0,11).i,o:ob})});
   for(const f of[Y(2,.3),Y(2,.85),Y(3,.45)])put(f+r.r(-6,6),t=>{const a=part_(W,t,null,{min:8});if(a&&ob)sev(W,s,'bellheard',t,{a},{w:4,lot:lotAt(W,0,11).i,o:ob})});
   put(Y(3,.75,3),t=>{if(!ob)return;const a=part_(W,t,p=>/stevedore|bricklayer|engineer|mill hand/.test(p.job),{min:18});ob.at={g:W.org.hall.id};ob.ch.push([t,0,'dredged up by the bridge crew',0,lotAt(W,0,11).i,W.org.hall.id]);sev(W,s,'bellfound',t,{a},{w:7,lot:lotAt(W,0,11).i,o:ob})});
   put(Y(4,.32,2),t=>{const a=part_(W,t,p=>/janitor|night|clerk/.test(p.job),{min:30})||part_(W,t,null,{min:40});if(ob&&a)sev(W,s,'bellhid',t,{a},{w:6,s:1,kn:[a],lot:lotAt(W,0,-5).i,o:ob})});
   put(Y(6,.25,3),t=>{const a=HD(W,'mill');if(ob&&a)sev(W,s,'bellmark',t,{a},{w:4,o:ob})});put(B[7]+7.3,t=>{const a=part_(W,t,null,{min:12});if(ob&&a)sev(W,s,'bellwater',t,{a},{w:6,lot:lotAt(W,0,-5).i,o:ob})});
   put(Y(7,.93,1),t=>{const a=part_(W,t,null,{min:6});if(ob&&a){ob.at={lot:lotAt(W,0,-5).i,wall:'fell and was left'};sev(W,s,'bellfell',t,{a},{w:6,lot:lotAt(W,0,-5).i,o:ob})}})}

  /* ---------- four hundred years of holes ---------- */
  if(on.treasure){const s=saga(W,'treasure','The founder\'s gold',{dog:r.k(['Biter','Moll','Captain','Ruff','Penny','Tansy'])});let ob;const spot=lotAt(W,0,r.k([-3,1,4,7,13,14]));
   put(1586+r()*6+.6,t=>{const a=W.leader&&here(W.leader)?W.leader:HD(W,'mill');if(!a)return;ob=thing(W,'dogbox','small box with a collar in it',t,a,{saga:'treasure'});ob.hold=1;s.obs.push(ob.id);const e=sev(W,s,'goldtruth',t,{a},{s:1,kn:[a],w:6,c:0,lot:spot.i,x:{dog:s.x.dog}});ob.src=e.id;hide(W,ob,spot.i,t,'buried',a,{e})});
   put(Y(1,.45,4),t=>{const a=part_(W,t,p=>p.tr[WIT]>50,{min:18,max:60});if(a)sev(W,s,'goldrumor',t,{a},{w:5,lot:spot.i})});
   for(const[f,k]of[[Y(2,.12,4),0],[Y(2,.8,4),1],[Y(3,.65,4),2],[Y(4,.2,3),3]])put(f,t=>{const a=part_(W,t,null,{min:16,max:60}),b=friendOf(W,a||{rel:[]},t)||part_(W,t,p=>p!==a,{min:16,max:60});if(a)sev(W,s,'golddig',t,{a,b:b!==a?b:null},{w:4.5,x:{k},lot:spot.i})});
   put(Y(4,.78,4),t=>{const a=part_(W,t,null,{min:9,max:15});if(!a||!ob)return;ob.hold=0;const h=spot.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,spot,t,'digging where the grown-ups had stopped',null,a);const e=sev(W,s,'goldfound',t+.02,{a},{w:7,lot:spot.i,x:{dog:s.x.dog}});const tr=s.ev.map(i=>W.E[i]).find(e=>e.ty==='goldtruth');if(tr)tr.pub=t})}

  /* ---------- a key and a box that never meet ---------- */
  if(on.keybox){const s=saga(W,'keybox','The key and the box',{});let kO,bO,A,D;
   put(Y(2,.4,5),t=>{A=part_(W,t,p=>/clockmaker|smith|lawyer|cooper|surgeon/.test(p.job),{min:28,max:60,live:6})||part_(W,t,p=>p.lit,{min:28,live:6});if(!A)return;D=folkOf(W,A,t,8).find(p=>p.g==='f')||part_(W,t,p=>p.g==='f'&&p!==A,{min:10,max:40});A.lit=1;const e=sev(W,s,'boxmade',t,{a:A,b:D},{w:6,c:0,s:1,kn:[A]});bO=thing(W,'lockbox','small locked box',t,A,{to:A,tie:1,saga:'keybox'});kO=thing(W,'key','key that opens nothing anyone owns',t,A,{to:A,tie:1,saga:'keybox'});bO.src=kO.src=e.id;s.obs.push(kO.id,bO.id);
     put(t+3+r()*9,t2=>{const n=D&&here(D)?D:part_(W,t2,null,{min:16});if(n&&kO.at.p)give(W,kO,n,'given, with instructions to ask about it later',t2);const m=part_(W,t2,p=>p!==n&&p!==A,{min:20});if(m)give(W,bO,m,'sold by mistake with the furniture',t2+.3)})});
   put(Y(4,.88,2),t=>{if(!kO||!bO)return;const k=kO.at&&kO.at.p&&here(W.P[kO.at.p])?W.P[kO.at.p]:part_(W,t,null,{min:20});if(!k)return;if(!kO.at.p||kO.at.p!==k.id)give(W,kO,k,'found in a drawer',t-.3);const b=near(W,k,20).find(p=>homeB(W,p)===homeB(W,k)&&p.hh!==k.hh&&grown(p,t))||part_(W,t,p=>p!==k,{min:20});if(!b)return;give(W,bO,b,'bought at a flea market for four dollars',t-.1);guard(W,k,t+5);guard(W,b,t+5);sev(W,s,'samebuilding',t,{a:k,b},{w:7,s:1,kn:[]})});
   put(Y(7,.52,2),t=>{if(!bO)return;const a=part_(W,t,null,{min:8,max:15})||part_(W,t,null,{min:8});if(!a)return;give(W,bO,a,'found in an empty apartment',t);const e=sev(W,s,'boxopened',t+.01,{a,b:A,c:D},{w:8});bO.gone=t;const m=s.ev.map(i=>W.E[i]).find(e=>e.ty==='boxmade');if(m)m.pub=t})}

  /* ---------- a letter that takes its time ---------- */
  if(on.letter){const s=saga(W,'letter','The letter behind the sorting case',{});let A,Bb,ob;
   put(Y(3,.42,1)+1,t=>{const w=W.pubs&&W.pubs.war2?W.E[W.pubs.war2]:null;A=w&&w.r.went?w.r.went.map(i=>W.P[i]).find(p=>p.d>t&&single(W,p)):null;if(!A)A=part_(W,t,p=>single(W,p),{min:18,max:30});if(!A)return;Bb=part_(W,t,p=>single(W,p)&&fits(A,p)&&!related(W,A,p)&&p!==A,{min:18,max:30,live:30});if(!Bb)return;A.lit=Bb.lit=1;const e=sev(W,s,'lostletter',t,{a:A,b:Bb},{w:7,c:0,s:1,kn:[A]});ob=thing(W,'letter',`letter addressed to ${full(Bb)}`,t,A,{saga:'letter'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);const st=W.B.find(b=>b&&b.k==='station'&&b.y1===Infinity);hide(W,ob,st?st.lot:lotAt(W,0,-5).i,t,'behind the sorting case',A,{e});
     put(t+2+r()*2,t2=>{if(here(Bb))sev(W,s,'nosword',t2,{a:Bb,b:A},{w:5})})});
   put(Y(4,.52,4),t=>{if(!ob)return;ob.hold=0;const a=part_(W,t,p=>/mail carrier|janitor|carpenter|electrician/.test(p.job),{min:20})||part_(W,t,null,{min:20});if(!a)return;const L=W.lots[ob.at.lot],h=L&&L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,'moving the old sorting case',null,a);const b=part_(W,t,null,{of:Bb,min:16})||part_(W,t,null,{min:60});if(b){give(W,ob,b,'delivered',t+.05);const e=sev(W,s,'deliveredlate',t+.05,{a,b,c:A,d:Bb},{w:8,x:{yrs:Math.floor(t-ob.t)}});const l=s.ev.map(i=>W.E[i]).find(e=>e.ty==='lostletter');if(l)l.pub=t}})}

  /* ---------- one woman's face ---------- */
  if(on.face){const s=saga(W,'face','The woman in the picture',{});let F,P_,ob;
   put(Y(2,.7,4),t=>{F=part_(W,t,p=>p.g==='f',{min:19,max:34});P_=part_(W,t,p=>p!==F&&p.tr[WIT]>40,{min:22,max:60});if(!F||!P_)return;s.x.f=F.id;const e=sev(W,s,'sat',t,{a:F,b:P_},{w:6,c:0,x:{why:r.i(4)}});ob=thing(W,'portrait',`portrait of a woman looking at something to the left`,t,P_,{to:P_,tie:1,saga:'face',x:{f:F.id}});ob.src=e.id;s.obs.push(ob.id);F.star+=5});
   const st=(f,k,g)=>put(f,t=>{const a=g(t);if(a&&F)sev(W,s,'face',t,{a,b:F},{w:5,x:{k}})});
   st(Y(3,.55,5),'bar',t=>W.org.inn&&orgCur(W,W.org.inn));st(Y(4,.4,4),'soap',t=>part_(W,t,p=>/ad writer|artist|secretary/.test(p.job),{min:24}));st(Y(4,.88,2),'who',t=>{const a=part_(W,t,p=>p.lit,{min:16,max:60});if(a)a.web=1;return a});st(Y(5,.48,4),'app',t=>part_(W,t,p=>/engineer|product|prompt/.test(p.job),{min:22}));st(Y(6,.3,4),'voice',t=>part_(W,t,null,{of:F,min:20}));st(Y(7,.4,3),'wall',t=>part_(W,t,null,{min:6}))}

  /* ---------- the locked doors ---------- */
  if(on.locked){const s=saga(W,'locked','The locked doors',{});let O_,W1;
   put(Math.floor(Y(3,.55))+.09,t=>{O_=HD(W,'mill');const m=W.org.mill.id;W1=part_(W,t,p=>p.org===m,{min:15,max:40,live:40});if(!O_||!W1)return;const e=sev(W,s,'doors',t-.003,{a:O_,b:W1},{w:8,s:1,kn:[O_,W1],c:0,lot:lotAt(W,0,7).i});const e2=disaster(W,'millfire',t,{dead:.028,max:31,n0:7,fled:1,f:p=>p.org===m&&p!==W1,c:e});s.ev.push(e2.id);e2.sg=s.id;e2.r.witness=W1.id;W1.ev.push(e2.id);W.mfire=e2;
     put(t+.2,t2=>{const j=part_(W,t2,p=>/lawyer|physician|policeman/.test(p.job),{min:28});const d=e2.r.dead.map(i=>W.P[i]).sort((a,b)=>b.b-a.b)[0];sev(W,s,'inquest',t2,{a:j,b:d||W1,c:O_},{w:7,x:{}})});
     const ob=thing(W,'ledger','payroll ledger with a note in the margin',t,O_,{saga:'locked'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);hide(W,ob,lotAt(W,0,8).i,t+.1,'wall',O_,{e})});
   put(Y(4,.49,4),t=>{const ob=W.O[s.obs[0]];if(!ob)return;ob.hold=0;const a=part_(W,t,p=>/secretary|janitor|bookkeeper|city clerk/.test(p.job),{min:19});if(!a)return;const L=lotAt(W,0,8),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,'clearing the old records room',null,a);else give(W,ob,a,'found',t);sev(W,s,'ledger',t+.04,{a,b:W1,c:O_},{w:7})});
   put(Y(4,.89,2),t=>{const a=part_(W,t,p=>p.lit,{of:W1,min:18,max:70});if(a&&W.mfire){a.web=1;const e=sev(W,s,'memorialpage',t,{a,c:O_},{w:6});const d=s.ev.map(i=>W.E[i]).find(e=>e.ty==='doors');if(d)d.pub=t}});
   put(Y(6,.15,3),t=>{const a=HD(W,'mill');if(a&&W.mfire)sev(W,s,'remembrance',t,{a},{w:5})})}

  /* ---------- a box for a hundred years from now ---------- */
  if(on.capsule){const s=saga(W,'capsule','The hundred-year box',{});let ob;const lot=lotAt(W,0,-4);
   put(Y(3,.6,4),t=>{const a=part_(W,t,p=>p.cl>=2,{min:30}),k=[];for(let i=0;i<3;i++){const c=part_(W,t,p=>p.lit&&!k.includes(p)&&p!==a,{min:i?20:8,max:i?80:13});if(c)k.push(c)}if(!a)return;s.x.w=k.map(p=>p.id);const e=sev(W,s,'capsule',t,{a,all:k},{w:5,c:0,lot:lot.i,x:{to:Math.floor(t)+100}});for(const p of k){p.star+=2;(p.sgs=p.sgs||[]).push(s.id)}ob=thing(W,'capsule','copper box to be opened in a hundred years',t,a,{saga:'capsule'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);hide(W,ob,lot.i,t,'buried',a,{e});s.x.t=t;
     put(t+100,t2=>{ob.hold=0;const m=orgCur(W,W.org.hall)||part_(W,t2,null,{min:30}),b=part_(W,t2,p=>p!==m,{of:k[0],min:7})||part_(W,t2,null,{min:20});if(!m)return;const h=lot.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,lot,t2,'with a band playing',null,m);const e2=sev(W,s,'capsuleopen',t2+.01,{a:m,b,all:k},{w:7,lot:lot.i});sev(W,s,'capsuleagain',t2+.3,{a:b},{w:5,lot:lot.i,c:e2,x:{to:Math.floor(t2)+100}})})});
   put(Y(6,.62,4),t=>{const a=HD(W,'mill');if(a&&s.ev.length>1)sev(W,s,'capsulesold',t,{a},{w:5,lot:lot.i})})}

  /* ---------- the banns the parson would not read ---------- */
  if(on.banns){const s=saga(W,'banns','The banns nobody would read',{});
   put(Y(2,.08,3),t=>{const a=part_(W,t,p=>single(W,p)&&p.ma,{min:19,max:28});if(!a)return;const b=part_(W,t,p=>p!==a&&single(W,p)&&p.g!==a.g&&!related(W,a,p)&&p.ma&&p.pa,{min:18,max:28});const R=orgCur(W,W.org.church);if(!b||!R||R===a||R===b)return;const F=W.P[a.pa]||W.P[a.ra],M=W.P[b.ma];b.ra=F?F.id:b.ra;
     const e=sev(W,s,'bannstruth',t-.01,{a:M,b:F,c:b,d:R},{w:6,s:1,kn:[R,M].filter(Boolean),c:0});sev(W,s,'bannsrefused',t,{a,b,c:R},{w:7,c:e});a.nowed=1;put(t+r.r(8,22),t2=>{if(here(a)||here(b))sev(W,s,'bannsafter',t2,{a:here(a)?a:b,b:here(a)?b:a},{w:5})})});
   put(Y(4,.87,3),t=>{const a=part_(W,t,p=>p.lit,{of:W.sg.banns.ev.length?W.P[W.E[W.sg.banns.ev[1]].r.b]:null,min:20,max:75});if(a&&s.ev.length>1){a.web=1;const e=sev(W,s,'bannstree',t,{a},{w:6});W.E[s.ev[0]].pub=t}})}
}
const newWorld0=newWorld;newWorld=function(seed,cyc,prev){const W=newWorld0(seed,cyc,prev);W.sagas=W=>{setupSagas(W);publicTimes(W)};return W};
