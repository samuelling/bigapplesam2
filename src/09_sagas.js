/* ============================================================
   Threads: stories no single person lives long enough to see whole.

   None of them is a fixed plot. Each cycle draws a different set of
   kinds of story (a wrong, a feud, an absence, a promise, a mistake on
   a map…), makes up the premise of each one out of parts, and then
   lets it run: every few decades the thread looks at what is possible
   right then (who is alive, who knows, where the thing is hidden, what
   century it is) and takes one turn. The next turn depends on that one.
   Parts go first to people already caught up in another thread, so
   they knot together.
   ============================================================ */
function saga(W,k,title,o={}){W.sg=W.sg||{};let key=k,n=2;while(W.sg[key])key=k+(n++);const s={id:W.saga.length,k:key,fam:k,title,ev:[],cast:[],obs:[],lots:[],x:o,used:{},docs:[]};W.saga.push(s);W.sg[key]=s;return s}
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
const jobP=(W,t,re,o={})=>part_(W,t,p=>re.test(p.job),{min:18,max:72,...o})||part_(W,t,null,{min:18,max:72,...o});
const HD=(W,k)=>W.house[k]&&W.house[k].cur?W.P[W.house[k].cur]:null;
function livedAt(W,lot,t,f){const L=W.lots[lot],o=[];for(const bi of L.st){const b=W.B[bi];if(b.y0<=t&&b.y1>t)for(const uid of b.us)for(const[pid,a,z]of W.U[uid].occ)if(a<=t&&z>t){const p=W.P[pid];if(!f||f(p))o.push(p)}}return o}
function outsider(W,f,g,b,o={}){const p=person(W,{f,l:o.l||'',g,b,tr:newTraits(W.R),look:newLook(W.R,null,null,FOLK[0]),cl:0,folk:FOLK[0]});p.out=1;p.d0=b+60;return p}
const medS=(W,t)=>{const c=eraC(W,t),y=can(W,t);return c==='c'?(y<1946?'1':y<1985?'2':y<1995?'3':y<2006?'4':'5'):c};
const G1=(W,key,t,r)=>gen(r||W.R,key,medS(W,t));
const coming=(W,t)=>t<W.EB[8]-3;

/* ---------- turns ---------- */
const BEAT={};
/* beat(family, event, eras it can happen in, weight, what it does, {if, max, end}) */
const beat=(fam,k,eras,w,f,o={})=>{(BEAT[fam]=BEAT[fam]||[]).push({k,eras,w,f,...o})};
function weave(W,s,t0,gap=[24,58]){const r=W.R;const step=(W,t)=>{if(s.over)return;const c=eraC(W,t);let P=(BEAT[s.fam]||[]).filter(b=>b.eras.includes(c)&&(s.used[b.k]||0)<(b.max||1)&&(!b.if||b.if(W,s,t))),e=null;
    while(!e&&P.length){let tot=0;for(const b of P)tot+=b.w/(1+(s.used[b.k]||0));let q=r()*tot,b=P[0];for(const x of P)if((q-=x.w/(1+(s.used[x.k]||0)))<0){b=x;break}
      e=b.f(W,s,t,r);if(e){s.used[b.k]=(s.used[b.k]||0)+1;s.last=b.k;if(b.end)s.over=1}else P=P.filter(x=>x!==b)}
    const nt=t+r.r(gap[0],gap[1])*(e?1:.4)*(c==='k'?.42:c==='v'?.8:1);if(coming(W,nt))at(W,nt,step)};at(W,t0,step)}
const say=(W,s,ty,t,ro,o)=>{for(const k in ro)if(ro[k]===null||ro[k]===undefined){if(k==='a')return null;delete ro[k]}return sev(W,s,ty,t,ro,o)};
const evOf=(W,s,ty)=>{for(const i of s.ev)if(W.E[i].ty===ty)return W.E[i];return null};
const kinOfP=(W,t,pid,o={})=>pid?part_(W,t,o.f||null,{of:W.P[pid],min:16,only:1,...o}):null;

const FAM={};
/* ============ what the founders did ============ */
const SINS={left:'The girl at the stone',spring:'The woman at the spring',brother:'The name he took',lots:'The short straw',graves:'The stones they moved',seed:'The half they owed'};
FAM.sin=(W)=>{const r=W.R,B=W.EB,H=W.house,Y=(i,f)=>B[i]+(B[i+1]-B[i])*f,put=(t,f)=>at(W,t,(W,t2)=>f(t2));
  const v=r.k(Object.keys(SINS)),s=saga(W,'sin',SINS[v],{v});const ks=['mill','orchard','word','heal','hearth','forge'];const A=HD(W,r.k(ks)),heads=ks.map(k=>HD(W,k));W.leader=A;
  s.x.token=v==='brother'?'half of a cut coin':r.k(['half of a carved apple-wood token','half of a blue bead','half of a clay seal','half of a bone button','half of a small carved bird']);s.x.tok2=s.x.token.replace('half of a ','');s.x.holiday={left:'the Three Loaves',spring:'Blanket Day',brother:'the Swearing',lots:'the Fair Draw',graves:'Stone Day',seed:'Halving Day'}[v];
  const F=W.EB[1];put(F+.29,t=>{let D;
    if(v==='left')D=outsider(W,gen1(r,sp('Ysel Nan Merrit Petronel Sabine Linnet Aldith Wilmot')),'f',t-r.r(6,9)),D.d=t+r.r(48,66);
    else if(v==='spring')D=outsider(W,r.k(['Old Maud','Mother Ebb','Granny Thirl','Old Wenna','Old Gisla']),'f',t-r.r(66,79)),D.d=F+1.03,D.cause='the first winter';
    else if(v==='brother'){D=outsider(W,A.f,A.g,A.b-2.4,{l:A.l});D.d=F+.24;D.cause='the road';D.tr=A.tr;s.x.real=r.k(FN[0][A.g==='f'?2:1].filter(n=>n!==A.f));A.alias=s.x.real+' '+A.l}
    else if(v==='lots')D=outsider(W,r.k(sp('Alder Hew Osric Ingram Wystan')),'m',t-r.r(27,38),{l:r.k(sp('Loan Marl Pinder Thorn Yare'))}),D.d=t+r.r(20,34);
    else if(v==='graves')D=outsider(W,r.k(['the Old People','the First Ones']),'m',F-204),D.d=F-154;
    else D=outsider(W,r.k(sp('Edda Runa Marthe Ilse Gudrun')),'f',t-r.r(30,44)),D.d=F+2.1,D.cause='the second winter';
    s.x.d=D.id;s.x.ppl={d:D.id};sev(W,s,'sin',v==='brother'?F+.24:t,{a:A,d:D,all:heads.filter(p=>p!==A)},{s:1,kn:heads,w:9,c:0,x:{v}});
    const e2=sev(W,s,'oath',t+.31,{a:A,all:heads.filter(p=>p!==A)},{s:1,kn:heads,w:7,x:{v}});
    const ob=thing(W,'oath','paper with seven marks on it',t+.31,HD(W,'word'),{saga:'sin'});ob.src=e2.id;ob.hold=1;s.obs.push(ob.id);hide(W,ob,lotAt(W,0,SPOT.church[0]).i,t+3.9,'buried',HD(W,'word'),{e:e2});
    const half=thing(W,'token',s.x.token,t,null,{to:HD(W,'word'),tie:1,saga:'sin'});s.obs.push(half.id)});
  if(r()<.75)put(Y(1,r.r(.12,.34)),t=>{const a=part_(W,t,p=>(p.sec||[]).includes(s.ev[0]),{min:40})||heads.find(here),b=r()<.6?HD(W,'heal'):part_(W,t,null,{min:16});if(a&&b&&a!==b)sev(W,s,'slip',t,{a,b},{w:5,s:1,kn:[b],x:{v}})});
  if(r()<.55)put(Y(1,r.r(.3,.95)),t=>{const a=part_(W,t,null,{min:6,max:11}),b=part_(W,t,null,{min:50});if(a)say(W,s,'singame',t,{a,b},{w:4,x:{v}})});
  const tS=Y(1,.45)+r()*(Y(2,.75)-Y(1,.45));
  put(tS,t=>{const g=r()<.5?'f':'m';const p=arrival(W,t,{g,age:r.r(22,30),l:H.stray.sur,f:firstName(r,g,Math.floor(t-25-W.sh),null),folk:FOLK[0],cl:1,hs:'stray'});p.look.mg=p.look.mk=H.stray.mark;p.lit=1;household(W,[p],t);p.keep=1;guard(W,p,t+30);
    H.stray.heads.push([p.id,t,Infinity]);H.stray.cur=p.id;H.stray.first=p.id;const ob=thing(W,'token',s.x.token,F+.2,null,{to:p,tie:1,saga:'sin'});s.obs.push(ob.id);
    p.are=ev(W,'arrived',t,{a:p},{w:3,x:{from:'over the hills',why:'a question',folk:'hill'}}).id;p.from='over the hills';
    const w=HD(W,'word');if(!w)return;sev(W,s,'stranger',t+.2,{a:p,b:w},{x:{v}});
    if(r()<.6)sev(W,s,'hidhalf',t+.24,{a:w,b:p},{s:1,kn:[w],w:6,x:{v}});else{sev(W,s,'toldstray',t+.3,{a:w,b:p},{s:1,kn:[w,p],w:7,x:{v}});s.x.told=1}});
  const tM=Math.max(tS+20,Y(2,.45))+r()*(Y(4,.35)-Math.max(tS+20,Y(2,.45)));
  put(tM,t=>{const a=jobP(W,t,/bricklayer|mill hand|teamster|stevedore|undertaker|gravedigger|plumber|carpenter/),b=part_(W,t,p=>p.lit,{of:W.P[H.word.first],min:25,max:75})||part_(W,t,p=>p.lit&&p!==a,{min:25});const ob=W.O[s.obs[0]];ob.hold=0;
    if(a&&b){const L=lotAt(W,0,SPOT.church[0]),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,r.k(['shoring up the church','chasing a mole','digging a drain','looking for the gas main']),null,a);const g=W.org.hall&&W.org.hall.t<t?W.org.hall.id:W.org.church.id;give(W,ob,{g},'framed and hung up where everyone could see it',t+.2);ob.at={g};sev(W,s,'misread',t+.12,{a:b,b:a},{x:{v}});s.x.tM=t;
      let y=t;for(let i=0;i<1+r.i(3);i++){y+=r.r(25,80);if(y<B[7])put(y,t2=>{const q=part_(W,t2,null,{min:12});if(q)sev(W,s,'holiday',t2,{a:q},{w:3.5,x:{v,n:Math.floor(t2-t)}})})}}});
  const matched=r()<.78;if(matched)put(Math.max(tM+8,Y(4,r.r(.84,.9))),t=>{const a=part_(W,t,p=>p.lit,{of:W.P[H.stray.first],min:20,max:70})||HD(W,'stray'),b=jobP(W,t,/librarian|teacher|reporter|clerk/,{of:W.P[H.word.first]});if(a&&b){a.web=b.web=1;s.x.match=t;sev(W,s,'matched',t,{a,b},{w:8,x:{v}})}});
  if(matched&&r()<.65)put(Y(5,r.r(.3,.8)),t=>{const a=part_(W,t,p=>p.cl>=2,{min:30}),b=HD(W,'stray');if(a&&b)sev(W,s,'apology',t,{a,b},{x:{v}})});
  if(!matched||r()<.6)put(Y(6,r.r(.25,.8)),t=>{const b=part_(W,t,null,{of:W.P[H.stray.first],min:18})||HD(W,'stray');if(b)sev(W,s,'ghosttells',t,{b,g:A},{w:8,x:{v}})})};
const gen1=(r,A)=>A[Math.floor(r()*A.length)];

/* ============ two families ============ */
const CAUSES=['stone','cow','dog','goose','bell','promise','ladder','bees','boat','pie','grave','song'];
FAM.feud=(W)=>{const r=W.R,H=W.house,ks=r.sh(['mill','orchard','word','heal','hearth','forge']);const X=ks[0],Yk=ks[1],s=saga(W,'feud',`The ${plur(H[X].sur)} and the ${plur(H[Yk].sur)}`,{X,Y:Yk,over:r.k(CAUSES),by:r()<.68?'child':'nobody'});
  at(W,W.EB[1]+(W.EB[2]-W.EB[1])*r.r(.1,.62),(W,t)=>{const a=HD(W,X),b=HD(W,Yk);if(!a||!b)return;const e=sev(W,s,'feudstart',t,{a,b},{c:0,x:{over:s.x.over}});bond(W,a,b,'enemy',9,t,e);
    if(s.x.by==='child'){const c=part_(W,t,p=>p!==a&&p!==b,{min:6,max:11});if(c){guard(W,c,t+45);const e2=sev(W,s,'feudtruth',t-.01,{a:c,b:a,d:b},{s:1,kn:[c],w:7,c:0,x:{over:s.x.over}});e.c.push(e2.id);e2.fx.push(e.id);s.x.kid=c.id}}
    else{const e2=sev(W,s,'feudnobody',t-.01,{},{s:1,kn:[],w:6,c:0,x:{over:s.x.over,how:r.i(6)},lot:e.lot});e.c.push(e2.id);e2.fx.push(e.id)}
    weave(W,s,t+r.r(12,30),[20,50])})};
{const side=(W,s,t,o)=>{const r=W.R,f=r()<.5,pk=(k,n)=>part_(W,t,o&&o.f||null,{of:W.P[W.house[k].first],min:18,max:34,...o,not:n})||HD(W,k);const a=pk(f?s.x.X:s.x.Y,[]),b=pk(f?s.x.Y:s.x.X,[a]);return a&&b&&a!==b?[a,b]:null};
 const heads=(W,s)=>{const r=W.R,f=r()<.5,a=HD(W,f?s.x.X:s.x.Y),b=HD(W,f?s.x.Y:s.x.X);return a&&b&&a!==b?[a,b]:null};
 const two=(k,eras,w,pick,o={},eo={})=>beat('feud',k,eras,w,(W,s,t,r)=>{const A=pick(W,s,t);return A?sev(W,s,k,t,{a:A[0],b:A[1]},{w:5,...eo,x:{over:s.x.over,...(eo.x?eo.x(W,s,t,r):{})}}):null},o);
 beat('feud','feudburn','vts',3,(W,s,t,r)=>{const A=side(W,s,t);if(!A)return null;const b=A[1],e=sev(W,s,'feudburn',t,{a:A[0],b},{w:8,s:1,kn:[A[0]],x:{over:s.x.over}});const v=cast(W,p=>t-p.b<13&&t-p.b>3&&p.d0>t&&p.hh&&b.hh&&p.hh===b.hh&&!p.keep,60);if(v&&r()<.5){kill(W,v,t+.001,'the barn fire',{c:e,w:7});e.r.dead=[v.id]}return e});
 two('feudwell','vt',2,side,{},{s:1,kn:[]});two('feudcourt','vts',2.4,heads,{},{x:(W,s,t,r)=>({yrs:r.n(7,31)})});two('feudcurse','vt',1.6,heads);two('feudpew','vts',1.5,side);
 beat('feud','feudlove','vtscmyk',2.6,(W,s,t,r)=>{const a=part_(W,t,p=>single(W,p)&&!p.nowed,{of:W.P[W.house[s.x.X].first],min:18,max:30,only:1});if(!a)return null;const b=part_(W,t,p=>p!==a&&!p.nowed&&single(W,p)&&fits(a,p)&&!related(W,a,p),{of:W.P[W.house[s.x.Y].first],min:18,max:32,only:1});if(!b)return null;
   const e=sev(W,s,'feudlove',t,{a,b,c:HD(W,s.x.X)!==a?HD(W,s.x.X):null,d:HD(W,s.x.Y)!==b?HD(W,s.x.Y):null},{x:{over:s.x.over}});if(single(W,a)&&single(W,b))wed(W,a,b,t+.1,{met:r.k(['a hole in the wall between','a funeral, on opposite sides','a letter that went to the wrong house','the boundary ditch, at night']),c:e,w:4});s.x.love=[a.id,b.id];return e});
 beat('feud','feudduel','ts',2,(W,s,t,r)=>{const A=side(W,s,t,{f:p=>p.g==='m'});if(!A||A[0].g!=='m'||A[1].g!=='m')return null;const z=r()<.4?2:r()<.5?1:0;const e=sev(W,s,'feudduel',t,{a:A[0],b:A[1]},{x:{out:z,over:s.x.over}});if(z===2){const d=A[1].keep?A[0]:A[1];if(!d.keep){e.x.dead=d.id;kill(W,d,t+.002,'a duel',{c:e,w:6})}else e.x.out=1}return e});
 two('feudgame','tsc',2.2,side,{},{x:(W,s,t,r)=>({n:r.n(2,90)})});two('feudband','sc',1.6,side);two('feudswindle','tsc',2.2,heads,{},{w:7});two('feudtruce','vtscmk',1.5,heads,{},{w:6});
 beat('feud','feudstrike','sc',3,(W,s,t,r)=>{if(s.x.X!=='mill'&&s.x.Y!=='mill')return null;const o=s.x.X==='mill'?s.x.Y:s.x.X,b=HD(W,'mill'),a=part_(W,t,p=>p!==b,{of:W.P[W.house[o].first],min:18,max:55});if(!a||!b)return null;setJob(W,a,'mill hand',t-.1,W.org.mill);return sev(W,s,'feudstrike',t,{a,b},{})});
 two('feudvote','sc',2.4,(W,s,t)=>side(W,s,t,{min:28,max:66}),{},{x:(W,s,t,r)=>({won:r()<.5?1:0,by:r.n(1,41)})});
 beat('feud','holdout','c',4,(W,s,t)=>{if(can(W,t)>1985||(s.x.X!=='orchard'&&s.x.Y!=='orchard'))return null;const a=HD(W,'orchard'),b=HD(W,s.x.X==='orchard'?s.x.Y:s.x.X);return a&&b&&a!==b?sev(W,s,'holdout',t,{a,b},{w:8}):null});
 beat('feud','flamewar','c',6,(W,s,t)=>{if(can(W,t)<1994||can(W,t)>2007)return null;const A=side(W,s,t,{min:15,max:60});if(!A)return null;A[0].web=A[1].web=1;return sev(W,s,'flamewar',t,{a:A[0],b:A[1]},{x:{over:s.x.over}})});
 two('feudname','scm',1.5,side);two('feuddna','m',2.6,side,{if:(W,s)=>s.used.feudlove});two('feudmerge','my',2,heads);two('feudoffer','cmy',2,heads,{},{x:(W,s,t,r)=>({n:r.n(3,90)})});two('feudbots','y',2.4,heads);
 beat('feud','ghostfeud','y',3.4,(W,s,t,r)=>{const a=part_(W,t,null,{of:W.P[W.house[s.x.Y].first],min:18}),sx=evOf(W,s,'feudstart');if(!a||!sx)return null;return sev(W,s,'ghostfeud',t,{a,g:W.P[sx.r.a],h:W.P[sx.r.b]},{x:{over:s.x.over}})});
 beat('feud','truthout','y',3,(W,s,t)=>{if(!s.x.kid)return null;const a=part_(W,t,null,{of:W.P[W.house[s.x.Y].first],min:18}),b=part_(W,t,p=>p!==a,{of:W.P[W.house[s.x.X].first],min:14});if(!a||!b)return null;const e2=sev(W,s,'truthout',t,{a,b,g:W.P[s.x.kid]},{w:8,x:{over:s.x.over}});const tr=evOf(W,s,'feudtruth');if(tr){tr.pub=t;e2.c.push(tr.id)}return e2});
 beat('feud','lastfire','k',5,(W,s,t)=>{if(t<W.EB[7]+24)return null;const a=part_(W,t,null,{of:W.P[W.house[s.x.X].first],min:9}),b=part_(W,t,p=>p!==a,{of:W.P[W.house[s.x.Y].first],min:9});return a&&b?sev(W,s,'lastfire',t,{a,b},{w:8,x:{over:s.x.over}}):null},{end:1})}

/* ============ the wrong person ============ */
const MOTIVE=[['{b} would not stop laughing. That was all. I had told {b.him} something I had told nobody.','{b} had laughed at something {a} said in confidence.'],['{b} had seen me move a thing that was not mine.','{b} had seen {a} do something small and wrong.'],['It was over a debt, and then it was over what {b.he} said about the debt.','It began with a debt.'],['{b} was going to tell. I asked {b.him} not to. I asked {b.him} so _quietly_.','{b} had been about to tell a secret.'],
 ['I thought it was somebody else, in the half-light. I said the other name. {b.He} turned round.','It was meant for somebody else.'],['{b.He} had my brother\'s knife, and said he had given it {b.him}. He would never.','{b} was carrying something that had belonged to {a}\'s brother.'],['{b} said my name the way my father used to.','Nobody has ever been able to say why, {a} least of all.'],['It was about a [fence|boat|ladder]. I have tried for years to make it come to more than that.','It was about a boundary of some kind. It comes to very little, written down.'],['{b.He} said, "You\'re a good sort, really." I can\'t explain it.','{b} had just forgiven {a} for something.']];
GRAM(String.raw`
~proof
had blood on one sleeve (it was a hen's)
had been seen on the road
had nobody to speak up but a child
had been the first to find the body, and had closed its eyes
did not weep, and then, when asked about it, did
owned a knife, like everybody else
could not say where the last hour had gone
had an accent
had once been heard to say "I could kill for a pear"
had a good coat and no account of how
ts>had read a book about it
sc>had a record, from another city, for taking a loaf
c>had the same hat as the man in the drawing
c>could not afford the other lawyer
~lastwords
asked if somebody would finish the [pot|basket|wall], as it was paid for
said, "I didn't do it. I know you've thought of that already."
said, "Somebody mind my girl."
said, "It's a good morning for it."
said, "One of you knows. Look at me. I want to see which."
asked for the other coat, so as not to be seen to shake
said nothing, and then said, "Well, I'd like it noted that I said nothing."
thanked the cook
asked what day it was, and on being told, said that it figured
began a joke, and looked round, and decided to keep it
~rite
flowers
a candle
a white stone
a bun
a blue ribbon
a cup of ale
a green apple
a pair of gloves
`);
FAM.wrong=(W)=>{const r=W.R,B=W.EB,s=saga(W,'wrong','',{});const t0=B[1]+(B[2]-B[1])*.35+r()*(B[4]+(B[5]-B[4])*.45-B[1]-(B[2]-B[1])*.35);const child=r()<.7;let N=null;
  at(W,t0-2.5,(W,t)=>{const y=can(W,t);N=arrival(W,t,{g:r()<.8?'m':'f',age:r.r(28,46),l:y<1830?r.k(sp('Loon Farr Scant Hollow Ashpole Marl Sedge Quarrie Blight Coldwell')):undefined,cl:0,folk:y<1830?FOLK[0]:undefined});guard(W,N,t0+1);setJob(W,N,r.k(y<1702?['charcoal burner','peddler','ropemaker','tinker']:y<1828?['peddler','fiddler','laborer','knife grinder']:y<1912?['hod carrier','organ grinder','deckhand','teamster']:['dishwasher','window washer','night porter','musician']),t);const hh=[N];
    if(child){const d=person(W,{f:firstName(r,'f',Math.floor(t-8-W.sh),N.folk),l:N.l,g:'f',b:t-r.r(5,11),pa:N.g==='m'?N:null,ma:N.g==='f'?N:null,tr:newTraits(r,N),look:newLook(r,N),cl:0,folk:N.folk});d.d0=t+48+r()*20;d.arr=t;d.lit=y>1800?1:0;enter(W,d,t);s.x.girl=d.id;hh.push(d)}
    household(W,hh,t);N.are=ev(W,'arrived',t,{a:N,b:hh[1]||null},{w:2,x:{from:r.k(['the salt road','nobody asked where','a town that had burned','the last boat']),why:'nothing they would say',folk:N.folk[0]}}).id;s.x.n=N.id;s.title=`What ${full(N)} did not do`});
  at(W,t0,(W,t)=>{if(!N||!here(N)){s.title=s.title||'A wrong';return}const K=part_(W,t,p=>p.cl>=1&&p!==N,{min:22,max:55,live:9,s:p=>p.hs?.5:0}),V=part_(W,t,p=>p!==K&&!p.keep&&p.hh!==N.hh,{min:18,max:70,not:[K,N]}),Wt=r()<.75?part_(W,t,null,{min:12,max:50,live:20,not:[K,N,V]}):null;const c=eraC(W,t);
    const J=c==='v'||c==='t'?HD(W,r.k(['mill','orchard','word'])):(W.org.police&&orgCur(W,W.org.police))||HD(W,'mill');if(!K||!V||!J||J===K)return;const mo=r.i(MOTIVE.length);s.x.place=G1(W,'place',t);s.x.why=alt(r,MOTIVE[mo][0]);s.x.whyR=MOTIVE[mo][1];s.x.proof=G1(W,'proof',t);s.x.words=alt(r,G1(W,'lastwords',t));s.x.rite=G1(W,'rite',t);s.x.k=K.id;s.x.v=V.id;
    const e=sev(W,s,'crime',t,{a:K,b:V,c:Wt},{s:1,kn:[K,Wt],w:8,c:0,x:{}});kill(W,V,t+.0005,`a blow to the head, ${s.x.place}`,{c:e,w:6});deadAt(W,V,t);K.star+=4;
    const how=c==='v'?(r()<.7?'tree':'out'):c==='t'?(r()<.6?'tree':'ship'):c==='s'?(r()<.45?'tree':'life'):(r()<.7?'life':'paper');s.x.how=how;
    const e2=sev(W,s,'accused',t+.03,{a:J,b:N,c:Wt},{w:7});const e3=sev(W,s,'sentence',t+.09,{a:N,b:J,c:Wt,d:K},{w:9,c:e2,lot:how==='tree'?lotAt(W,0,-1).i:undefined,x:{how}});
    if(how==='tree'){kill(W,N,t+.091,'the rope',{c:e3,w:6});deadAt(W,N,t)}else{depart(W,N,t+.091,{out:'the road, with dogs behind',ship:'the convict ship',life:'prison, for life',paper:'anywhere the newspapers were not'}[how],{c:e3,w:3});N.d0=Math.min(N.d0,t+4+r()*18)}
    if(!W.famous.includes(N))W.famous.push(N);const d=s.x.girl?W.P[s.x.girl]:null;if(d&&here(d)){const to=HD(W,'heal')||part_(W,t,null,{min:24});if(to&&to.hh){joinHH(W,d,to.hh,t+.1);bond(W,d,to,'raised',9,t,e3);ev(W,'orphan',t+.1,{a:d,b:to},{w:5,x:{n:1,kin:0},c:e3})}}
    const G=Wt||K;s.x.keeper=G.id;at(W,t+1.05,(W,t2)=>{if(here(G))sev(W,s,'ritefirst',t2,{a:G,b:N},{w:5,s:1,kn:[G],c:e3})});
    if(r()<.74)at(W,t+r.r(4,17),(W,t2)=>{const R=r()<.6?HD(W,'word'):part_(W,t2,p=>p.lit&&p!==K,{min:20});if(here(K)&&R&&R!==K){const e4=sev(W,s,'confessed',t2,{a:K,b:R,c:N},{w:8,s:1,kn:[K,R],c:e});learn(R,e,t2);const ob=thing(W,'confession','folded confession',t2,R,{saga:'wrong'});ob.src=e4.id;ob.hold=1;s.obs.push(ob.id);s.x.o=ob.id;s.x.hide=G1(W,'hide',t2);const L=lotAt(W,0,SPOT.church[1]);hide(W,ob,L.i,t2+.02,'wall',R,{e:e4})}});
    else at(W,t+r.r(6,16),(W,t2)=>{if(here(K))sev(W,s,'krose',t2,{a:K,b:N},{w:5})});
    weave(W,s,t+r.r(22,40),[20,46])})};
{const g1=(k,eras,w,re,o={},eo={})=>beat('wrong',k,eras,w,(W,s,t)=>{const a=re?jobP(W,t,re):part_(W,t,null,{min:18});return a?sev(W,s,k,t,{a,b:W.P[s.x.n],...(eo.k?{k:W.P[s.x.k]}:{})},{w:5,...eo,x:eo.x?eo.x(W,s,t):{}}):null},o);
 beat('wrong','rite','tscmyk',3.4,(W,s,t)=>{const a=part_(W,t,null,{of:W.P[s.x.keeper],min:9,max:72});return a?sev(W,s,'rite',t,{a,b:W.P[s.x.n]},{w:3.5}):null},{max:5});
 g1('villain','tsc',2.4,/clerk|schoolmaster|lawyer|teacher|reporter/);g1('penny','sc',2,/actor|reporter|typesetter|music|artist/,{},{x:(W,s)=>({nm:`The ${W.R.k(['Fiend','Monster','Shadow','Hand','Devil'])} of ${W.town}`})});g1('pubname','tsc',1.5,/innkeeper|barkeep|bartender|cook/);
 beat('wrong','mask','c',2,(W,s,t)=>{const a=part_(W,t,null,{min:7,max:13,of:s.x.girl?W.P[s.x.girl]:null});return a?sev(W,s,'mask',t,{a,b:W.P[s.x.n]},{w:4}):null});
 beat('wrong','essay','scm',1.8,(W,s,t)=>{const a=part_(W,t,p=>p.lit,{min:10,max:16}),c=jobP(W,t,/teacher/);return a?sev(W,s,'essay',t,{a,b:W.P[s.x.n],c},{w:4.5}):null});
 beat('wrong','wrongwed','tscmyk',1.8,(W,s,t)=>{if(!s.x.girl)return null;const a=part_(W,t,p=>single(W,p)&&!p.nowed,{of:W.P[s.x.girl],min:18,max:38,only:1});if(!a)return null;const b=part_(W,t,p=>p!==a&&!p.nowed&&single(W,p)&&fits(a,p)&&!related(W,a,p),{of:W.P[s.x.k],min:18,max:40,only:1});if(!b)return null;const e=sev(W,s,'wrongwed',t,{a,b,g:W.P[s.x.n],k:W.P[s.x.k]},{w:6});if(single(W,a)&&single(W,b))wed(W,a,b,t+.05,{met:'the apple tree, both of them sheltering from the rain',c:e,w:3});return e});
 beat('wrong','cleared','scmyk',3.2,(W,s,t,r)=>{const ob=s.x.o&&W.O[s.x.o];if(!ob||t-ob.t<60)return null;ob.hold=0;const a=jobP(W,t,/plumber|electrician|super|pastor|janitor|librarian|carpenter|drone tech|archivist|scavenger|mender/);if(!a)return null;const L=lotAt(W,0,SPOT.church[1]),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,r.k(['after a leak','looking for the draft','taking it apart to mend it','hunting a dropped screw']),null,a);if(medS(W,t)==='4')a.web=1;
   for(const q of['crime','confessed']){const z=evOf(W,s,q);if(z)z.pub=t+.2}const d=s.x.girl?part_(W,t,null,{of:W.P[s.x.girl],min:18,only:1}):null;s.x.cleared=t;return sev(W,s,'cleared',t+.2,{a,b:W.P[s.x.n],c:d,k:W.P[s.x.k]},{w:9})});
 beat('wrong','kshame','cmy',1.8,(W,s,t)=>{const a=part_(W,t,null,{of:W.P[s.x.k],min:18,only:1});return a?sev(W,s,'kshame',t,{a,b:W.P[s.x.n],k:W.P[s.x.k]},{w:5}):null},{if:(W,s)=>s.x.cleared});
 beat('wrong','podcast','cm',2.4,(W,s,t)=>{if(can(W,t)<2006)return null;const a=jobP(W,t,/podcaster|reporter|influencer/);return a?sev(W,s,'podcast',t,{a,b:W.P[s.x.n],k:W.P[s.x.k]},{w:5,x:{cl:s.x.cleared?1:0}}):null});
 beat('wrong','attraction','y',2.6,(W,s,t)=>{const a=jobP(W,t,/ghost|memory|dream/);return a?sev(W,s,'attraction',t,{a,g:W.P[s.x.n]},{w:7}):null});
 beat('wrong','bogey','k',2.4,(W,s,t)=>{const a=part_(W,t,null,{min:14});return a?sev(W,s,'bogey',t,{a,b:W.P[s.x.n]},{w:5}):null})}

/* ============ somebody who did not come home ============ */
const KEPT={lamp:{n:'the lamp',keep:'light the lamp',kept:'kept the lamp lit',stop:'let the lamp go out'},place:{n:'the extra place',keep:'lay the extra place at the table',kept:'laid the extra place at the table',stop:'laid one place too few'},gate:{n:'the gate',keep:'leave the gate unlocked',kept:'left the gate unlocked',stop:'locked the gate'},bell:{n:'the handbell',keep:'ring the handbell at dusk',kept:'rang the handbell at dusk',pp:'rung the handbell at dusk',stop:'forgot the bell'},chair:{n:'the chair by the road',keep:'put the chair out by the road',kept:'put the chair out by the road',stop:'took the chair in'},song:{n:'the whistle',keep:'whistle three notes from the step at dusk',kept:'whistled three notes from the step at dusk',stop:'did not whistle'}};
GRAM(String.raw`
~gonetruth
had followed a white deer over the hill until it was some other hill
had hidden in a cart for a joke, and the cart was going to the coast
had fallen asleep in a boat
had quarrelled, and meant to stay away one whole night, and taken the wrong fork
had been offered a [shilling|sausage] to hold a stranger's horse, and the stranger had kept going, and so had the horse
had knocked {a.his} head, and told the people who found {a.him} that {a.his} town was called Home
had joined a fair, to look after the bear
had seen {a.his} own name on a list, and run
`);
FAM.absence=(W)=>{const r=W.R,B=W.EB,kk=r.k(Object.keys(KEPT)),K=KEPT[kk],s=saga(W,'absence',{lamp:'The lamp in the window',place:'The extra place',gate:'The unlocked gate',bell:'The bell at dusk',chair:'The chair by the road',song:'Three notes at dusk'}[kk],{kk,pp:K.kept,...K});
  const t0=B[1]+(B[2]-B[1])*.2+r()*(B[3]+(B[4]-B[3])*.5-B[1]-(B[2]-B[1])*.2);
  at(W,t0,(W,t)=>{const kid=r()<.55;let C=null,M=null;if(kid){C=part_(W,t,p=>p.ma&&here(W.P[p.ma])&&!p.keep&&homeB(W,p),{min:5,max:10,live:30});if(C)M=W.P[C.ma]}
    if(!C){C=part_(W,t,p=>{const q=spouse(W,p);return q&&!p.keep&&homeB(W,p)},{min:20,max:40,live:30});if(C)M=spouse(W,C)}if(!C||!M)return;const b=homeB(W,M);s.x.lot=b.lot;s.x.rel=kid?'child':'spouse';guard(W,M,t+16+r()*14);do s.x.truth=alt(r,G1(W,'gonetruth',t));while(kid&&/list|quarrel/.test(s.x.truth));
    if(kk==='lamp'){W.lampLot=b.lot;W.lampFrom=t;W.lampTo=B[8]-.4}W.keptLot=b.lot;const e=sev(W,s,'vanished',t,{a:C,b:M},{w:8,c:0,lot:b.lot});depart(W,C,t+.001,'nobody knows',{c:e,w:1});C.vanish=1;C.d0=t+r.r(38,60);sev(W,s,'vanishtruth',t+.004,{a:C},{w:6,s:1,kn:[C],lot:b.lot});sev(W,s,'keepfirst',t+.02,{a:M,b:C},{w:6,lot:b.lot});s.x.c=C.id;s.x.m=M.id;s.x.t0=t;
    weave(W,s,t+r.r(18,30),[17,40]);at(W,B[7]+.04,(W,t2)=>{const a=part_(W,t2,p=>{const q=homeB(W,p);return q&&Math.abs(q.lot-s.x.lot)<=3},{min:9})||part_(W,t2,null,{min:9});if(a)sev(W,s,'keepnight',t2,{a,b:C},{w:9,lot:s.x.lot,x:{kk}})})})};
{const nearLot=(W,s,t)=>{for(const d of[0,1,-1,2,-2,3,-3]){const l=W.lots[s.x.lot+d];if(!l||!l.b)continue;const A=[];for(const u of W.B[l.b].us){const h=W.U[u].hh;if(h)A.push(...h.ms.filter(p=>t-p.b>17&&p.d0>t+3&&!p.cam))}if(A.length){A.sort((a,b)=>b.star-a.star);guard(W,A[0],t+8);return A[0]}}return null};
 const k1=(k,eras,w,o={},eo={})=>beat('absence',k,eras,w,(W,s,t)=>{const a=nearLot(W,s,t);return a?sev(W,s,k,t,{a,b:W.P[s.x.c]},{w:4,...eo,lot:s.x.lot,x:{n:Math.floor(t-s.x.t0),kk:s.x.kk}}):null},o);
 k1('keep','vtscmyk',4,{max:7},{w:3.5});k1('nearly','vtscmy',1.8,{},{w:5});k1('street','tscm',1.5);k1('clause','scmy',1.8);k1('tour','cmy',1.5);k1('unplug','my',1.4,{},{w:5});
 beat('absence','pretender','vtsc',1.7,(W,s,t,r)=>{const b=nearLot(W,s,t);if(!b)return null;const p=arrival(W,t,{g:W.P[s.x.c].g,age:clamp(t-W.P[s.x.c].b,19,44),cl:0});p.alias=full(W.P[s.x.c]);if(b.hh)joinHH(W,p,b.hh,t);p.are=ev(W,'arrived',t,{a:p},{w:2,x:{from:'the road',why:'a story heard in a tavern',folk:p.folk[0]}}).id;return sev(W,s,'pretender',t+.05,{a:p,b,c:W.P[s.x.c]},{w:7,s:1,kn:[p,b],lot:s.x.lot})},{if:(W,s,t)=>t-s.x.t0<70});
 beat('absence','cameback','tscmy',2.2,(W,s,t,r)=>{const b=nearLot(W,s,t);if(!b)return null;const p=arrival(W,t,{age:r.r(21,35),cl:1});p.anc=s.x.c;household(W,[p],t);p.are=ev(W,'arrived',t,{a:p},{w:3,x:{from:'the coast',why:'a story of {gg}\'s'.replace('{gg}','a grandmother'),folk:p.folk[0]}}).id;s.x.backed=t;return sev(W,s,'cameback',t+.1,{a:p,b,c:W.P[s.x.c]},{w:8,lot:s.x.lot})},{if:(W,s,t)=>t-s.x.t0>70&&!s.x.backed})}

/* ============ one thing, many hands ============ */
GRAM(String.raw`
~keepsake
v>bone ring
v>wooden doll with a mended arm
v>long-handled spoon
v>cup with a thumbprint in the glaze
v>horn comb
v>three-legged stool
vt>quilt with one square that does not match
t>clock that loses four minutes a day
t>silver thimble
ts>small mirror with a flaw in it
ts>chess queen, without the rest of the set
ts>fiddle with a repaired neck
ts>plain gold ring
s>music box with one missing tooth
s>blue umbrella
s>locket that will not open
s>teapot in the shape of a hen
~madefor
to say sorry, without saying it
for somebody who was marrying somebody else
to settle a bet
for a child who was not expected to live, and did
as payment for a secret
to replace one that had been broken in a temper
for no reason at all, on a Tuesday
to be given at a parting
as a joke, which the other person took seriously
~inscr
_Not for her._
_Ask me again._
_I meant the other one._
_You were right about the boat._
_Look left._
_This is not the real one._
_For when it is over._
_I saw you. I said nothing. You're welcome._
_Keep it dry._
_To B., who knows why._
~luck
whoever has it always gets home
whoever has it cannot tell a lie (this is not true)
nobody who owns it has ever learned to whistle
it goes cold before bad news
it can't be kept by anybody who wants it
it has to be given and never sold
if you drop it you have to go back the way you came
it makes the milk turn
`);
FAM.keepsake=(W)=>{const r=W.R,B=W.EB,t0=B[1]+(B[2]-B[1])*.1+r()*(B[3]+(B[4]-B[3])*.6-B[1]-(B[2]-B[1])*.1);const s=saga(W,'keepsake','',{});
  at(W,t0,(W,t)=>{const a=jobP(W,t,/carpenter|potter|smith|clockmaker|cooper|tailor|weaver|seamstress|wheelwright|dressmaker/),b=part_(W,t,null,{min:16,not:[a],live:5});if(!a||!b)return;const nm=G1(W,'keepsake',t);s.title=`The ${nm}`;s.x.why=G1(W,'madefor',t);s.x.ins=gen(r,'inscr');s.x.luck=gen(r,'luck');const ob=thing(W,'keepsake',nm,t,a,{to:a,tie:1,saga:'keepsake'});s.obs.push(ob.id);s.x.o=ob.id;s.x.mk=a.id;s.x.for=b.id;const e=sev(W,s,'made',t,{a,b},{w:6,c:0,o:ob});ob.src=e.id;give(W,ob,b,'given',t+.01,{e});weave(W,s,t+r.r(10,26),[14,40])})};
{const ho=(W,s)=>{const o=W.O[s.x.o];return o.at&&o.at.p&&here(W.P[o.at.p])?W.P[o.at.p]:null};const other=(W,t,a,re)=>re?jobP(W,t,re,{not:[a]}):part_(W,t,null,{min:16,not:[a]});
 const mv=(k,eras,w,how,re,o={},eo={})=>beat('keepsake',k,eras,w,(W,s,t)=>{const a=ho(W,s);if(!a||a.d0<t+.05)return null;const b=other(W,t,a,re);if(!b)return null;const ob=W.O[s.x.o],e=sev(W,s,k,t,{a,b},{w:5,o:ob,...eo,kn:eo.s?[b]:null});give(W,ob,b,how,t+.01,{e});return e},o);
 mv('kwager','vtsck',2,'won in a wager');mv('kpawn','tscm',2,'pawned, and never redeemed',/shopkeeper|merchant|banker|broker|clerk/);mv('kstolen','vtscmyk',1.8,'stolen','',{},{s:1});mv('kgift','vtscmyk',2,'given away, at a parting');mv('kbarter','k',3,'traded for a sack of potatoes');mv('kdebt','vtsy',1.6,'handed over for a debt');
 beat('keepsake','klost','vtsc',2,(W,s,t,r)=>{const a=ho(W,s);if(!a)return null;const ob=W.O[s.x.o],e=sev(W,s,'klost',t,{a},{w:5,o:ob,x:{how:r.i(6)}});give(W,ob,{lost:1},'lost',t+.01,{e});s.x.lost=t;return e});
 beat('keepsake','kfound','vtscmyk',6,(W,s,t,r)=>{const a=part_(W,t,null,{min:8});if(!a)return null;const ob=W.O[s.x.o],e=sev(W,s,'kfound',t,{a},{w:6,o:ob,x:{how:r.i(7),yrs:Math.floor(t-(s.x.lost||t))}});give(W,ob,a,'found',t+.01,{e});s.x.lost=0;return e},{max:4,if:(W,s)=>{const o=W.O[s.x.o];return!(o.at&&o.at.p&&here(W.P[o.at.p]))&&!o.gone&&!(o.at&&o.at.g)}});
 beat('keepsake','kluck','vtscmyk',1.6,(W,s,t)=>{const a=ho(W,s);return a?sev(W,s,'kluck',t,{a},{w:3.5,o:W.O[s.x.o]}):null},{max:2});
 beat('keepsake','kread','vtscmyk',1.8,(W,s,t)=>{const a=ho(W,s);return a?sev(W,s,'kread',t,{a,b:W.P[s.x.mk]},{w:6,o:W.O[s.x.o]}):null});
 beat('keepsake','kcopy','scm',1.8,(W,s,t)=>{const a=ho(W,s),b=a&&other(W,t,a,/artist|machinist|printer|engineer|photographer|builder/);if(!b)return null;s.x.copied=t;return sev(W,s,'kcopy',t,{a:b,b:a},{w:5,o:W.O[s.x.o],s:1,kn:[b]})});
 beat('keepsake','kmuseum','scm',2,(W,s,t)=>{const a=ho(W,s),b=a&&other(W,t,a,/librarian|archivist|teacher|artist/);if(!b)return null;s.x.museum=t;const e=sev(W,s,'kmuseum',t,{a,b},{w:5,o:W.O[s.x.o],x:{fake:s.x.copied?1:0}});if(!s.x.copied){give(W,W.O[s.x.o],{g:(W.org.library&&W.org.library.t<t?W.org.library:W.org.hall||W.org.church).id},'put in a glass case',t+.01,{e})}return e});
 beat('keepsake','kheist','cmy',3,(W,s,t)=>{const a=part_(W,t,null,{min:18,max:60}),b=part_(W,t,p=>p!==a,{min:18});if(!a)return null;const e=sev(W,s,'kheist',t,{a,b},{w:6,s:1,kn:[a],o:W.O[s.x.o],x:{fake:s.x.copied?1:0}});if(!s.x.copied)give(W,W.O[s.x.o],a,'taken out of the glass case at night',t+.01,{e});s.x.museum=0;return e},{if:(W,s)=>s.x.museum});
 beat('keepsake','kprint','my',2.2,(W,s,t)=>{const a=jobP(W,t,/brand|product|engineer|software|holo/);return a?sev(W,s,'kprint',t,{a},{w:4.5,o:W.O[s.x.o]}):null});
 beat('keepsake','khome','tscmyk',2.4,(W,s,t)=>{const a=ho(W,s);if(!a)return null;const b=part_(W,t,p=>p!==a,{of:W.P[s.x.mk],min:8,only:1});if(!b)return null;const e=sev(W,s,'khome',t,{a,b,g:W.P[s.x.mk]},{w:7,o:W.O[s.x.o],x:{yrs:Math.floor(t-W.O[s.x.o].t)}});give(W,W.O[s.x.o],b,'given, for no reason either of them knew',t+.01,{e});return e});
 beat('keepsake','khumble','k',3,(W,s,t)=>{const a=ho(W,s);return a?sev(W,s,'khumble',t,{a},{w:5,o:W.O[s.x.o]}):null})}

/* ============ the tune ============ */
FAM.tune=(W)=>{const r=W.R,B=W.EB,s=saga(W,'tune','The tune',{nm:''});const CH=W.tune=[];const t0=B[1]+(B[2]-B[1])*r.r(.1,.8);
  const carry=s.carry=t=>{for(let i=CH.length-1;i>=0;i--){const p=W.P[CH[i][1]];if(here(p)&&p.d0>t)return p}return null};
  s.pass=(t,k,q,o={})=>{const a=carry(t);const e=sev(W,s,'tune',t,{a:q,b:a&&a!==q?a:null},{w:o.w||5,x:{k,nm:s.x.nm,...o.x}});CH.push([t,q.id,k]);q.hum=1;guard(W,q,t+12);return e};
  at(W,t0,(W,t)=>{const a=part_(W,t,p=>p.ch.some(i=>here(W.P[i])&&t-W.P[i].b<8),{min:19,max:48,live:12})||part_(W,t,null,{min:16,live:12});if(!a)return;const c=a.ch.map(i=>W.P[i]).find(q=>here(q)&&t-q.b<9);s.x.maker=a.id;s.x.for=r.k(['a child who could not sleep','a cow that would not let down her milk','somebody rowing','a loom, which has a rhythm','someone who had gone deaf in one ear','a very long wait']);if(!c&&/child/.test(s.x.for))s.x.for='a loom, which has a rhythm';const e=sev(W,s,'tune',t,{a,b:c||null},{c:0,w:7,x:{k:'made'}});CH.push([t,a.id,'made']);a.hum=1;if(c){guard(W,c,t+35);CH.push([t+2,c.id,'child']);c.hum=1}
    for(let y=t+14;y<B[8]-6;y+=r.r(15,26))at(W,y,(W,t2)=>{const a=carry(t2);let q=null;if(a){q=a.ch.map(i=>W.P[i]).find(c=>here(c)&&t2-c.b<30&&!c.hum&&c.d0>t2+10)||a.ch.flatMap(i=>W.P[i].ch).map(i=>W.P[i]).find(c=>here(c)&&t2-c.b<20&&c.d0>t2+10)||near(W,a,10).find(c=>!c.cam&&t2-c.b<34&&c.d0>t2+10&&!c.hum)}
      if(!q)q=part_(W,t2,null,{min:5,max:30,live:20});if(q&&q!==a)s.pass(t2,a?'heard':'wall',q,{w:2.5})});
    weave(W,s,t+r.r(24,50),[20,48]);at(W,B[7]+.03,(W,t2)=>{const q=carry(t2)||part_(W,t2,null,{min:6});if(q)s.pass(t2,'dark',q,{w:6})})})};
GRAM(String.raw`
~songname
Come Home by the [River|Stairs|Orchard|Ferry]
The <adj2> <noun2>
[River|Cellar|Ladder|Rooftop] Home Blues
Meet Me at the <noun2>
Nobody's <noun2>
Leave the [Gate|Lamp|Kettle|Window] On
~adj2
Crooked
Patient
Blue
Lost
Honest
Borrowed
Quiet
Lucky
~noun2
Lantern
Heron
Spoon
Mule
Goose
Fiddler
Moon
Orchard
Ladder
Kettle
Bishop
Pear
Staircase
`);
{const mu=/fiddler|peddler|bargeman|piano|actor|music|bartender|waitress|barkeep/;const tb=(k,eras,w,re,nm,o={},eo={})=>beat('tune',k,eras,w,(W,s,t,r)=>{if(o.y0&&can(W,t)<o.y0||o.y1&&can(W,t)>o.y1)return null;const q=re?jobP(W,t,re):part_(W,t,null,{min:10});if(!q)return null;if(nm)s.x.nm=nm(W,s,r);if(k==='midi')q.web=1;return s.pass(t,k,q,eo)},{...o,sub:k});
 tb('reel','vts',2.4,mu,(W,s,r)=>`${W.P[s.x.maker].f}'s ${r.k(['Reel','Jig','Galop','Hornpipe'])}`);tb('hymn','vts',2,/parson|sexton|pastor/);tb('march','tsc',1.6,/soldier|constable|police|fiddler/,(W,s,r)=>`The ${W.town} March`);tb('parlor','s',2.4,/piano|actor|music/,(W,s,r)=>gen(r,'songname'));tb('record','c',2.6,mu,(W,s,r)=>gen(r,'songname'),{y0:1920,y1:1990});tb('jingle','c',1.8,/ad writer|salesman|secretary/,null,{y0:1935});tb('midi','c',3,null,null,{y0:1994,y1:2007});tb('viral','m',2.6,/influencer|podcaster|musician/);tb('hold','cm',1.6,/engineer|switchboard|programmer/,null,{y0:1965});tb('mark','my',2,/shell|brand|product|lawyer/);tb('fined','y',2.4,null);tb('banned','yt',1.2,mu);tb('watch','k',3,null);tb('birds','k',2.2,/trapper|lookout|fisher|teacher/)}

/* ============ one face ============ */
FAM.picture=(W)=>{const r=W.R,B=W.EB,s=saga(W,'picture',r.k(['The woman in the picture','The face on the wall','Somebody, looking left']),{});const t0=B[2]+(B[3]-B[2])*r.r(.1,.95);
  at(W,t0,(W,t)=>{const F=part_(W,t,p=>p.g==='f',{min:19,max:60}),P_=part_(W,t,p=>p!==F&&p.tr[WIT]>40,{min:22,max:60});if(!F||!P_)return;s.x.f=F.id;s.x.look=r.k(['the door','the window','somebody just out of the frame','the clock','a dish of something','the painter\'s shoes']);s.x.ppl={f:F.id};const e=sev(W,s,'sat',t,{a:F,b:P_},{w:6,c:0,x:{why:r.i(6)}});const ob=thing(W,'portrait','portrait of a woman looking at something to the left',t,P_,{to:P_,tie:1,saga:'picture',x:{f:F.id}});ob.src=e.id;s.obs.push(ob.id);F.star+=5;weave(W,s,t+r.r(25,60),[22,52])})};
{const pb=(k,eras,w,re,o={},eo={})=>beat('picture',k,eras,w,(W,s,t)=>{if(o.y0&&can(W,t)<o.y0||o.y1&&can(W,t)>o.y1)return null;const a=k==='voice'?part_(W,t,null,{of:W.P[s.x.f],min:20}):re?jobP(W,t,re):part_(W,t,null,{min:16});if(!a)return null;if(k==='who')a.web=1;return sev(W,s,'face',t,{a,b:W.P[s.x.f]},{w:5,...eo,x:{k}})},o);
 pb('bar','tsc',2.2,/innkeeper|barkeep|bartender/);pb('attic','sc',1.4,null);pb('saint','ts',1.6,/parson|sexton/);pb('soap','sc',2.2,/ad writer|artist|secretary|shopkeeper/,{y0:1880});pb('money','c',1.6,/clerk|bank|printer/);pb('darts','c',1.2,null,{y1:1990});pb('forged','cm',1.8,/artist|painter|printer/);pb('who','c',3,null,{y0:1994,y1:2007});pb('xray','m',2,/archivist|engineer|student/);pb('app','m',2.4,/engineer|product|prompt/);pb('voice','my',2.4,null);pb('mirrorface','y',1.8,null);pb('wall','k',3,null)}

/* ============ a book about the neighbors ============ */
GRAM(String.raw`
~bookname
The House by the [Mill|River|Crossing|Steps]
[The Good|The Other|Our|Somebody's] Neighbors
What the [Stairs|Wall|Kettle|Landlady] Heard
Everybody Knows
A <noun2> in the [Wall|Stove|Attic]
The <adj2> Street
Nobody Did Anything
The [Third|Second|Back] Landing
~firstline
"Nobody on that street had ever done anything, as they would all have told you; and each of them lay awake."
"It was generally agreed that the trouble began with the soup."
"There were eleven doors, and behind every one of them somebody was listening."
"She had lived next to them for nineteen years and could have picked out any one of them by the cough."
"They were all very good people, and it took the winter to find it out."
`);
FAM.book=(W)=>{const r=W.R,B=W.EB,s=saga(W,'book','',{});const t0=B[2]+(B[3]-B[2])*.55+r()*(B[4]+(B[5]-B[4])*.35-B[2]-(B[3]-B[2])*.55);
  at(W,t0,(W,t)=>{const N=part_(W,t,p=>p.lit&&!p.keep,{min:26,max:60,live:9,s:p=>p.tr[WIT]/60+p.tr[CUR]/90});if(!N){s.title='A book';return}let A=[...new Set([...near(W,N,14),...ties(W,N,['friend','enemy','rival'])])].filter(p=>p!==N&&!p.cam&&grown(p,t)&&okT(t,p)).slice(0,14);A=r.ks(A,3);while(A.length<3){const q=part_(W,t,null,{min:20,not:[N,...A]});if(!q)break;A.push(q)}
    s.x.nm=gen(r,'bookname');s.x.first=gen(r,'firstline');s.title=`“${s.x.nm}”`;s.x.n=N.id;s.x.ch=A.map(p=>p.id);N.star+=6;const e=sev(W,s,'novel',t,{a:N,b:A[0],c:A[1],d:A[2]},{w:8,c:0,x:{nm:s.x.nm}});const ob=thing(W,'book',`first printing of ${s.x.nm}`,t,N,{to:N,saga:'book'});ob.src=e.id;s.obs.push(ob.id);if(!W.famous.includes(N)&&r()<.5)W.famous.push(N);weave(W,s,t+.4+r()*3,[14,38])})};
{const bb=(k,eras,w,re,o={},eo={})=>beat('book',k,eras,w,(W,s,t)=>{if(o.y0&&can(W,t)<o.y0||o.y1&&can(W,t)>o.y1)return null;const a=o.pick?o.pick(W,s,t):re?jobP(W,t,re):part_(W,t,p=>p.lit,{min:16});if(!a)return null;if(k==='bookfan')a.web=1;const r={a,b:W.P[s.x.n]};if(o.two){const c=part_(W,t,null,{min:6,max:13});if(c){c.lit=1;r.c=c}}return sev(W,s,k,t,r,{w:5,...eo,x:{nm:s.x.nm}})},o);
 const liv=(W,s,t)=>{const A=s.x.ch.map(i=>W.P[i]).filter(p=>here(p)&&p.d0>t);return A.length&&here(W.P[s.x.n])?A[0]:null};
 bb('novelmad','tsc',9,null,{pick:liv});bb('booklibel','tsc',4,null,{pick:liv});bb('bookban','tsc',1.8,/parson|pastor|schoolmaster|teacher|police/);bb('bookfound','sc',2.6,/teacher|librarian|reporter|clerk|nurse/);bb('bookschool','cm',2.2,null,{pick:(W,s,t)=>part_(W,t,null,{min:13,max:16})});bb('bookfan','c',3,null,{y0:1994,y1:2007});bb('booksequel','sc',1.6,/reporter|ad writer|clerk|artist/,{},{s:0});bb('bookshow','cm',2.2,null,{y0:1955,pick:(W,s,t)=>part_(W,t,null,{of:W.P[s.x.ch[0]],min:20})});bb('bookend','cm',1.6,/librarian|archivist|carpenter|super/);bb('bookcult','my',2.2,null);bb('booklesson','k',3,/teacher/,{two:1},{w:6});bb('bookpage','k',2.6,null,{},{w:6})}

/* ============ a mistake on a map ============ */
FAM.map=(W)=>{const r=W.R,B=W.EB,nm=`${gen(r,'adj2')} ${gen(r,'noun2')} ${r.k(['Lane','Street','Court','Row','Alley'])}`,s=saga(W,'map',nm,{nm,why:r.k(['a fly had been squashed there, and he drew round it','to catch anybody who copied his map','it was late, and he had a toothache','it was the name of somebody who had not married him','the page looked empty there','his apprentice dared him'])});
  at(W,B[2]+(B[3]-B[2])*r.r(.15,.95),(W,t)=>{const a=jobP(W,t,/clerk|printer|lawyer|merchant|surgeon|engineer/);if(!a)return;s.x.by=a.id;sev(W,s,'mapdrawn',t,{a},{w:6,c:0});weave(W,s,t+r.r(5,26),[17,42])})};
{const mb=(k,eras,w,re,o={},eo={})=>beat('map',k,eras,w,(W,s,t)=>{if(o.y0&&can(W,t)<o.y0)return null;const a=re?jobP(W,t,re):part_(W,t,null,{min:16});return a?sev(W,s,k,t,{a,b:W.P[s.x.by]},{w:4.5,...eo}):null},o);
 mb('mapsought','tsc',3,null);mb('maptaxed','tsc',2.4,/clerk|lawyer|constable/,{if:(W,s)=>!s.used.mapbuilt});mb('mapmail','sc',2.2,/clerk|mail|telegraph/,{if:(W,s)=>!s.used.mapbuilt});mb('mapcrime','sc',1.6,/police|reporter|constable/);mb('mapbuilt','scm',2.4,/bricklayer|carpenter|engineer|real estate/,{},{w:6.5});mb('maphouse','scm',2.6,null,{if:(W,s)=>s.used.mapbuilt});mb('mapgps','cm',2.6,/driver|rider|salesman/,{y0:2004});mb('mapsell','my',2,/real estate|broker|shell|brand/);mb('mapghost','y',1.8,null);mb('mapgone','yk',1.8,null,{if:(W,s)=>s.used.mapbuilt});mb('maplast','k',3,null,{},{w:6})}

/* ============ the wrong statue ============ */
const DEEDS={river:['pulled a child out of the river','pull a child out of the river'],coach:['stopped a runaway coach','stop a runaway coach'],alarm:['rang the alarm and saved the town from burning','ring the alarm'],hall:['talked a mob out of burning the hall','talk a mob out of burning the hall'],ice:['brought nine people off the ice','bring nine people off the ice']};
FAM.hero=(W)=>{const r=W.R,B=W.EB,dk=r.k(Object.keys(DEEDS)),form=r.k(['statue','statue','window','street','trough']),s=saga(W,'hero',{statue:'The statue on the green',window:'The hero in the window',street:'The street with the wrong name',trough:'The memorial trough'}[form],{dk,did:DEEDS[dk][0],form,formN:{statue:'statue',window:'window',street:'street sign',trough:'horse trough'}[form],late:r.k(['{c} reached down and took over at the end, very kindly, and then the crowd came round the corner','{c} had been holding the coats','{c} arrived running, and was the one they saw','somebody asked who had done it, and {c} said "Well—"'])});
  at(W,B[2]+(B[3]-B[2])*.3+r()*(B[4]+(B[5]-B[4])*.3-B[2]-(B[3]-B[2])*.3),(W,t)=>{const H=part_(W,t,p=>p.g==='m'&&p.cl>=2,{min:26,max:58,live:18}),T=part_(W,t,p=>p!==H&&p.cl<=1,{min:11,max:40,live:30}),V=part_(W,t,null,{min:3,max:30,live:30,not:[H,T]});if(!H||!T)return;s.x.h=H.id;s.x.t=T.id;T.lit=1;const e=sev(W,s,'heropublic',t,{a:H,b:V},{w:7,c:0,lot:lotAt(W,0,10).i}),e2=sev(W,s,'herotrue',t-.0005,{a:T,b:V,c:H},{w:8,s:1,kn:[T,H],c:0,lot:lotAt(W,0,10).i});e.c.push(e2.id);T.star+=4;
    const d=thing(W,'diary',`diary of ${full(T)}`,t,T,{to:T,saga:'hero'});d.src=e2.id;s.obs.push(d.id);d.onFind=(W,f,t2)=>{if(can(W,t2)>1930&&!e2.pub){e2.pub=t2;s.x.known=t2;sev(W,s,'petition',t2+.3,{a:f,b:T,c:H},{w:7})}};
    at(W,t+r.r(2,7),(W,t2)=>{sev(W,s,'monument',t2,{a:H,b:here(T)?T:null},{w:7,lot:lotAt(W,0,-2).i,x:{form}});W.statue=form==='statue'?t2:0;weave(W,s,t2+r.r(6,22),[20,46])})})};
{const hb=(k,eras,w,re,o={},eo={})=>beat('hero',k,eras,w,(W,s,t)=>{if(o.form&&!o.form.includes(s.x.form))return null;const a=o.pick?o.pick(W,s,t):re?jobP(W,t,re):part_(W,t,null,{min:14});if(!a)return null;const r={a,c:W.P[s.x.h]};if(o.two)r.b=part_(W,t,p=>p!==a,{min:14,max:22});return sev(W,s,k,t,r,{w:4.5,lot:lotAt(W,0,-2).i,...eo})},o);
 hb('heroowned','tsc',3,null,{pick:(W,s,t)=>{const T=W.P[s.x.t];return here(T)&&T.d0>t&&here(W.P[s.x.h])?T:null}},{w:6});hb('heroschool','sc',1.8,/teacher|schoolmaster/);hb('headstolen','scm',2.2,null,{form:['statue'],two:1,pick:(W,s,t)=>part_(W,t,null,{min:15,max:22})});hb('herobrick','scm',1.6,null,{form:['window']});hb('herosign','scm',1.6,/clerk|police/,{form:['street']});hb('herohorse','sc',1.6,null,{form:['trough']});hb('herobeer','scm',1.5,/brewer|barkeep|bartender|ad writer|brand/);hb('heromoved','cmy',2,/shell|building manager|brand|engineer/);hb('heroghost','y',2,/ghost|memory/);hb('scarecrow','k',3,null,{form:['statue']},{w:5});hb('herouse','k',3,null,{form:['window','street','trough']},{w:5})}

/* ============ the weed by the spring ============ */
GRAM(String.raw`
~weed
[widow's|beggar's|goose|fever|bishop's|sailor's] [ease|wort|mint|daisy|comfort|lace]
[grey|blue|creeping|bitter|marrow] [balm|wort|mint|thistle|moss]
~cures
took down a fever
stopped a cough
let you sleep
took the ache out of a tooth
quieted a colicky child
made it easier to cry
settled the heart
~brand
<adj2> Mixture
[Dr.|Professor|Mother|Captain] <noun2>'s [Elixir|Drops|Remedy|Wonder]
`);
FAM.remedy=(W)=>{const r=W.R,B=W.EB,nm=gen(r,'weed'),s=saga(W,'remedy',cap(nm),{nm,cure:gen(r,'cures'),brand:gen(r,'brand'),up:r.n(3,40)*50});at(W,B[1]+(B[2]-B[1])*r.r(.08,.7),(W,t)=>{const a=HD(W,'heal');if(!a)return;s.x.a=a.id;sev(W,s,'herb',t,{a},{c:0,w:5,x:{k:'found'}});weave(W,s,t+r.r(12,40),[20,46])})};
{const rb=(k,eras,w,f,o={},eo={})=>beat('remedy',k,eras,w,(W,s,t)=>{const R=f(W,s,t);return R&&R.a?sev(W,s,'herb',t,R,{w:5,...eo,x:{k}}):null},o);const h=W=>HD(W,'heal');
 rb('witch','vt',3,(W,s,t)=>{const a=h(W),b=part_(W,t,p=>p.tr[PIE]>45&&p!==a,{min:28});if(b)s.x.acc=b.id;return{a,b}},{},{w:8});rb('asked','vt',5,(W,s,t)=>({a:h(W),b:here(W.P[s.x.acc])?W.P[s.x.acc]:null}),{if:(W,s)=>s.x.acc&&here(W.P[s.x.acc])},{w:6});rb('copied','ts',2.4,(W,s,t)=>({a:jobP(W,t,/apothecary|surgeon|clerk|merchant|physician/),b:h(W)}));rb('tonic','ts',2.4,(W,s,t)=>({a:part_(W,t,p=>p.tr[AMB]>45&&p.tr[HON]<65,{min:24}),b:h(W)}));rb('goats','vts',1.3,(W,s,t)=>({a:part_(W,t,null,{min:14})}));
 rb('pill','c',2.6,(W,s,t)=>({a:jobP(W,t,/pharmacist|doctor|nurse/),b:h(W)}));rb('craze','scm',1.6,(W,s,t)=>({a:part_(W,t,null,{min:16,max:50})}));rb('recall','cm',1.6,(W,s,t)=>({a:jobP(W,t,/doctor|nurse|pharmacist|lawyer/)}));rb('price','cm',2.4,(W,s,t)=>({a:HD(W,'mill'),b:part_(W,t,p=>p.cl<2,{min:30})}),{},{w:6});rb('patent','my',2.6,(W,s,t)=>({a:h(W),b:HD(W,'mill')}),{},{w:7});rb('fake','y',1.8,(W,s,t)=>({a:jobP(W,t,/medic|splicer|broker/)}));rb('journal','k',3.4,(W,s,t)=>({a:h(W)||part_(W,t,null,{min:16})}),{},{w:7});rb('over','k',2,(W,s,t)=>({a:part_(W,t,null,{min:8})}))}

/* ============ something in the ground ============ */
const BURY={dog:['the dog, {s.dog}, in the good box','a small box, with a collar in it and a small skeleton, curled up'],fiddle:['a fiddle, which {a.he} had sworn to God {a.he} would give up','a fiddle, wrapped like a baby'],leg:['a wooden leg, that had belonged to somebody {a.he} did not like to speak of','a wooden leg, polished, in a shirt'],letter:['eleven letters that had come for somebody else','eleven letters, unopened'],cheese:['a cheese, for reasons that had made sense at the time','what had once been a cheese'],wig:['{a.his} father\'s wig, with full honors','a wig, lying in state'],nothing:['an empty chest, so that people would stop asking','an empty chest, with a slate in it that said MIND YOUR OWN BUSINESS'],portrait:['a portrait of {a.himself} that was too good a likeness','a portrait of somebody, face down']};
GRAM(String.raw`
~rumorgold
the founder's gold
a crown
the church silver
nine hundred pounds in a boot
a map to another, better, box
the other half of the deeds
a king's ransom, for some king
`);
FAM.buried=(W)=>{const r=W.R,B=W.EB,what=r.k(Object.keys(BURY)),s=saga(W,'buried','',{what,dog:r.k(DOGN0),buried:BURY[what][0],inside:BURY[what][1],rumor:gen(r,'rumorgold')});s.title=cap(s.x.rumor);const spot=lotAt(W,0,r.k([-3,1,4,7,13,14,-12,-14]));
  at(W,yr(W,1586+r()*60),(W,t)=>{const a=part_(W,t,p=>p.cl>=1,{min:26,live:4});if(!a)return;s.x.spot=spot.i;const ob=thing(W,'dogbox','box that had been buried',t,a,{saga:'buried'});ob.hold=1;s.obs.push(ob.id);const e=sev(W,s,'goldtruth',t,{a},{s:1,kn:[a],w:6,c:0,lot:spot.i});ob.src=e.id;hide(W,ob,spot.i,t,'buried',a,{e});
    at(W,t+r.r(6,40),(W,t2)=>{const b=part_(W,t2,p=>p.tr[WIT]>45,{min:18,max:60});if(b)sev(W,s,'goldrumor',t2,{a:b},{w:5,lot:spot.i});weave(W,s,t2+r.r(20,50),[24,56])})})};
const DOGN0=['Biter','Moll','Captain','Ruff','Penny','Tansy','Bishop','Gravy','Duke','Mustard'];
beat('buried','golddig','vtscmk',3,(W,s,t,r)=>{const a=part_(W,t,null,{min:14,max:60}),b=r()<.5?part_(W,t,p=>p!==a,{min:14,max:60}):null;return a?sev(W,s,'golddig',t,{a,b},{w:4.5,x:{k:r.i(7)},lot:s.x.spot}):null},{max:5,if:(W,s)=>!s.x.found});
beat('buried','goldclub','cm',1.6,(W,s,t)=>{const a=part_(W,t,null,{min:30});return a?sev(W,s,'goldclub',t,{a},{w:3.5,lot:s.x.spot}):null},{if:(W,s)=>!s.x.found});
beat('buried','goldfound','scmyk',2.4,(W,s,t)=>{if(t-W.E[s.ev[0]].t<140)return null;const a=part_(W,t,null,{min:8,max:60});if(!a)return null;const ob=W.O[s.obs[0]],spot=W.lots[s.x.spot];ob.hold=0;const h=spot.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,spot,t,'digging where everyone else had stopped',null,a);W.E[s.ev[0]].pub=t;s.x.found=t;return sev(W,s,'goldfound',t+.02,{a},{w:7,lot:s.x.spot})});
beat('buried','goldafter','cmyk',2,(W,s,t)=>{const a=part_(W,t,null,{min:12});return a?sev(W,s,'goldafter',t,{a},{w:4,lot:s.x.spot}):null},{if:(W,s)=>s.x.found});

/* ============ a letter that takes its time ============ */
const LATE={ask:['a proposal','I mean to ask you something when I come home, and I thought that if I said so now you would have time to think how to say no kindly. If it is yes, put a light in your window the night I come. If it is no, you need not answer. I will know.','{c} looked for a light in {d}\'s window, and did not see one, and went on by'],sorry:['an apology','It was me, and I am sorry, and I have been sorry every day since. I am not asking you to forgive it. I only want you to know it was not your fault, because I have let you think so.','{d} went on believing it was {d.his} own fault'],warn:['a warning','Do not put your money in with him. I have seen the books. Do not say how you know. Burn this.','{d} put in everything'],found:['news','I have found him. He is well. He is called something else now, but he has your way of sitting. Come, or write, and I will keep him talking.','{d} never knew that he had been found'],recipe:['the rest of a recipe','I have been thinking about what I did. It wants a spoon of vinegar. I left it out when I told you, and I watched you wonder. I am too old to go to my grave with a spoon of vinegar on my conscience.','{d} went on making it wrong'],debt:['a debt, repaid','Here is the nine dollars. I know you said to forget it. I have not been able to forget it. Count it, and then think well of me.','{d} thought of {c} as a cheat, and said so at the funeral']};
GRAM(String.raw`
~latewhere
behind the sorting case at the station
in the lining of a coat that was given away
under the drawer paper in a desk
inside the piano
down behind the stair, where the boy had dropped it
in a library book nobody took out
`);
FAM.late=(W)=>{const r=W.R,B=W.EB,lk_=r.k(Object.keys(LATE)),L=LATE[lk_],s=saga(W,'late','The letter that took its time',{lk:lk_,what:L[0],text:L[1],harm:L[2],where:gen(r,'latewhere')});
  at(W,yr(W,1745)+r()*(B[4]+(B[5]-B[4])*.4-yr(W,1745)),(W,t)=>{let A=part_(W,t,p=>p.lit&&(lk_!=='ask'||single(W,p)),{min:18,max:lk_==='ask'?30:65});if(!A)return;const D=part_(W,t,p=>p!==A&&(lk_!=='ask'||single(W,p)&&fits(A,p)&&!related(W,A,p)),{min:18,max:lk_==='ask'?30:60,live:30});if(!D)return;A.lit=D.lit=1;s.x.c=A.id;s.x.d=D.id;s.x.t0=t;const e=sev(W,s,'lostletter',t,{a:A,b:D},{w:7,c:0,s:1,kn:[A]});const ob=thing(W,'letter',`letter addressed to ${full(D)}`,t,A,{saga:'late'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);const st=W.B.find(b=>b&&b.y1===Infinity&&(b.k==='station'||b.k==='inn2'||b.k==='hotel'));s.x.lot=st?st.lot:lotAt(W,0,-5).i;hide(W,ob,s.x.lot,t,s.x.where,A,{e});
    at(W,t+1+r()*4,(W,t2)=>{if(here(D))sev(W,s,'nosword',t2,{a:D,b:A},{w:5})});
    at(W,Math.min(B[8]-12,t+45+r()*170),(W,t2)=>{ob.hold=0;const a=jobP(W,t2,/mail carrier|janitor|carpenter|electrician|librarian|clerk|drone|archivist|mender|scavenger/);if(!a)return;const L2=W.lots[ob.at.lot],h=L2&&L2.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L2,t2,r.k(['moving the furniture','looking for something else','mending a drawer']),null,a);const b=part_(W,t2,p=>p!==a,{of:D,min:14})||part_(W,t2,p=>p!==a,{min:60});if(b){give(W,ob,b,'delivered',t2+.05);e.pub=t2;sev(W,s,'deliveredlate',t2+.05,{a,b,c:A,d:D},{w:8,x:{yrs:Math.floor(t2-t)}});if(r()<.6)at(W,t2+.5+r()*9,(W,t3)=>{if(okT(t3,b))sev(W,s,'lateafter',t3,{a:b,c:A,d:D},{w:5})})}})})};

/* ============ an odd rent ============ */
GRAM(String.raw`
~rent
one red rose, at midsummer
a goose, alive, and in good spirits
a song, sung under the window, all the verses
the first snowball of the winter
an honest answer to one question
one shoe
a cup of water from the spring, carried without spilling
a compliment
seven walnuts and a clean handkerchief
a good joke
~granted
the ground under the [hall|church]
the use of the bridge
the water of the spring
the right to ring a bell after dark
the whole of the green
the name of the town
`);
FAM.bargain=(W)=>{const r=W.R,B=W.EB,h=r.k(['mill','orchard','word','heal','hearth','forge']),rent=gen(r,'rent'),s=saga(W,'bargain','',{h,rent,got:gen(r,'granted'),sur:W.house[h].sur});s.title=`The rent: ${rent}`;
  at(W,B[1]+(B[2]-B[1])*r.r(.3,.98),(W,t)=>{const a=HD(W,h),b=part_(W,t,p=>p!==a&&p.cl>=1,{min:28});if(!a||!b)return;s.x.t0=t;sev(W,s,'rentset',t,{a,b},{w:6,c:0});weave(W,s,t+r.r(18,40),[18,44])})};
{const nb=(k,eras,w,re,o={},eo={})=>beat('bargain',k,eras,w,(W,s,t)=>{const a=re?jobP(W,t,re):part_(W,t,null,{min:16}),b=HD(W,s.x.h);return a?sev(W,s,k,t,{a,b:b!==a?b:null},{w:4.5,...eo,kn:eo.s?[a]:null,x:{n:Math.floor(t-s.x.t0)}}):null},o);
 nb('rentpaid','vtscmyk',3,/clerk|constable|parson|mayor|soldier|secretary/,{max:4},{w:3.5});nb('rentmissed','vtsc',2.4,/clerk|constable|parson/,{},{w:6,s:1});nb('rentswap','tsc',1.8,null);nb('rentcourt','tsc',2.2,/lawyer|clerk/);nb('rentsecret','scm',2.2,/clerk|secretary|janitor|bookkeeper/,{},{w:6,s:1});nb('rentfound','scm',2.2,/lawyer|paralegal|librarian|city clerk/,{},{w:6});nb('rentbuy','cm',2,/real estate|product|lawyer|insurance/);nb('rentdrone','my',2,/drone|compliance|software/);nb('rentdefault','y',2.4,/compliance|shell|lawyer/,{},{w:7});nb('rentlast','k',4,null,{},{w:6.5})}

/* ============ two babies ============ */
FAM.swap=(W)=>{const r=W.R,B=W.EB,s=saga(W,'swap','The two babies',{why:r.k(['in the dark, after a fire, by somebody very tired','on purpose, by a nurse who thought the poor child ought to have a turn','because two blankets were the same color','on purpose, by one of the grandmothers'])});const t0=B[2]+r()*(B[4]+(B[5]-B[4])*.5-B[2]);
  const go=(W,t)=>{const K=W.live.filter(p=>t-p.b<1.1&&t-p.b>.01&&p.ma&&here(W.P[p.ma])&&!p.osec&&!p.fd&&!p.cam&&!p.tw&&p.d0>t+45&&W.P[p.ma].hh===p.hh);let a=null,b=null;for(const x of K){for(const y of K)if(x!==y&&x.hh!==y.hh&&x.g===y.g&&Math.abs(W.P[x.ma].cl-W.P[y.ma].cl)>=1&&!W.P[x.ma].keep&&!W.P[y.ma].keep){a=x;b=y;break}if(a)break}
    if(!a){if(t<t0+30&&coming(W,t))at(W,t+1,go);else s.title='Two babies, nearly';return}
    const ma=W.P[a.ma],mb=W.P[b.ma],pa=W.P[a.pa]||null,pb=W.P[b.pa]||null,swp=(m,o,n)=>{if(!m)return;const i=m.ch.indexOf(o.id);if(i>=0)m.ch[i]=n.id};swp(ma,a,b);swp(pa,a,b);swp(mb,b,a);swp(pb,b,a);
    [a.ma,b.ma]=[b.ma,a.ma];[a.pa,b.pa]=[b.pa,a.pa];a.rm=ma.id;b.rm=mb.id;if(pa)a.ra=pa.id;if(pb)b.ra=pb.id;[a.l,b.l]=[b.l,a.l];[a.f,b.f]=[b.f,a.f];[a.cl,b.cl]=[b.cl,a.cl];const ha=a.hh,hb=b.hh;joinHH(W,a,hb,t);joinHH(W,b,ha,t);for(const p of[a,b]){const o=p===a?b:a;const e=W.E[o.be];if(!e)continue}
    const n=HD(W,'heal')||part_(W,t,null,{min:20});s.x.a=a.id;s.x.b=b.id;s.x.n=n?n.id:0;s.title=`${a.f} and ${b.f}`;const hi=W.P[a.ma].cl>=W.P[b.ma].cl?a:b,lo=hi===a?b:a;s.x.hi=hi.id;s.x.lo=lo.id;a.star+=5;b.star+=5;sev(W,s,'swapped',t,{a:hi,b:lo,c:n},{w:8,c:0,s:1,kn:[n]});
    at(W,t+r.r(9,17),(W,t2)=>{if(okT(t2,a,b))sev(W,s,'swapsee',t2,{a,b},{w:5})});at(W,t+r.r(18,42),(W,t2)=>{const q=r()<.5?a:b,o=q===a?b:a;if(okT(t2,q))sev(W,s,r()<.5&&okT(t2,o)?'swapwork':'swapodd',t2,{a:q,b:okT(t2,o)?o:null,c:W.P[q.ma]&&here(W.P[q.ma])?W.P[q.ma]:null},{w:5})});
    if(r()<.7)at(W,t+r.r(22,48),(W,t2)=>{const nn=s.x.n&&here(W.P[s.x.n])?W.P[s.x.n]:null;const l=[a,b].find(q=>okT(t2,q));if(nn&&l){sev(W,s,'swaptold',t2,{a:nn,b:l},{w:7,s:1,kn:[nn,l]});s.x.told=l.id}});weave(W,s,t+r.r(55,85),[22,50])};at(W,t0,go)};
{const pr=(W,s,t)=>{const a=part_(W,t,null,{of:W.P[s.x.a],min:16,only:1}),b=part_(W,t,p=>p!==a,{of:W.P[s.x.b],min:16,only:1});return a&&b?[a,b]:null};const sb=(k,eras,w,o={},eo={})=>beat('swap',k,eras,w,(W,s,t)=>{if(o.y0&&can(W,t)<o.y0)return null;const A=pr(W,s,t);return A?sev(W,s,k,t,{a:A[0],b:A[1]},{w:5,...eo}):null},o);
 sb('swapheir','tscmy',2);sb('swapphoto','scm',2,{y0:1870});sb('swaptest','cmy',3,{y0:1998},{w:7});sb('swapparty','my',2,{if:(W,s)=>s.used.swaptest});sb('swapchair','tscmyk',1.6);sb('swapend','k',3,{},{w:6})}

/* ============ a society with a purpose ============ */
GRAM(String.raw`
~purpose
to catch whoever was stealing hens
to eat one particular pudding once a year
to keep an eye on the river
to remember a man nobody could now name
to stop the parson singing
to settle, once and for all, which way the stairs should go
to make sure that nobody ate alone
to guard a [spoon|door|well], for reasons given to members
~handshake
two fingers and a cough
the left hand, and then, after a pause, the right
no handshake, but a look as if there had been one
a knock on your own hat
~password
"Not before the soup."
"Is it the goose?"
"It was always a Tuesday."
"I have the other glove."
"Mind the step."
`);
FAM.society=(W)=>{const r=W.R,B=W.EB,nm=`The ${r.k(['Ancient','Honourable','Provisional','Lower','Left-Handed','Unhurried','Second'])} ${r.k(['Order','Society','Company','Brotherhood','Committee','Fellowship'])} of the ${gen(r,'noun2')}`,s=saga(W,'society',nm,{nm,for:gen(r,'purpose'),shake:gen(r,'handshake'),pass:gen(r,'password')});
  at(W,B[1]+(B[2]-B[1])*.4+r()*(B[3]+(B[4]-B[3])*.4-B[1]-(B[2]-B[1])*.4),(W,t)=>{const a=part_(W,t,null,{min:20}),b=part_(W,t,p=>p!==a,{min:20}),c=part_(W,t,p=>p!==a&&p!==b,{min:20});if(!a||!b)return;s.x.mem=[a.id,b.id];sev(W,s,'clubstart',t,{a,b,c},{w:5,c:0});weave(W,s,t+r.r(14,30),[16,38])})};
{const cb=(k,eras,w,o={},eo={})=>beat('society',k,eras,w,(W,s,t)=>{const a=part_(W,t,null,{min:18});const b=part_(W,t,p=>p!==a,{min:18});if(!a)return null;s.x.mem.push(a.id);return sev(W,s,k,t,{a,b},{w:4,...eo})},o);
 cb('clubjoin','vtscmyk',2.6,{max:3});cb('clubforgot','tsc',2.6);cb('clubsplit','tscm',2);cb('clubhall','sc',1.8);cb('clubspy','tscy',1.8);cb('clubruns','scm',2,{},{w:5.5});cb('clubweb','cm',2);cb('clubbanned','vty',1.6);cb('clubhelps','scmy',2,{},{w:5});cb('clubquiet','k',3.4,{},{w:6});cb('clublast','k',3,{if:(W,s,t)=>t>W.EB[7]+25},{w:6.5})}

/* ============ the parrot ============ */
GRAM(String.raw`
~parrot
"He's under the stairs!"
"Not the blue one!"
"Tell her no!"
"Who moved the ladder?"
"Goodnight, Captain."
"That's not your soup."
"I saw that."
"Shut the gate!"
"It was Hubert."
`);
FAM.parrot=(W)=>{const r=W.R,B=W.EB,says=gen(r,'parrot'),s=saga(W,'parrot',`The bird that says ${says}`,{says,nm:r.k(['Admiral','Mrs. Bones','Solomon','Nuisance','Lady Jane','Uncle','Pepper']),truth:r.k(['It had learned it in one evening, in 1698, from somebody who was never seen again.','It was the last thing its first owner ever said, and it had been about a cheese.','Nobody had ever said it to the bird. It had made it up.','It had been the punch line of a joke.','It was true at the time.'])});
  at(W,B[2]+r()*40,(W,t)=>{const a=jobP(W,t,/bargeman|merchant|peddler|soldier|innkeeper/);if(!a)return;s.x.h=a.id;sev(W,s,'birdcame',t,{a},{w:5,c:0});weave(W,s,t+r.r(8,22),[11,27])})};
{const pb=(k,eras,w,o={},eo={})=>beat('parrot',k,eras,w,(W,s,t)=>{const old=s.x.h&&here(W.P[s.x.h])?W.P[s.x.h]:null;let a=old&&!o.move?old:null;if(!a){a=part_(W,t,p=>p!==old,{min:12});s.x.h=a?a.id:0}if(!a)return null;const b=o.move&&old?old:k==='birdlove'?(single(W,a)&&!a.nowed&&t-a.b<60?part_(W,t,p=>p!==a&&single(W,p)&&!p.nowed&&fits(a,p)&&!related(W,a,p)&&Math.abs(p.b-a.b)<14,{min:18}):null):part_(W,t,p=>p!==a,{min:16});if(k==='birdlove'&&!b)return null;return sev(W,s,k,t,{a,b},{w:3.8,...eo})},o);
 pb('birdgoes','tscmy',3.4,{max:6,move:1});pb('birdalarm','tsc',2);pb('birdcourt','tsc',1.8,{},{w:5});pb('birdlove','tsc',1.4);pb('birdteach','tscm',1.8);pb('birdmatch','sc',1.3);pb('birdnight','cm',1.5);pb('birdchip','y',2);pb('birdquiet','k',5,{end:1},{w:6})}

/* ============ a thing that must be fed ============ */
FAM.alive=(W)=>{const r=W.R,B=W.EB,kind=r.k(['starter','starter','fire','soup']),s=saga(W,'alive',{starter:'The starter',fire:'The fire that has not gone out',soup:'The pot that is never empty'}[kind],{kind,nm:kind==='starter'?r.k(['Old Tom','Mother','Gurgle','the Beast','Bess','Himself','Agnes','the Lodger']):kind==='fire'?'the fire':'the pot'});
  at(W,yr(W,1596+r()*55),(W,t)=>{const a=HD(W,'hearth');if(!a)return;s.x.t0=t;if(kind==='starter'){const ob=thing(W,'starter',`crock of starter called ${s.x.nm}`,t,a,{to:a,tie:1,saga:'alive'});s.obs.push(ob.id);s.x.o=ob.id}sev(W,s,'alive',t,{a},{w:6,c:0,x:{k:kind+'_born'}});weave(W,s,t+r.r(16,40),[18,42]);at(W,B[7]+.5,(W,t2)=>{const q=HD(W,'hearth')||part_(W,t2,null,{min:16});if(q)sev(W,s,'alive',t2,{a:q},{w:7,x:{k:kind+'_quiet'}})})})};
{const ab=(k,eras,w,o={},eo={})=>beat('alive',k,eras,w,(W,s,t)=>{const a=HD(W,'hearth')||part_(W,t,null,{min:16});if(!a||(o.only&&o.only!==s.x.kind)||o.y0&&can(W,t)<o.y0||o.y1&&can(W,t)>o.y1)return null;if(k==='web')a.web=1;const b=o.b?part_(W,t,p=>p!==a&&(o.b===1||o.b.test(p.job)),{min:13,max:60})||part_(W,t,p=>p!==a,{min:13}):null;return sev(W,s,'alive',t,{a,b},{w:5,...eo,x:{k:s.x.kind+'_'+k}})},{...o});
 ab('winter','vt',2.6);ab('fire','ts',2.4,{b:1},{w:6});ab('hat','vts',1.7,{only:'starter'});ab('hungry','sc',2.4,{b:1});ab('almost','scm',2.4,{b:/baker|cook/},{w:6});ab('web','c',4,{y0:1994,y1:2007});ab('share','cm',2);ab('claim','tsc',1.6,{b:1});ab('inspector','cmy',2,{b:/compliance|policeman|police|nurse|engineer/});ab('illegal','y',3,{b:/compliance|repo|brand/});ab('cell','y',2);ab('poor','k',3);ab('last','k',3,{if:(W,s,t)=>t>W.EB[7]+40},{w:7})}

/* ============ the bell ============ */
FAM.bell=(W)=>{const r=W.R,B=W.EB,s=saga(W,'bell',r.k(['The bell under the river','The bell with names in it','A shade flat']),{});const lot=lotAt(W,0,SPOT.church[1]).i;
  at(W,B[1]+(B[2]-B[1])*r.r(.52,.9),(W,t)=>{const a=HD(W,'forge');if(!a)return;let src=null;for(const k of['sickness','wolves','flood','cold1','murrain'])if(W.pubs&&W.pubs[k]&&W.E[W.pubs[k]].r.dead&&W.E[W.pubs[k]].r.dead.length>2){src=W.E[W.pubs[k]];break}const P=src?src.r.dead.slice(0,24):W.P.filter(p=>p&&p.d<t&&p.d>t-20).slice(-14).map(p=>p.id);const ob=thing(W,'bell','bell with names cast in it',t,a,{saga:'bell'});s.obs.push(ob.id);ob.at={g:W.org.church.id};ob.ch.push([t,0,'hung in the church',0,lot,W.org.church.id]);s.x.names=P;s.x.who=src?PUBN[src.x.k]:'the last hard years';sev(W,s,'bellcast',t,{a},{c:src||0,w:7,lot,x:{n:P.length},o:ob});s.x.st='up';weave(W,s,t+r.r(8,40),[22,50])})};
{const bb=(k,eras,w,st,to,re,o={},eo={})=>beat('bell',k,eras,w,(W,s,t)=>{const a=re?jobP(W,t,re):part_(W,t,null,{min:12});if(!a)return null;const ob=W.O[s.obs[0]];const lot=to==='river'||st==='river'?lotAt(W,0,11).i:lotAt(W,0,SPOT.church[1]).i;const e=sev(W,s,k,t,{a},{w:5,lot,o:ob,...eo,kn:eo.s?[a]:null});if(to){s.x.st=to;ob.at=to==='river'?{river:1}:{g:(W.org.hall&&to==='hall'?W.org.hall:W.org.church).id};ob.ch.push([t,0,{river:'lost in the river',hall:'hung in the hall',up:'hung again',coal:'hidden under the coal',down:'fallen'}[to]||to,e.id,lot,0])}return e},{...o,if:(W,s,t)=>(!st||s.x.st===st)&&(!o.if||o.if(W,s,t))});
 bb('belllost','vts',2.6,'up','river',null,{},{w:7});bb('bellheard','tsc',2.6,'river',null,null,{max:3},{w:4});bb('bellfound','scm',2.4,'river','hall',/stevedore|bricklayer|engineer|mill hand|flood/,{},{w:7});bb('bellrung','vtsc',1.6,'up',null,null);bb('bellhid','sc',2,'hall','hall',/janitor|night|clerk/,{},{w:6,s:1});bb('bellhid2','vts',1.6,'up','up',/sexton|gravedigger|laborer/,{},{w:6,s:1});bb('bellmark','my',2,null,null,/brand|product|shell/);bb('bellwater','k',3.4,null,'up',null,{},{w:6});bb('bellfell','k',2.6,'up','down',null,{if:(W,s,t)=>t>W.EB[7]+30},{w:6})}

/* ============ the locked doors ============ */
FAM.locked=(W)=>{const r=W.R,B=W.EB,s=saga(W,'locked','The locked doors',{note:r.k(['_Doors. Lost minutes. Chain._','_Nine minutes a day at the doors. Chain them._','_Too much going out for air. See to it._','_Doors: remedy by Monday._'])});W.lockedOn=1;
  at(W,Math.floor(B[3]+(B[4]-B[3])*r.r(.35,.85))+.09,(W,t)=>{const O=HD(W,'mill'),m=W.org.mill.id,W1=part_(W,t,p=>p.org===m,{min:15,max:40,live:40});if(!O||!W1)return;const e=sev(W,s,'doors',t-.003,{a:O,b:W1},{w:8,s:1,kn:[O,W1],c:0,lot:lotAt(W,0,7).i});const e2=disaster(W,'millfire',t,{dead:.028,max:31,n0:7,fled:1,f:p=>p.org===m&&p!==W1,c:e});s.ev.push(e2.id);e2.sg=s.id;e2.r.witness=W1.id;W1.ev.push(e2.id);W.mfire=e2;s.x.w=W1.id;s.x.own=O.id;
    at(W,t+.2,(W,t2)=>{const j=jobP(W,t2,/lawyer|physician|policeman/);sev(W,s,'inquest',t2,{a:j,c:O},{w:7})});const ob=thing(W,'ledger','payroll ledger with a note in the margin',t,O,{saga:'locked'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);hide(W,ob,lotAt(W,0,8).i,t+.1,'wall',O,{e});weave(W,s,t+r.r(12,40),[18,42])})};
{const lb=(k,eras,w,f,o={},eo={})=>beat('locked',k,eras,w,(W,s,t)=>{const R=f(W,s,t);return R&&R.a?sev(W,s,k,t,{...R,c:W.P[s.x.own]},{w:5,...eo}):null},o);
 lb('lockednames','sc',2,(W,s,t)=>({a:part_(W,t,null,{min:8,max:60})}));lb('lockedlaw','sc',1.8,(W,s,t)=>({a:jobP(W,t,/lawyer|reporter|teacher|nurse/)}));lb('ledger','scm',3,(W,s,t)=>{const ob=W.O[s.obs[0]];if(!ob)return null;ob.hold=0;const a=jobP(W,t,/secretary|janitor|bookkeeper|city clerk|archivist/);if(!a)return null;const L=lotAt(W,0,8),h=L.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,L,t,'clearing the old records room',null,a);else if(!ob.gone)give(W,ob,a,'found',t);return{a,b:W.P[s.x.w]}},{},{w:7});
 lb('memorialpage','c',5,(W,s,t)=>{if(can(W,t)<1994||can(W,t)>2007)return null;const a=part_(W,t,p=>p.lit,{of:W.P[s.x.w],min:18,max:70});if(a)a.web=1;const d=evOf(W,s,'doors');if(d&&a)d.pub=t;return{a}},{if:(W,s)=>s.used.ledger},{w:6});lb('remembrance','my',2.4,(W,s,t)=>({a:HD(W,'mill')}));lb('lockedghosts','y',2,(W,s,t)=>({a:part_(W,t,null,{min:20})}));lb('lockeddoor','k',3,(W,s,t)=>({a:part_(W,t,null,{min:14})}),{},{w:6})}

/* ============ a box for later ============ */
GRAM(String.raw`
~askfuture
Do people still get lonely on Sundays?
Did we stop being afraid of it?
Is the tree still there?
Do you still have to be polite to people you don't like?
What happened to us?
Do you have a word for the feeling when you go back for your hat?
Did anybody ever find out who took the pie?
Are there still birds in the mornings, or did somebody fix that?
~answer
Yes.
Yes. We still do.
Not yet.
I asked around. Nobody knows.
It's still there. I went and looked.
Worse. But we've got better at it.
`);
FAM.capsule=(W)=>{const r=W.R,B=W.EB,n=r.k([50,75,100,100,150]),s=saga(W,'capsule',`To be opened in ${n} years`,{n,q:gen(r,'askfuture'),ans:gen(r,'answer')});const lot=lotAt(W,0,-4);
  at(W,B[3]+r()*(B[4]+(B[5]-B[4])*.4-B[3]),(W,t)=>{const a=part_(W,t,p=>p.cl>=2,{min:30}),k=[];for(let i=0;i<3;i++){const c=part_(W,t,p=>p.lit&&!k.includes(p)&&p!==a,{min:i?20:8,max:i?80:13});if(c)k.push(c)}if(!a||!k.length)return;const e=sev(W,s,'capsule',t,{a,all:k},{w:5,c:0,lot:lot.i,x:{to:Math.floor(t)+n}});for(const p of k){p.star+=2;(p.sgs=p.sgs||[]).push(s.id)}const ob=thing(W,'capsule',`copper box to be opened in ${n} years`,t,a,{saga:'capsule'});ob.hold=1;ob.src=e.id;s.obs.push(ob.id);hide(W,ob,lot.i,t,'buried',a,{e});
    at(W,t+n,(W,t2)=>{ob.hold=0;const m=(W.org.hall&&orgCur(W,W.org.hall))||part_(W,t2,null,{min:30}),b=part_(W,t2,p=>p!==m,{of:k[0],min:7})||part_(W,t2,p=>p!==m,{min:20});if(!m||!b)return;const h=lot.hid.find(h=>h.o===ob.id);if(h)unearth(W,h,lot,t2,'with a band playing',null,m);const e2=sev(W,s,'capsuleopen',t2+.01,{a:m,b,all:k},{w:7,lot:lot.i});if(r()<.7)sev(W,s,'capsuleagain',t2+.3,{a:b},{w:5,lot:lot.i,c:e2,x:{to:Math.floor(t2)+n}});weave(W,s,t2+r.r(18,50),[24,50])})})};
beat('capsule','capsulesold','my',3,(W,s,t)=>{const a=jobP(W,t,/brand|memory|broker|real estate|shell/);return a?sev(W,s,'capsulesold',t,{a},{w:5,lot:lotAt(W,0,-4).i}):null},{if:(W,s)=>s.ev.length>2});
beat('capsule','capsuleearly','cm',2,(W,s,t)=>{const a=part_(W,t,null,{min:9,max:17});return a?sev(W,s,'capsuleearly',t,{a},{w:4,lot:lotAt(W,0,-4).i}):null});
beat('capsule','capsulek','k',4,(W,s,t)=>{const a=part_(W,t,null,{min:7});return a?sev(W,s,'capsulek',t,{a},{w:6,lot:lotAt(W,0,-4).i}):null});

/* ============ a key and a box ============ */
const BOXNOTE=[['I am not your uncle. I am your father. I have loved being your uncle, and it is the best I was let.','_I am not your uncle. I have loved being your uncle._'],['The money is in the other box. There is no other box. I am sorry. I wanted to see what you would do, and now I never shall.','_There is no other box. I am sorry._'],['It was you I should have asked. I asked your sister because she was nearer the door.','_It was you I should have asked._'],['You always said that I never listened. Here is everything you said, the year you were seven. I wrote it down.','_Here is everything you said, the year you were seven._'],['If you are reading this then you have got it open without the key, and I am proud of you.','_without the key, and I am proud of you_']];
FAM.keybox=(W)=>{const r=W.R,B=W.EB,n=r.k(BOXNOTE),s=saga(W,'keybox','The key and the box',{note:n[0],bit:n[1]});
  at(W,B[2]+r()*(B[3]+(B[4]-B[3])*.5-B[2]),(W,t)=>{const A=jobP(W,t,/clockmaker|smith|lawyer|cooper|surgeon|engineer/,{live:5}),D=(A&&folkOf(W,A,t,8)[0])||part_(W,t,p=>p!==A,{min:10,max:40});if(!A||!D)return;A.lit=1;const e=sev(W,s,'boxmade',t,{a:A,b:D},{w:6,c:0,s:1,kn:[A]});const bO=thing(W,'lockbox','small locked box',t,A,{to:A,tie:1,saga:'keybox'}),kO=thing(W,'key','key that opens nothing anyone owns',t,A,{to:A,tie:1,saga:'keybox'});bO.src=kO.src=e.id;s.obs.push(kO.id,bO.id);s.x.a=A.id;s.x.c=D.id;
    at(W,t+2+r()*9,(W,t2)=>{const q=here(D)?D:part_(W,t2,null,{min:16});if(q&&kO.at.p)give(W,kO,q,'given, with instructions to ask about it later',t2);const m=part_(W,t2,p=>p!==q&&p!==A,{min:20});if(m)give(W,bO,m,'sold by mistake with the furniture',t2+.3)});weave(W,s,t+r.r(40,80),[30,60])})};
{const ow=(W,t,ob,not)=>{if(ob.at&&ob.at.p&&here(W.P[ob.at.p])&&W.P[ob.at.p].d0>t+.1)return W.P[ob.at.p];const p=part_(W,t,q=>q!==not,{min:18});if(p)give(W,ob,p,W.R.k(['found in a drawer','bought at a flea market for four dollars','left in a coat','won in a raffle']),t-.1);return p};
 beat('keybox','boxnear','tscmy',3,(W,s,t)=>{const k=ow(W,t,W.O[s.obs[0]]),b=k&&ow(W,t,W.O[s.obs[1]],k);if(!k||!b||k===b)return null;return sev(W,s,'samebuilding',t,{a:k,b},{w:6,s:1,kn:[],x:{k:W.R.i(5)}})},{max:3});
 beat('keybox','boxtried','scmy',1.8,(W,s,t)=>{const b=ow(W,t,W.O[s.obs[1]]);return b?sev(W,s,'boxtried',t,{a:b},{w:4}):null},{max:2});
 beat('keybox','keylost','scmyk',1.4,(W,s,t)=>{const a=ow(W,t,W.O[s.obs[0]]);if(!a)return null;const e=sev(W,s,'keylost',t,{a},{w:4.5});give(W,W.O[s.obs[0]],{gone:1},'melted down with the rest',t+.01,{e});W.O[s.obs[0]].gone=t;return e});
 beat('keybox','boxopened','cmyk',1.9,(W,s,t)=>{const a=ow(W,t,W.O[s.obs[1]]);if(!a)return null;const withKey=W.R()<.3&&!W.O[s.obs[0]].gone;const b=withKey?ow(W,t,W.O[s.obs[0]],a):null;const e=sev(W,s,'boxopened',t,{a,b:W.P[s.x.a],c:W.P[s.x.c],d:b},{w:8,x:{key:b?1:0}});W.O[s.obs[1]].gone=t;const m=evOf(W,s,'boxmade');if(m)m.pub=t;return e},{end:1})}

/* ============ the wedding that could not be explained ============ */
FAM.banns=(W)=>{const r=W.R,B=W.EB,s=saga(W,'banns','The banns nobody would read',{});at(W,B[1]+(B[2]-B[1])*.4+r()*(B[3]-B[1]-(B[2]-B[1])*.4),(W,t)=>{const a=part_(W,t,p=>single(W,p)&&!p.nowed&&p.ma,{min:19,max:30});if(!a)return;const b=part_(W,t,p=>p!==a&&!p.nowed&&single(W,p)&&p.g!==a.g&&!related(W,a,p)&&p.ma&&p.pa,{min:18,max:30}),R=orgCur(W,W.org.church);if(!b||!R||R===a||R===b)return;const F=W.P[a.pa]||W.P[a.ra],M=W.P[b.ma];if(F)b.ra=F.id;
    const e=sev(W,s,'bannstruth',t-.01,{a:M,b:F,c:b,d:R},{w:6,s:1,kn:[R,M].filter(Boolean),c:0});sev(W,s,'bannsrefused',t,{a,b,c:R},{w:7,c:e});s.x.a=a.id;s.x.b=b.id;a.nowed=1;at(W,t+r.r(8,22),(W,t2)=>{if(here(a)||here(b))sev(W,s,'bannsafter',t2,{a:here(a)?a:b,b:here(a)?b:a},{w:5})});
    if(r()<.5)at(W,t+r.r(25,50),(W,t2)=>{if(here(M)&&here(b))sev(W,s,'bannstold',t2,{a:M,b},{w:6,s:1,kn:[M,b]})});at(W,yr(W,1995+r()*9),(W,t2)=>{const q=part_(W,t2,p=>p.lit,{of:b,min:20,max:75});if(q){q.web=1;sev(W,s,'bannstree',t2,{a:q},{w:6});e.pub=t2}})})};

/* ---------- choose a set for this cycle ---------- */
const FAMW={wrong:1.3,absence:1.2,keepsake:1.3,tune:1.1,picture:.9,book:1,map:1,hero:1,remedy:1,buried:.9,late:1,bargain:1,swap:.9,society:1,parrot:.8,alive:1,bell:.9,locked:.7,capsule:.9,keybox:.9,banns:.7};
function setupSagas(W){const r=W.R;FAM.sin(W);FAM.feud(W);const pool=Object.entries(FAMW);const n=12+r.i(3);for(let i=0;i<n&&pool.length;i++){const k=r.w(pool.map((x,j)=>[j,x[1]]));const f=pool[k][0];FAM[f](W);if((f==='wrong'||f==='keepsake')&&!W.sg[f+'2']&&r()<.3)pool[k]=[f,.5];else pool.splice(k,1)}}
const newWorld0=newWorld;newWorld=function(seed,cyc,prev,opt){const W=newWorld0(seed,cyc,prev,opt);W.sagas=W=>{setupSagas(W);publicTimes(W)};return W};
