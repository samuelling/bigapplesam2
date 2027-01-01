/* ============================================================
   Everyday stories. Each one casts real people near each other,
   writes what happened into the record, and may come due again years
   later, sometimes to somebody's grandchildren.
   ============================================================ */
const ST={},STW={};                      // the stories, and how likely each is by era (letters v t s c m y k)
const story=(k,w,f)=>{ST[k]=f;STW[k]=w};
const G_=(W,t,...ps)=>{for(const p of ps)if(p)guard(W,p,t+.2)};
const okT=(t,...ps)=>ps.every(p=>p&&here(p)&&p.b<t-1&&p.d0>t);
const grown=(p,t,a=17)=>p&&t-p.b>=a;
const E_=(W,t)=>eraC(W,t);
/* Sam, Matt and their families (16_cameo.js) only ever get the gentle stories */
const CAMOK=new Set(['quarrel','kind','saved','taught','bet','haunted','dig','sawdeer','ill','contest','obsess','nod','buriedbox','dream','signal','wish','orphanedtool','art']);
const pickNear=(W,p,t,f=()=>true)=>{const g=q=>q!==p&&!(W.dark&&q.cam)&&grown(q,t)&&okT(t,q)&&f(q);const A=near(W,p,12).filter(g);return A.length?W.R.k(A):cast(W,g,24)};
const friendOf=(W,p,t)=>{const A=ties(W,p,['friend','best','saved','savedby','mentor','pupil']).filter(q=>okT(t,q)&&!(W.dark&&q.cam));return A.length?W.R.k(A):null};
const folkOf=(W,p,t,min=0)=>{const A=[];for(const q of kin(W,p))if(here(q)&&t-q.b>=min&&q.d0>t)A.push(q);return A};
/* whoever lives right above, if anybody does */
function above(W,p){const u=homeU(W,p);if(!u)return null;const b=W.B[u.b];for(const id of b.us){const v=W.U[id];if(v.f===u.f+u.h&&v.c<u.c+u.w&&v.c+v.w>u.c&&v.hh&&v.hh.ms.length)return v.hh.ms.find(q=>W.y-q.b>=15)||v.hh.ms[0]}return null}
const learn=(p,e)=>{if(p&&e&&e.s&&!e.kn.includes(p.id)){e.kn.push(p.id);(p.sec=p.sec||[]).push(e.id)}};

const TOPIC={v:['stone','pig','well','grain','axe','oath','smoke'],t:['hedge','cart','dog','pew','debt','hat','drain'],s:['soot','piano','washing','stairs','boarder','cat','coal'],
  c:['footsteps','parking','radio','garbage','leak','cooking','dog','stroller'],m:['footsteps','packages','drone','bike','camera','renters','charger'],y:['air','bandwidth','heat','ads','drip','ghosts'],k:['blanket','water','watch','dog','tin','smoke']};
story('quarrel',{v:9,t:9,s:9,c:11,m:10,y:9,k:7},(W,p,t,r,e_)=>{
  let topic=r.k(TOPIC[e_]),q=null;if((e_==='c'||e_==='m')&&r()<.5){q=above(W,p);if(q&&q!==p)topic='footsteps'}
  if(topic==='footsteps'&&!(q=q||above(W,p)))topic=e_==='c'?'radio':'packages';
  q=q||pickNear(W,p,t,x=>!relTo(p,x,'love')&&x.hh!==p.hh);if(!q||!okT(t,p,q))return;
  const e=ev(W,'quarrel',t,{a:p,b:q},{x:{topic},w:2});bond(W,p,q,'enemy',3+p.tr[TEMP]/30,t,e);
  const heat=(p.tr[TEMP]+q.tr[TEMP])/200;
  if(r()<.22+heat*.4)at(W,t+.1+r()*2.5,(W,t2)=>{if(!okT(t2,p,q))return;const A=r()<.5?[p,q]:[q,p];const e2=ev(W,'spite',t2,{a:A[0],b:A[1]},{x:{topic,act:r.i(9)},w:2.5,c:e});bond(W,p,q,'enemy',3,t2,e2);
    if(r()<.3&&e_!=='k')at(W,t2+.3+r()*2,(W,t3)=>{if(okT(t3,p,q)){const w=r()<.5?p:q;ev(W,'court',t3,{a:A[1],b:A[0],win:w},{x:{topic},w:3,c:e2})}})});
  if(r()<.34)at(W,t+1+r()*14,(W,t2)=>{if(!okT(t2,p,q))return;const why=r.k(['illness','funeral','baby','storm','tired','enemy','joke']);const e3=ev(W,'madeup',t2,{a:p,b:q},{x:{topic,why,yrs:Math.floor(t2-t)},w:2.5,c:e});bond(W,p,q,'friend',4,t2,e3)});
});
story('kind',{v:9,t:8,s:9,c:9,m:7,y:6,k:12},(W,p,t,r,e_)=>{
  if(p.tr[WARM]+r()*60<62)return;
  const q=pickNear(W,p,t,x=>x.hh!==p.hh&&(x.cl<=p.cl||!spouse(W,x)));if(!q||!okT(t,p,q))return;
  const act=r.k(['food','night','work','coat','money','read','roof','word','ride','grave'].filter(a=>!(a==='read'&&q.lit)&&!(a==='ride'&&(e_==='v'||e_==='k'))));const sec=r()<.33&&act!=='night'&&act!=='read'&&act!=='roof';
  if(act==='read'){q.lit=1}
  const e=ev(W,'kind',t,{a:p,b:q},{x:{act,sec:sec?1:0},w:2.5,s:sec,kn:sec?[p]:null});if(!sec)bond(W,p,q,'friend',5,t,e);
  if(r()<.5)(W.debts=W.debts||[]).push({a:p.id,b:q.id,e:e.id,k:'kind'});
});
story('theft',{v:4,t:5,s:5,c:4,m:3,y:5,k:6},(W,p,t,r,e_)=>{
  if(p.tr[HON]>58&&r()<.8)return;const q=pickNear(W,p,t,x=>x.cl>p.cl||x.obj.length>0);if(!q||q.hh===p.hh||!okT(t,p,q))return;
  const ob=q.obj.length&&r()<.7?W.O[r.k(q.obj)]:null;const what=ob?'':r.k({v:['a ham','a purse','a hen','seed barley'],t:['a silver spoon','a purse','a bolt of cloth','a goose'],s:['the rent money','a watch','a brooch','a bicycle'],c:['the cash box','a coat','a radio','a wedding ring'],m:['a bicycle','a package','a phone','a password'],y:['a face','six hours of battery','a memory','a kidney deposit'],k:['a tin of peaches','a blanket','the good knife']}[e_]);
  const e=ev(W,'stole',t,{a:p,b:q},{o:ob,x:{what},w:4,s:1,kn:[p]});learn(p,e);if(ob)give(W,ob,p,'stolen',t,{e});
  const c=pickNear(W,q,t,x=>x!==p&&x.hh!==q.hh&&(x.arr||x.cl<=1));
  if(c&&r()<.62){const e2=ev(W,'blamed',t+.02+r()*.1,{a:q,b:c,k:p},{o:ob,x:{what},w:4,c:e});bond(W,q,c,'enemy',5,t,e2);if(r()<.4&&!c.keep)at(W,t+.3+r(),(W,t2)=>{if(okT(t2,c))depart(W,c,t2,'the accusation',{c:e2,w:3})});else if(c.org)setJob(W,c,r.k(JOBS[ERAK[eraIx(W,t)]]||JOBS.village)[0],t+.1,null)}
  const q2=r();if(q2<.22)at(W,t+1+r()*25,(W,t2)=>{if(okT(t2,p,q))ev(W,'gaveback',t2,{a:p,b:q},{o:ob,x:{what,yrs:Math.floor(t2-t)},w:3,s:1,kn:[p],c:e});if(ob&&okT(t2,q)&&ob.at&&ob.at.p===p.id)give(W,ob,q,'returned at night',t2)});
  else if(q2<.42&&ob)at(W,t+.5+r()*3,(W,t2)=>{const u=homeU(W,p);if(okT(t2,p)&&u&&ob.at&&ob.at.p===p.id){const e3=ev(W,'hidit',t2,{a:p},{o:ob,w:3,s:1,kn:[p],c:e});ob.src=e3.id;hide(W,ob,W.B[u.b].lot,t2,'wall',p,{e:e3})}});
  else if(q2<.6&&ob&&e_!=='v'&&e_!=='k')at(W,t+.2+r(),(W,t2)=>{if(!okT(t2,p)||!ob.at||ob.at.p!==p.id)return;const n=cast(W,x=>grown(x,t2)&&x!==p&&x!==q&&x.cl>=1&&okT(t2,x),30);if(n){const e3=ev(W,'fenced',t2,{a:p,b:n},{o:ob,w:2.5,c:e});give(W,ob,n,'bought, no questions asked',t2,{e:e3})}});
});
const fits=(a,b)=>a.g===b.g?a.or>0&&b.or>0:a.or!==1&&b.or!==1;
story('affair',{v:2.6,t:3.6,s:3.6,c:4,m:3,y:2.6,k:1.5},(W,p,t,r,e_)=>{
  const s=spouse(W,p);if(!s||p.lov||t-p.b>58||s===undefined)return;if(p.tr[HON]>70&&r()<.7)return;
  const q=pickNear(W,p,t,x=>x.hh!==p.hh&&t-x.b>19&&t-x.b<58&&Math.abs(x.b-p.b)<14&&fits(p,x)&&!related(W,p,x)&&!x.lov);if(!q||!okT(t,p,q,s))return;
  const e=ev(W,'affair',t,{a:p,b:q,c:s},{x:{where:r.i(6)},w:5,s:1,kn:[p,q]});learn(p,e);learn(q,e);p.lov={q:q.id,e:e.id};q.lov={q:p.id,e:e.id};bond(W,p,q,'lover',8,t,e);G_(W,t+1,p,q);
  at(W,t+.8+r()*6,(W,t2)=>{const end=()=>{p.lov=null;q.lov=null};if(!okT(t2,p,q,s)){end();return}
    const z=r();if(z<.36){const e2=ev(W,'ended',t2,{a:p,b:q,c:s},{w:3,s:1,kn:[p,q],c:e,x:{yrs:Math.round(t2-t)}});end();return}
    const e2=ev(W,'caught',t2,{a:s,b:p,c:q},{x:{how:r.i(6)},w:5,c:e});e.pub=t2;learn(s,e);end();
    const u=W.N.find(n=>n&&n.end===Infinity&&((n.a===p.id&&n.b===s.id)||(n.b===p.id&&n.a===s.id)));const z2=r();
    if(z2<.34)ev(W,'forgave',t2+.3+r()*2,{a:s,b:p},{w:3,c:e2});
    else if(z2<.62&&u){const e3=ev(W,t2>1912?'divorced':'livedapart',t2+.2+r()*.6,{a:s,b:p},{x:{why:'somebody else',yrs:Math.floor(t2-u.t)},w:4,c:e2});part(W,u,t2+.8,'apart',e3)}
    else if(z2<.8&&!p.keep&&!q.keep&&u){const e3=ev(W,'ranoff',t2+.05,{a:p,b:q,c:s},{w:5,c:e2});depart(W,p,t2+.05,'love',{c:e3});if(here(q))depart(W,q,t2+.05,'love',{c:e3});const L=[];}
    else{const e3=ev(W,'fight',t2+.01,{a:s,b:q},{x:{over:p.id},w:4,c:e2});bond(W,s,q,'enemy',9,t2,e3);W.grudge=W.grudge||[];W.grudge.push({a:s.id,b:q.id,e:e3.id})}});
});
story('pined',{v:2.5,t:4,s:5,c:4,m:3,y:2.5,k:3},(W,p,t,r,e_)=>{
  if(p.pine||p.tr[WARM]<35)return;const q=pickNear(W,p,t,x=>x.hh!==p.hh&&Math.abs(x.b-p.b)<13&&fits(p,x)&&!related(W,p,x)&&!relTo(p,x,'love'));if(!q||!okT(t,p,q))return;
  p.pine=q.id;const e=ev(W,'pined',t,{a:p,b:q},{x:{detail:r.i(9)},w:3.5,s:1,kn:[p]});learn(p,e);
  if(p.lit&&r()<.55){const ob=thing(W,'letters','bundle of letters, never sent',t+2,p,{to:p,x:{to:q.id},saga:''});ob.src=e.id;
    ob.onFind=(W,f,t2,e2)=>{const d=descIn(W,q,x=>grown(x,t2));if(d&&d!==f)at(W,t2+.2+r()*2,(W,t3)=>{if(okT(t3,d,f)){const e3=ev(W,'delivered',t3,{a:f,b:d,c:p,d:q},{o:ob,w:5,x:{yrs:Math.floor(t3-t)},c:e2});give(W,ob,d,'delivered at last',t3,{e:e3});bond(W,f,d,'friend',5,t3,e3)}})}}
  if(r()<.2)at(W,t+12+r()*35,(W,t2)=>{if(okT(t2,p,q)){const yes=!spouse(W,q)&&!spouse(W,p)&&r()<.6;const e2=ev(W,'toldhim',t2,{a:p,b:q},{x:{yrs:Math.floor(t2-t),yes:yes?1:0},w:4,c:e});e.pub=t2;if(yes&&single(W,p)&&single(W,q))wed(W,p,q,t2+.3,{met:'waiting',c:e2,w:4})}});
});
const HAZ={v:['ford','well','ice','fire'],t:['river','ice','cart','fire'],s:['belt','ice','tram','fire'],c:['platform','pool','car','choking','fire'],m:['flood','heat','bike','lift'],y:['shaft','rain','collectors','crowd'],k:['river','floor','dogs','cold']};
story('saved',{v:4,t:4,s:4,c:4,m:3.4,y:3.4,k:6},(W,p,t,r,e_)=>{
  const kid=r()<.55;const q=cast(W,x=>x!==p&&x.hh!==p.hh&&okT(t,x)&&(kid?t-x.b<12&&t-x.b>2:grown(x,t)),40);if(!q||!okT(t,p,q))return;const hz=r.k(HAZ[e_]);
  const dies=r()<.1&&!p.keep;const e=ev(W,'saved',t,{a:p,b:q},{x:{hz,dies:dies?1:0},w:dies?6:4});bond(W,p,q,'saved',9,t,e);guard(W,q,t+18);q.star+=1;p.star+=2;
  (W.debts=W.debts||[]).push({a:p.id,b:q.id,e:e.id,k:'saved'});if(dies)kill(W,p,t+.003,`saving ${full(q)}`,{c:e,w:5});
});
story('hurt',{v:4,t:4,s:6,c:3,m:2,y:3,k:4},(W,p,t,r,e_)=>{
  const k=r.k(['hand','leg','eye','ear','back']);const e=ev(W,'hurt',t,{a:p},{x:{k,how:r.i(5)},w:2.5});p.scar=k;const h=orgCurOr(W,'healer');if(h&&h!==p&&r()<.5)bond(W,h,p,'friend',3,t,e);
  if(r()<.4)setJob(W,p,r.k(['clerk','night watchman','seamstress','tailor','storyteller','cook','bookkeeper'].filter(j=>e_!=='v'||!/clerk|book/.test(j))),t+.4,null);
});
const orgCurOr=(W,k)=>W.org[k]?orgCur(W,W.org[k]):null;
story('ranaway',{v:2,t:2.6,s:3.2,c:3.4,m:2,y:2,k:1},(W,p0,t,r,e_)=>{
  const p=cast(W,x=>t-x.b>14.5&&t-x.b<20&&!x.keep&&single(W,x)&&okT(t,x)&&(x.ma||x.pa)&&(here(W.P[x.ma])||here(W.P[x.pa])),40,x=>x.tr[CUR]/60+x.tr[TEMP]/80);if(!p)return;
  const ma=here(W.P[p.ma])?W.P[p.ma]:null,pa=here(W.P[p.pa])?W.P[p.pa]:null;const e=ev(W,'ranaway',t,{a:p,b:ma||pa,c:ma&&pa?pa:null},{x:{note:r.i(8)},w:5});depart(W,p,t+.001,'running away',{c:e,w:1});p.away={t,e:e.id};
  const z=r();if(z<.33)at(W,t+2+r()*16,(W,t2)=>comeHome(W,p,t2,e));else if(z<.62&&W.y>1700)at(W,t+1+r()*12,(W,t2)=>{const q=[ma,pa].find(x=>x&&okT(t2,x));if(q)ev(W,'postcard',t2,{a:p,b:q},{x:{line:r.i(8),yrs:Math.round(t2-t)},w:3,c:e})});
});
function comeHome(W,p,t,e0){if(p.d<Infinity||here(p))return;const r=W.R;p.back=t;p.left=0;p.d0=Math.max(p.d0,t+4+r()*20);enter(W,p,t);const par=[W.P[p.ma],W.P[p.pa]].find(x=>x&&here(x));if(par&&par.hh)joinHH(W,p,par.hh,t);else household(W,[p],t);
  const sib=folkOf(W,p,t,10)[0];ev(W,'camehome',t,{a:p,b:par||sib||null},{x:{yrs:Math.floor(t-(p.away?p.away.t:t-5)),late:par?0:1},w:5,c:e0});takeJob(W,p,t+.1)}
const SHOPS={t:['a candle shop','a bookshop','a tea room','a hat shop','a toy shop'],s:['a photographic studio','a music shop','a confectioner\'s','a dry goods store','a funeral parlor','a bicycle shop'],c:['a diner','a record store','a laundromat','a hardware store','a dance studio','a video store','a copy shop','a flower shop'],m:['a plant shop','a repair cafe','a dumpling counter','a cat cafe','a climbing gym','a secondhand shop'],y:['a noodle bar','a battery stall','a face shop','a repair cage','a quiet room'],k:['a trading table','a soup pot','a mending bench']};
story('shop',{t:2.6,s:3.4,c:3.6,m:3,y:2.4,k:1.6},(W,p,t,r,e_)=>{
  if(p.keep||(p.runs&&p.runs.length)||p.tr[AMB]<45||t-p.b<21||t-p.b>56)return;const what=r.k(SHOPS[e_]);const nm=shopName(W,p,what,r,e_);
  const q=r()<.45?friendOf(W,p,t):null;const g=org(W,'shop',t,p,{nm,x:{what,p2:q?q.id:0}});const u=homeU(W,p);if(u){g.b=u.b;W.B[u.b].shops.push(g.id)}
  const e=ev(W,'opened',t,{a:p,b:q},{g,x:{what,nm},w:3});
  if(q){setJob(W,q,'shopkeeper',t,g);at(W,t+1+r()*7,(W,t2)=>{if(!okT(t2,p,q)||g.end<Infinity)return;if(r()<.36){const A=q.tr[HON]<p.tr[HON]?[q,p]:[p,q];const e2=ev(W,'cheated',t2,{a:A[0],b:A[1]},{g,x:{what,nm},w:4,c:e});bond(W,p,q,'enemy',8,t2,e2);(W.grudge=W.grudge||[]).push({a:A[1].id,b:A[0].id,e:e2.id});if(r()<.6){g.end=t2;ev(W,'closed',t2+.05,{a:A[1]},{g,w:2,c:e2,x:{nm}})}}})}
  at(W,t+2+r()*30,(W,t2)=>{if(g.end===Infinity){const h=orgCur(W,g);g.end=t2;if(h&&here(h)){ev(W,'closed',t2,{a:h},{g,w:2,x:{nm,yrs:Math.floor(t2-t)},c:e});h.runs=(h.runs||[]).filter(i=>i!==g.id);takeJob(W,h,t2+.1)}}});
});
function shopName(W,p,what,r,e_){const w=what.replace(/^an? /,'');const A={t:[`${p.l}'s`,`the Sign of the ${r.k(['Goose','Compass','Three Candles','Blue Hat','Fox'])}`],s:[`${p.l}'s ${cap(w)}`,`${p.l} & Co.`,`The Elite ${cap(w)}`],c:[`${p.f}'s`,`${r.k(['Lucky','Crossing','Sunny','Majestic','Corner','Ace'])} ${cap(w)}`,`${p.l}'s ${cap(w)}`],
  m:[r.k(['Moss & Co','Good Bones','Second Life','Soft Launch','Big Feelings','Small Hours','Dirt','Okay Bakery Next Door']),`${p.f} & Friends`],y:[`${p.f}'s No. ${r.n(2,40)}`,r.k(['LOW HUM','Last Exit','Warm Light','NO ADS','Slow Copy'])],k:[`${p.f}'s ${w}`]}[e_]||[`${p.l}'s`];return r.k(A)}
const ARTS={v:['a carving','a song'],t:['a fiddle tune','a sampler','a ballad','a portrait'],s:['a novel','a waltz','a painting','a photograph'],c:['a song','a novel','a mural','a play','a zine','a short film'],m:['a mural','a game','a podcast','a song','a comic'],y:['a dream','a banned song','a ghost portrait','a wall piece'],k:['a song','a wall painting','a story']};
story('art',{v:1.8,t:2.6,s:3.2,c:4,m:3,y:3,k:3},(W,p,t,r,e_)=>{
  if(p.tr[WIT]+p.tr[CUR]<95&&r()<.7)return;const what=r.k(ARTS[e_]),q=friendOf(W,p,t)||pickNear(W,p,t);if(!q||!okT(t,p,q))return;
  const nm=workTitle(W,p,q,what,r,e_);const e=ev(W,'madeart',t,{a:p,b:q},{x:{what,nm,flat:r()<.5?1:0},w:3});p.star+=1;(W.works=W.works||[]).push({e:e.id,a:p.id,b:q.id,what,nm,t});
  if(r()<.55)at(W,t+.2+r(),(W,t2)=>{if(okT(t2,q,p))ev(W,'recognized',t2,{a:q,b:p},{x:{what,nm,angry:r()<.5?1:0},w:2.5,c:e})});
  if(r()<.13)at(W,t+25+r()*130,(W,t2)=>{const f=cast(W,x=>grown(x,t2)&&x.tr[CUR]>50&&okT(t2,x),50,x=>W.debtDesc&&0);if(f){const e2=ev(W,'fame',t2,{a:f,b:p,c:q},{x:{what,nm,yrs:Math.floor(t2-t)},w:5,c:e});p.star+=4;if(!W.famous.includes(p))W.famous.push(p)}});
});
function workTitle(W,p,q,what,r,e_){const n=r.k(['River','Lamp','Winter','Orchard','Bridge','Window','Salt','Sparrow','Ladder','Quiet','Tuesday','Honey']);
  if(/tune|waltz/.test(what))return r.k([`${q.f}'s Reel`,`The ${n} Waltz`,`${q.f} on the Stairs`,`The Crooked ${n}`]);
  if(/novel|play|film|comic|story|game/.test(what))return r.k([`The ${n} House`,`What ${q.f} Knew`,`A ${n} in the Wall`,`The Last ${n}`,`${n} and ${r.k(['Ash','Smoke','Bread','Sons','Debt'])}`,`Nobody on the ${n}`]);
  if(/portrait|painting|photograph|carving|sampler/.test(what))return r.k([`${q.f} at the Window`,`Woman with ${n}`,`${q.f}, Not Looking`,`The ${n}`]).replace('Woman',q.g==='f'?'Woman':'Man');
  return r.k([`${n} Street`,`${q.f}, ${q.f}`,`All My ${n}s`,`Song for ${q.f}`,`${n}, Again`,`Hold the ${n}`])}
story('taught',{v:3,t:3.4,s:2.6,c:2,m:1.4,y:1.6,k:3.4},(W,p,t,r,e_)=>{if(!p.job||t-p.b<32)return;const q=cast(W,x=>t-x.b>11&&t-x.b<25&&x.hh!==p.hh&&okT(t,x)&&!x.keep,40);if(!q||!okT(t,p,q))return;
  const e=ev(W,'taught',t,{a:p,b:q},{x:{job:p.job},w:2});bond(W,p,q,'mentor',7,t,e);if(t-q.b>13){const g=p.org?W.G[p.org]:null;setJob(W,q,(p.runs&&p.runs.length)?`${p.job}'s apprentice`:p.job,t+.02,g&&g.end===Infinity?g:null)}});
story('rumor',{v:5,t:5,s:5,c:3.6,m:4,y:3,k:3},(W,p,t,r,e_)=>{const q=pickNear(W,p,t);if(!q||!okT(t,p,q))return;const e=ev(W,'rumor',t,{a:p,b:q},{x:{what:r.i(10)},w:2.5});bond(W,p,q,'enemy',4,t,e);
  const z=r();if(z<.25&&q.org&&!(q.runs&&q.runs.length))at(W,t+.1+r()*.4,(W,t2)=>{if(okT(t2,q)){ev(W,'dismissed',t2,{a:q,b:orgCurOr2(W,q)},{x:{why:'talk'},w:2.5,c:e});takeJob(W,q,t2+.1)}});
  else if(z<.45)at(W,t+1+r()*20,(W,t2)=>{if(okT(t2,p)){ev(W,'sorry',t2,{a:p,b:q},{w:2.5,s:1,kn:[p],c:e,x:{late:here(q)?0:1}})}})});
const orgCurOr2=(W,q)=>q.org&&W.G[q.org]?orgCur(W,W.G[q.org]):null;
story('bet',{v:2.6,t:3,s:3,c:2.6,m:2,y:1.6,k:1.4},(W,p,t,r)=>{const q=friendOf(W,p,t)||pickNear(W,p,t);if(!q||!okT(t,p,q))return;ev(W,'bet',t,{a:p,b:q},{x:{what:r.i(8),won:r()<.5?1:0},w:2})});
story('haunted',{v:2,t:3,s:4,c:3.4,m:2.6,y:2.4,k:3},(W,p,t,r)=>{const b=homeB(W,p);if(!b)return;const L=W.lots[b.lot],D=[];for(let i=0;i<b.cw;i++){const l=W.lots[b.lot+i];if(l&&l.dead)for(const d of l.dead)if(t-d[1]>4)D.push(d)}if(!D.length)return;const d=r.k(D);ev(W,'haunted',t,{a:p,g:W.P[d[0]]},{x:{sign:r.i(10),yrs:Math.floor(t-d[1])},w:3,c:W.P[d[0]].de})});
story('dig',{v:2,t:3,s:3,c:4,m:3,y:3,k:4},(W,p,t,r)=>{const b=homeB(W,p);if(!b)return;const c=[];for(let i=0;i<b.cw;i++){const l=W.lots[b.lot+i];if(l)for(const h of l.hid)if(t-h.t>12&&h.by!==p.id&&!W.O[h.o].hold)c.push([h,l])}if(!c.length)return;const[h,l]=r.k(c);if(h.how==='ground'||h.how==='buried')if(r()<.6)return;unearth(W,h,l,t,r.k(['looking for the leak','behind a loose board','under the floor','mending the wall','chasing a mouse']),b,p)});
story('sawdeer',{v:.7,t:.3,s:.16,c:.08,m:.07,y:.06,k:.8},(W,p,t)=>{if(t-(W.deerT||0)<(t>W.EB[7]?3:13))return;W.deerT=t;ev(W,'deer',t,{a:p},{w:2.5});p.star+=.5});
story('owed',{v:3,t:3.6,s:3.6,c:3,m:3,y:5,k:2},(W,p,t,r,e_)=>{if(p.cl>2)return;const q=pickNear(W,p,t,x=>x.cl>p.cl);if(!q||!okT(t,p,q))return;const e=ev(W,'owed',t,{a:p,b:q},{x:{why:r.i(7)},w:2});bond(W,p,q,'owes',4,t,e);
  at(W,t+.6+r()*9,(W,t2)=>{if(!okT(t2,p,q))return;const z=r();if(z<.42)ev(W,'paidup',t2,{a:p,b:q},{w:2,c:e,x:{how:r.i(6),yrs:Math.ceil(t2-t)}});else if(z<.66)ev(W,'letoff',t2,{a:q,b:p},{w:3,c:e});else if(!p.keep){const e2=ev(W,'flit',t2,{a:p,b:q},{w:3,c:e});depart(W,p,t2+.001,'the debt',{c:e2,w:1})}})});
story('vow',{v:2,t:2,s:2,c:1.6,m:1.2,y:1.2,k:2},(W,p,t,r)=>{const what=r.i(8);const e=ev(W,'vow',t,{a:p},{x:{what},w:2});at(W,t+2+r()*28,(W,t2)=>{if(okT(t2,p))ev(W,r()<.5?'vowkept':'vowbroke',t2,{a:p},{x:{what,yrs:Math.floor(t2-t)},w:2.5,c:e})})});
story('ill',{v:4,t:4,s:4,c:3,m:3,y:3,k:4},(W,p,t,r)=>{const h=orgCurOr(W,'healer');const c=folkOf(W,p,t,14)[0]||friendOf(W,p,t);guard(W,p,t+1);ev(W,'ill',t,{a:p,b:h&&h!==p&&okT(t,h)?h:null,c:c&&c!==h?c:null},{x:{k:r.i(6)},w:2})});
story('evicted',{s:3,c:3.4,m:4.4,y:5},(W,p,t,r,e_)=>{if(p.keep||p.cl>2||!p.hh)return;const b=homeB(W,p);if(!b||b.keep)return;const l=W.org.mill?orgCur(W,W.org.mill):null;const e=ev(W,'evicted',t,{a:p,b:l&&l!==p?l:null},{x:{why:r.i(6)},w:3});const h=p.hh,u=W.U[h.u];if(u){for(const q of h.ms)vacate(W,q,t);u.hh=null;h.u=0;h.t=t;W.vac.push(u.id);W.homeless.push(h)}});
story('contest',{v:3,t:3,s:3.4,c:3.4,m:3,y:2,k:2},(W,p,t,r)=>{const q=pickNear(W,p,t);if(!q||!okT(t,p,q))return;const e=ev(W,'contest',t,{a:p,b:q},{x:{what:r.i(6),how:r.i(5)},w:2});if(r()<.5)bond(W,p,q,'rival',4,t,e)});
story('obsess',{v:1.6,t:2.2,s:2.8,c:2.8,m:2.2,y:2,k:2.4},(W,p,t,r)=>{if(p.obs||p.tr[CUR]<52)return;p.obs=1;const what=r.i(6);const e=ev(W,'obsess',t,{a:p},{x:{what},w:2});at(W,t+4+r()*26,(W,t2)=>{if(okT(t2,p))ev(W,'obsessed',t2,{a:p},{x:{what,yrs:Math.floor(t2-t),done:r()<.55?1:0},w:3,c:e})})});
story('foundling',{v:.7,t:.9,s:1,c:.5,m:.2,y:.4,k:.5},(W,p0,t,r,e_)=>{
  const m=cast(W,x=>x.g==='f'&&t-x.b>18.5&&t-x.b<27&&single(W,x)&&!x.keep&&okT(t+30,x)&&!x.ch.length,50);if(!m)return;const f=pickNear(W,m,t,x=>x.g==='m'&&t-x.b<50&&!related(W,m,x));
  const b=cast(W,x=>grown(x,t,23)&&t-x.b<52&&x.hh!==m.hh&&okT(t+14,x)&&x.g==='f'&&x!==m,60,x=>x.tr[WARM]/50+(x.ch.length?0:.6));if(!b)return;const sp_=spouse(W,b);
  const c=person(W,{f:firstName(r,r()<.5?'f':'m',Math.floor(t),null),l:b.l,g:'f',b:t-.02,tr:newTraits(r,m,f||m),look:newLook(r,m,f||m),cl:b.cl,folk:m.folk});c.g=sexOf(c.f,null,t);c.d0=t+40+r()*40;c.lit=litAt(W,c,r);c.ma=b.id;b.ch.push(c.id);if(sp_){c.pa=sp_.id;sp_.ch.push(c.id)}c.rm=m.id;c.ra=f?f.id:0;c.fd=1;enter(W,c,t);if(b.hh)joinHH(W,c,b.hh,t);
  const e=ev(W,'leftbaby',t,{a:m,b,c,d:f},{w:6,s:1,kn:[m]});learn(m,e);const e2=ev(W,'foundling',t+.001,{a:c,b,c:sp_},{x:{tok:r.i(7)},w:5,c:e});c.be=e2.id;c.osec=e.id;m.star+=3;c.star+=3;m.watch=c.id;
  if(r()<.3)at(W,t+17+r()*30,(W,t2)=>{if(okT(t2,m,c)){const e3=ev(W,'toldchild',t2,{a:m,b:c},{w:6,c:e});e.pub=t2;bond(W,m,c,'raised',9,t2,e3)}});
});
story('impostor',{v:.8,t:1.4,s:1.4,c:1,m:.6,y:1.6,k:1},(W,p0,t,r,e_)=>{const p=cast(W,x=>x.arr&&t-x.arr<3&&grown(x,t,20)&&okT(t+6,x)&&!x.alias,60);if(!p)return;const fk=p.folk;p.alias=firstName(r,p.g,Math.floor(p.b),fk)+' '+r.k((fk||FOLK[0])[6]);const e=ev(W,'alias',t,{a:p},{x:{real:p.alias,why:r.i(6)},w:5,s:1,kn:[p]});learn(p,e);p.star+=2;
  if(r()<.42)at(W,t+3+r()*24,(W,t2)=>{if(!okT(t2,p))return;const q=pickNear(W,p,t2);if(q){const e2=ev(W,'unmasked',t2,{a:p,b:q},{x:{real:p.alias,yrs:Math.floor(t2-t),mercy:q.tr[WARM]>48?1:0},w:5,c:e});if(q.tr[WARM]<=48){e.pub=t2;if(!p.keep&&r()<.5)depart(W,p,t2+.1,'being found out',{c:e2})}else learn(q,e)}})});
story('refused',{v:3,t:3.6,s:4,c:2.6,m:1.4,y:1},(W,p,t,r)=>{if(!single(W,p)||t-p.b>45)return;const q=pickNear(W,p,t,x=>single(W,x)&&fits(p,x)&&Math.abs(x.b-p.b)<12&&!related(W,p,x)&&t-x.b>18);if(!q||t-p.b<18.5||!okT(t,p,q))return;const e=ev(W,'refused',t,{a:p,b:q},{x:{how:r.i(7)},w:2.5});bond(W,p,q,'ex',2,t,e);if(r()<.2)at(W,t+3+r()*20,(W,t2)=>{if(okT(t2,p,q)&&single(W,p)&&single(W,q)){wed(W,p,q,t2,{met:'the second time of asking',c:e,w:3})}})});
story('jilted',{v:.8,t:1.2,s:1.4,c:1.2,m:.8,y:.5},(W,p,t,r)=>{if(!single(W,p)||t-p.b>40||t-p.b<19)return;const q=pickNear(W,p,t,x=>single(W,x)&&fits(p,x)&&Math.abs(x.b-p.b)<11&&!related(W,p,x)&&t-x.b>18.5);if(!q||!okT(t,p,q)||q.keep)return;const e=ev(W,'jilted',t,{a:p,b:q},{x:{why:r.i(5)},w:4});bond(W,p,q,'enemy',7,t,e);p.star+=1;if(r()<.55)depart(W,q,t+.001,'the wedding',{c:e,w:2});if(r()<.3)p.nowed=1});
story('nod',{t:1.6,s:3,c:4,m:3.6,y:3,k:.6},(W,p,t,r)=>{const q=pickNear(W,p,t,x=>x.hh!==p.hh&&!relTo(p,x));if(!q||!okT(t,p,q)||p.nod||q.nod)return;p.nod=q.id;q.nod=p.id;const e=ev(W,'nod',t,{a:p,b:q},{x:{na:r.i(12),nb:r.i(12)},w:2.5});bond(W,p,q,'nod',4,t,e);at(W,Math.min(p.d0,q.d0)+.1,(W,t2)=>{const s=here(p)&&p.d===Infinity?p:here(q)&&q.d===Infinity?q:null,g=s===p?q:p;if(s&&!here(g)&&t2-t>2)ev(W,'nodgone',t2,{a:s,b:g},{x:{yrs:Math.floor(t2-t),na:s===p?e.x.na:e.x.nb,nb:s===p?e.x.nb:e.x.na},w:3.5,c:e})})});
story('mail',{t:1.2,s:2.4,c:3,m:3,y:2},(W,p,t,r)=>{const q=pickNear(W,p,t,x=>x.hh!==p.hh);if(!q||!okT(t,p,q))return;const sec=(q.sec||[]).map(i=>W.E[i]).filter(e=>e.s&&!e.pub&&!e.kn.includes(p.id));const x=sec.length&&r()<.6?r.k(sec):null;const e=ev(W,'mail',t,{a:p,b:q},{x:{got:x?x.id:0,what:r.i(7)},w:x?4:2,s:1,kn:[p]});if(x)learn(p,x)});
story('buriedbox',{v:.8,t:1.4,s:2,c:2.4,m:1,k:1.2},(W,p0,t,r)=>{const p=cast(W,x=>t-x.b>6.5&&t-x.b<12&&okT(t,x),40);if(!p)return;const q=cast(W,x=>t-x.b>6&&t-x.b<13&&x!==p&&okT(t,x)&&x.hh!==p.hh,60,x=>homeB(W,x)===homeB(W,p)?1:0);if(!q)return;const b=homeB(W,p);if(!b)return;
  const e=ev(W,'buriedbox',t,{a:p,b:q},{x:{oath:r.i(6)},w:2.5});bond(W,p,q,'best',6,t,e);const ob=thing(W,'box',r.k(['tin box','jam jar','cigar box','lunch pail'].slice(t<1860?1:0)),t,p,{});ob.src=e.id;ob.x.oath=e.x.oath;ob.hold=0;hide(W,ob,b.lot,t,'buried',p,{e});
  ob.onFind=(W,f,t2,e2)=>{const m=W.N.some(n=>n&&((n.a===p.id&&n.b===q.id)||(n.b===p.id&&n.a===q.id)));e2.x.wed=m?1:0;e2.x.box=1}});
story('dream',{v:2,t:1.6,s:2,c:2,m:1.6,y:3,k:3},(W,p,t,r)=>{const b=homeB(W,p);if(!b)return;const L=W.lots[b.lot].ev||[];const c=L.filter(i=>{const e=W.E[i];return t-e.t>30&&e.w>=4&&(e.r.a||e.r.b)});if(!c.length)return;const e0=W.E[r.k(c)];ev(W,'dream',t,{a:p,g:W.P[e0.r.a||e0.r.b]},{x:{of:e0.id,yrs:Math.floor(t-e0.t)},w:3,c:e0})});
story('informed',{v:.9,t:.8,s:.7,c:1,m:.9,y:2.4,k:.6},(W,p,t,r)=>{const q=pickNear(W,p,t);if(!q||!okT(t,p,q)||q.keep)return;const e=ev(W,'informed',t,{a:p,b:q},{x:{of:r.i(6)},w:4,s:1,kn:[p]});learn(p,e);const z=r();if(z<.4)depart(W,q,t+.1,'the authorities',{c:e,w:3});else{ev(W,'questioned',t+.05,{a:q},{x:{of:e.x.of},w:2.5,c:e});if(q.org&&!(q.runs&&q.runs.length))takeJob(W,q,t+.3)}});
story('signal',{t:1.4,s:2,c:2,m:1,y:1.6,k:1},(W,p,t,r)=>{const q=friendOf(W,p,t);if(!q||q.hh===p.hh)return;ev(W,'signal',t,{a:p,b:q},{x:{code:r.i(6)},w:2.5})});
story('wish',{v:1.4,t:1.6,s:2,c:2.4,m:2.4,y:2.4,k:2},(W,p,t,r)=>{const q=cast(W,x=>t-x.b>70&&okT(t,x)&&x.hh!==p.hh,40);if(!q||!okT(t,p)||p.tr[WARM]<40)return;const e=ev(W,'wish',t,{a:p,b:q},{x:{what:r.i(6)},w:3});bond(W,p,q,'friend',6,t,e)});
story('orphanedtool',{v:2,t:2,s:2,c:2,m:1.4,k:1},(W,p,t,r)=>{const q=friendOf(W,p,t)||pickNear(W,p,t);if(!q||!okT(t,p,q))return;ev(W,'lent',t,{a:p,b:q},{x:{what:r.i(6),back:r()<.4?1:0},w:2})});
story('killing',{v:.3,t:.5,s:.6,c:.6,m:.4,y:.8,k:.6},(W,p,t,r)=>{const A=ties(W,p,['enemy','rival']).filter(q=>okT(t,q)&&!q.keep&&grown(q,t));if(!A.length||p.tr[TEMP]<62||p.tr[WARM]>62)return;const q=r.k(A);const pr=relTo(p,q,'enemy');const known=r()<.45;
  const e=ev(W,'killed',t,{a:p,b:q},{x:{how:r.i(5)},w:8,s:!known,kn:known?null:[p],c:pr&&pr.e});if(!known)learn(p,e);p.star+=5;q.star+=5;kill(W,q,t+.0005,known?`killed by ${full(p)}`:r.k(['a fall, they said','drowned, they said','found by the river']),{c:e,w:6});deadAt(W,q,t);
  if(known&&!p.keep){const y=eraC(W,t);const e2=ev(W,'sentenced',t+.15,{a:p,b:q},{x:{y},w:5,c:e});if(y==='v'||y==='t'||y==='s')kill(W,p,t+.2,'the rope',{c:e2,w:5});else depart(W,p,t+.2,'prison',{c:e2})}});
function deadAt(W,p,t){const h=p.homes[p.homes.length-1];const b=h?W.B[W.U[h[0]].b]:null;if(b){const L=W.lots[b.lot];(L.dead=L.dead||[]).push([p.id,t])}}

/* ---------- who tells what they know, at the end ---------- */
function deathbed(W,p,t,e){const S=(p.sec||[]).map(i=>W.E[i]).filter(x=>x.s&&!x.pub&&x.w>=4);if(!S.length||t-p.b<30)return;const r=W.R;if(r()>.4)return;const x=S.sort((a,b)=>b.w-a.w)[0];
  const l=(folkOf(W,p,t,16)[0])||friendOf(W,p,t)||(W.org.church?orgCur(W,W.org.church):null);if(!l||l===p||!here(l))return;const involved=Object.values(x.r).flat().includes(l.id);const e2=ev(W,'deathbed',t-.002,{a:p,b:l},{x:{of:x.id,inv:involved?1:0},w:4.5,s:1,kn:[l],c:x});learn(l,x);l.star+=1}
const kill0=kill;kill=function(W,p,t,cause,o){if(here(p)&&p.sec&&p.sec.length)deathbed(W,p,t);const vio=/killed|saving|fire|drown|rope|fall|childbed/.test(cause);const e=kill0(W,p,t,cause,o);if(e&&(vio||W.R()<.1))deadAt(W,p,t);
  /* a grudge or a debt can outlive both people */
  if(e&&W.R()<.25){const s=p.ch.map(i=>W.P[i]).filter(q=>here(q)&&t-q.b>13);if(s.length>1&&p.obj&&e.w<9&&W.R()<.4){const c=W.R.ks(s,2);const e2=ev(W,'willquarrel',t+.1,{a:c[0],b:c[1],c:p},{x:{over:W.R.i(6)},w:2.5,c:e});bond(W,c[0],c[1],'enemy',5,t,e2);if(W.R()<.4)at(W,t+5+W.R()*20,(W,t2)=>{if(okT(t2,c[0],c[1])){const e3=ev(W,'madeup',t2,{a:c[0],b:c[1]},{x:{topic:'will',why:W.R.k(['illness','funeral','tired']),yrs:Math.floor(t2-t)},w:3,c:e2});bond(W,c[0],c[1],'friend',5,t2,e3)}})}}
  return e};
/* ---------- echoes: something two families did once, happening again without anyone knowing ---------- */
function echoes(W){const r=W.R,D=W.debts||[],y=W.y;if(!D.length)return;const n=y<1912?.16:.3;if(r()>n)return;
  for(let k=0;k<26;k++){const d=D[r.i(D.length)],e0=W.E[d.e];if(y-e0.t<32||d.used)continue;const A=descIn(W,W.P[d.a],q=>y-q.b>3&&q.d0>y+1),B=descIn(W,W.P[d.b],q=>y-q.b>16&&y-q.b<66&&q.d0>y+1);if(!A||!B||A===B||A.hh===B.hh||related(W,A,B))continue;d.used=1;const t=y+.1+r()*.8;
    if(d.k==='saved'){const e=ev(W,'saved',t,{a:B,b:A},{x:{hz:r.k(HAZ[eraC(W,t)]||HAZ.v),echo:e0.id,yrs:Math.floor(t-e0.t)},w:6,c:e0});guard(W,A,t+15);bond(W,B,A,'saved',9,t,e);A.star+=2;B.star+=2;(W.echo=W.echo||[]).push(e.id)}
    else{const e=ev(W,'kind',t,{a:B,b:A},{x:{act:e0.x.act==='read'&&A.lit?'food':e0.x.act,echo:e0.id,yrs:Math.floor(t-e0.t)},w:4,c:e0});bond(W,B,A,'friend',5,t,e);(W.echo=W.echo||[]).push(e.id)}return}}
/* old grudges find new hands */
function grudges(W){const r=W.R,g=W.grudge;if(!g||!g.length||r()>.12)return;const x=g[r.i(g.length)],y=W.y,e0=W.E[x.e];if(y-e0.t<12||x.used)return;const A=descIn(W,W.P[x.a],q=>y-q.b>18&&y-q.b<65&&q.d0>y+1),B=descIn(W,W.P[x.b],q=>y-q.b>18&&y-q.b<65&&q.d0>y+1);if(!A||!B||A===B)return;x.used=1;const t=y+.1+r()*.8;const e=ev(W,'oldgrudge',t,{a:A,b:B},{x:{of:e0.id,yrs:Math.floor(t-e0.t),act:r.i(6)},w:4,c:e0});bond(W,A,B,'enemy',5,t,e)}

const SRATE={v:.17,t:.125,s:.088,c:.075,m:.062,y:.058,k:.17,f:0};
function lives(W){const r=W.R,y=W.y,c=eraC(W,y);if(c==='f')return;let n=W.live.length*(SRATE[c]||0);n=Math.floor(n)+(r()<n%1?1:0);const A=[];for(const k in STW)if(STW[k][c])A.push([k,STW[k][c]]);
  for(let i=0;i<n;i++){const p=W.live[r.i(W.live.length)];if(!p||y-p.b<16)continue;const t=y+.06+r()*.88;if(!okT(t,p))continue;const k=r.w(A);if(p.cam&&!CAMOK.has(k))continue;W.dark=!CAMOK.has(k);ST[k](W,p,t,r,c);W.dark=false}
  echoes(W);grudges(W)}
