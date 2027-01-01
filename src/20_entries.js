/* ============================================================
   Who would have written what down, and who would have heard.

   A person's papers are made of four things: what happened to them
   (in their own words, which may not be the other person's words),
   what happened to the people they belong to, what they saw or were
   told, and ordinary days. What somebody was never told does not get
   into their papers; it goes in the margin, for us.
   ============================================================ */
const KINR={sp:6,ch:6,ma:6,pa:6,sib:5,gp:4,gc:4.5,fr:3.4};
/* what q is to p */
function relKey(W,p,q,t){if(p.ma===q.id)return'ma';if(p.pa===q.id)return'pa';if(q.ma===p.id||q.pa===p.id)return'ch';
  for(const i of p.sp){const u=W.N[i];if((u.a===p.id?u.b:u.a)===q.id&&u.t<=t+.05&&(u.end>=t-.3||u.how==='death'))return'sp'}
  if((p.ma&&p.ma===q.ma)||(p.pa&&p.pa===q.pa))return'sib';
  for(const i of[p.ma,p.pa]){const z=i&&W.P[i];if(z&&(z.ma===q.id||z.pa===q.id))return'gp'}
  for(const i of[q.ma,q.pa]){const z=i&&W.P[i];if(z&&(z.ma===p.id||z.pa===p.id))return'gc'}
  const k=relAt(p,q,t);return k&&/best|friend|love|raised|mentor|pupil/.test(k.k)?'fr':''}
function roleKeys(e,id){const o=[];for(const k in e.r){const v=e.r[k];if(Array.isArray(v)?v.includes(id):v===id)o.push(k)}return o}
const inTown=(p,t)=>p&&!p.out&&p.b<=t&&p.d>t&&(!p.arr||p.arr<=t)&&!awayAt(p,t);
/* is it out in the open by then */
/* who worked somewhere on a given day, out of everybody who ever did */
function staffAt(W,g,t){if(!W._staff){const M=W._staff=new Map();for(const p of W.P)if(p)for(const j of p.jobs)if(j[3]){let a=M.get(j[3]);if(!a)M.set(j[3],a=[]);a.push([p.id,j[1],j[2]])}for(const a of M.values())a.sort((x,y)=>x[1]-y[1]||x[0]-y[0])}return(W._staff.get(g)||[]).filter(j=>j[1]<=t&&j[2]>t).map(j=>W.P[j[0]]).filter(q=>inTown(q,t))}
const isOut=(e,t)=>!e.s||!!(e.pub&&e.pub<=t);
const PUBLIC=new Set('pub leap whiplash founded headstolen heropublic monument capsule capsuleopen bellrung bellfound parade matched oath lastday lastbox wrongwed cleared sentence crime vanished feudduel feudmerge feudvote cam metsam petition'.split(' '));
const lotOf=(W,p,t)=>{const u=homeAt(W,p,t);return u?W.B[u.b]:null};
/* how near something came to a person: 9 it was them, 6 their own people, 1 the street, 0 never heard */
function nearness(W,p,e){const t=e.t;if(e.ty==='pub'||e.ty==='leap')return 5;let w=0;const mine=lotOf(W,p,t),o=orgAt(p,t);
  for(const k in e.r){const v=e.r[k];const A=Array.isArray(v)?v.slice(0,5):[v];for(const id of A){if(!id)continue;if(id===p.id)return 9;const q=W.P[id];if(!q)continue;const rk=relKey(W,p,q,t);if(rk){w=Math.max(w,KINR[rk]);continue}
    const b=lotOf(W,q,t);if(mine&&b){if(b===mine)w=Math.max(w,2);else if(b.row===mine.row&&Math.abs(b.lot-mine.lot)<=3)w=Math.max(w,1.3);else w=Math.max(w,.25)}if(o&&orgAt(q,t)===o)w=Math.max(w,1.8);if(relAt(p,q,t))w=Math.max(w,2.4)}}
  if(PUBLIC.has(e.ty))w=Math.max(w,3);return w}
function knew(W,p,e,t){if(knows(e,p.id,t))return true;if(!isOut(e,t))return false;return nearness(W,p,e)>0}
/* which line would this person use for it */
function myRole(W,p,e,used){const mine=roleKeys(e,p.id).filter(k=>linesFor(e,k).length);if(mine.length)return mine.length>1&&used?mine.find(k=>!used.has(k))||mine[0]:mine[0];if(roleKeys(e,p.id).length)return'';
  const t=e.t;if(e.ty==='died'&&e.r.a){const k=relKey(W,p,W.P[e.r.a],t);if(k)return k}
  if(e.ty==='born'&&e.r.a){const k=relKey(W,p,W.P[e.r.a],t);if(k==='gc')return'gp';if(k==='sib')return'sib';if(k==='ma'||k==='pa')return''}
  if((e.ty==='wed'||e.ty==='left')&&e.r.a){const k=relKey(W,p,W.P[e.r.a],t)||(e.r.b?relKey(W,p,W.P[e.r.b],t):'');if(k&&linesFor(e,k).length)return k}
  if(linesFor(e,'all').length&&nearness(W,p,e)>2.5&&h1(e.id,p.id,7)<.4)return'all';
  return linesFor(e,'w').length?'w':''}
const xOf=(W,p,e,o={})=>({W,e,me:p,t:o.t||e.t+.004,m:o.m||med(W,e.t),r:o.r||mk(hx(p?p.id:1,e.id,5)),said:o.said||new Set(),used:o.used,named:o.named});
/* in their words, or nothing */
function inWords(W,p,e,o={}){const k=o.k||myRole(W,p,e);if(!k)return'';const s=speak(xOf(W,p,e,o),k,o.used);return s&&s.trim()?s:''}

/* ---------- the same weather for everybody ---------- */
const SKYBY=[['snow',5,'frost',5,'clear',3,'grey',4,'storm',0],['snow',5,'frost',4,'thaw',2,'grey',4,'clear',2],['thaw',5,'rain',3,'wind',4,'grey',3],['rain',5,'bloom',4,'wind',3,'grey',2],['bloom',5,'rain',3,'clear',3,'storm',1],['heat',3,'clear',4,'rain',3,'storm',3],['heat',6,'dry',4,'storm',3,'clear',2],['heat',5,'dry',5,'storm',3,'clear',3],['leaf',4,'clear',3,'rain',3,'fog',2],['leaf',6,'fog',4,'rain',3,'wind',3],['fog',5,'rain',5,'frost',3,'grey',4,'wind',3],['snow',4,'frost',4,'grey',4,'clear',3,'fog',2]];
function weatherAt(W,t){const[y,m,d]=ymd(t),s=Math.floor(d/8),r=h1(W.seed*13+y,m*4+s,21),A=SKYBY[m];let tot=0;for(let i=1;i<A.length;i+=2)tot+=A[i];let q=r*tot;for(let i=0;i<A.length;i+=2)if((q-=A[i+1])<0)return A[i];return'grey'}
/* ---------- what sort of work it is ---------- */
const JG=[['god',/parson|pastor|sexton|monk|preach|priest|chapl/],['care',/midwife|nurse|physician|doctor|medic|health|therap|social|undertaker|gravedig|apothec|surgeon|leech|pharma|healer/],['teach',/teach|professor|school|librar|translat|archiv|scholar|reader|historian|keeper of paper|grad student|neuropsych|ornith|botan/],['law',/constable|police|fire|watch|lookout|guard|repo|bounty|soldier/],['serve',/servant|domestic|laundr|cook|wait|barista|dishwash|bartend|barkeep|inn|brew|maid\b/],['art',/music|fiddl|artist|actor|story|influenc|podcast|photog|tattoo|holo|dream|ghost|paint|illustr|game|whistle|engraver|impresario|organ builder|author|writer$|memory broker/],['land',/farm|shepherd|bee|dairy|goat|garden|seed|trap|fish|wood|forag|charcoal|rain coll|fowler|bird|kelp/],['move',/carter|barge|ferry|teamster|rail|station|driver|conductor|courier|rider|pilot|drone|elevator op|stevedore|mail|peddler|water carrier|messenger/],['mill',/mill|works|machinist|warehouse|rack|vat|coolant|sleep worker/],['shop',/shop|merchant|sales|baker|butcher|barber|hairdress|florist|chandler|broker|real estate/],['desk',/clerk|secretar|typist|bookkeep|teller|program|engineer|label|moderat|manager|complian|adjuster|mayor|banker|lawyer|paralegal|reporter|editor|prompt|telegraph|switchboard|brand|ad writer|impres|shell/],['craft',/./]];
const jobKind=j=>{if(!j||/^(child|none|at home|retired)/.test(j))return'none';for(const[k,r]of JG)if(r.test(j))return k;return'craft'};

/* ---------- an ordinary day ---------- */
const DAYS=new Map();
function dayLine(W,p,t,o={}){const r=o.r||mk(hx(p.id,Math.floor(t*365),9)),m=o.m||med(W,t),age=t-p.b,used=o.used,said=o.said||new Set();
  const u=homeAt(W,p,t),nb=u?neighborsAt(W,p,t).filter(q=>t-q.b>15&&q!==p):[],hh=u?houseAt(W,p,t).filter(q=>q!==p):[];
  const sp=spouseAt(W,p,t),kids=p.cam&&!/sam|emma|matt|jenn/.test(p.cam)?[]:kidsAt(W,p,t).filter(q=>q.d>t),cam=p.cam&&/emmy|maya|everett/.test(p.cam);
  const upst=()=>{if(!u)return null;const b=W.B[u.b];for(const id of b.us){const v=W.U[id];if(v.f===u.f+u.h&&v.c<u.c+u.w&&v.c+v.w>u.c)for(const q of v.occ)if(q[1]<=t&&q[2]>t&&t-W.P[q[0]].b>15)return W.P[q[0]]}return null};
  const C=[];const add=(w,ty,k,R={},x={})=>{if(w>0)C.push([{ty,k,R,x},w])};
  if(age<15){add(5,'d.body','child',{b:(hh.find(q=>Math.abs(q.b-p.b)<8)||r.k(nb)||hh[0]||{}).id});add(1,'d.sky',weatherAt(W,t),{b:(hh[0]||{}).id,c:(nb[0]||{}).id},{sp:'everybody',kid:'the baby'});if(hh.length)add(1,'d.home','x',{b:(r.k(nb)||hh[0]).id},{sp:'my mother',kid:'the baby'})}
  else{const nk=kids.filter(q=>t-q.b<15),kn=nk.length?r.k(nk).f:'The boy next door',sn=sp?sp.f:hh[0]?hh[0].f:'the cat',xx={sp:sn,kid:kn,khis:nk.length&&nk.find(q=>q.f===kn).g==='f'?'her':'his'},b=r.k(nb),c=r.k(nb);
    add(3.2,'d.sky',weatherAt(W,t),{b:b&&b.id,c:c&&c!==b?c.id:0},xx);const j=jobAt(p,t),jk=age>62&&jobKind(j)==='none'?'ret':jobKind(j);const mates=orgAt(p,t)?staffAt(W,orgAt(p,t),t).filter(q=>q!==p&&t-q.b>15):[];const mt=mates.length?r.k(mates):b;
    add(3.4,'d.work',jk,{b:mt&&mt.id},xx);add(3,'d.home','x',{b:b&&b.id},xx);
    const up=upst();if(up)add(1.5,'d.next','up',{b:up.id});if(b)add(1.8,'d.next','by',{b:b.id});
    const dg=W.dogs&&nb.length?nb.map(q=>[q,dogAt(W,q,t)]).find(a=>a[1]):null;if(dg)add(.9,'d.next',{dogs:'dog',cats:'cat',tort:'tort',hens:'hen',pigeons:'pigeon'}[W.petk]||'dog',{b:dg[0].id},{dog:dg[1].nm});
    const bf=relsAt(p,t).filter(z=>z.k==='best').map(z=>W.P[z.q]).find(q=>inTown(q,t));if(bf)add(1.6,'d.next','best',{b:bf.id});
    const nw=nb.find(q=>{const h=q.homes.find(h=>h[1]<=t&&h[2]>t);return h&&t-h[1]<.5});if(nw)add(1.2,'d.next','new',{b:nw.id});
    add(1.5,'d.body','x',{b:(sp||b||{}).id});
    if(kids.length&&!o.pub){const k=r.k(kids),a=t-k.b;add(3,'d.child',a<2?'baby':a<10?'small':a<18?'big':'grown',{b:k.id},xx)}else if(kids.length){const k=r.k(kids),a=t-k.b;add(1.8,'d.child',a<2?'baby':a<10?'small':a<18?'big':'grown',{b:k.id},xx)}
    if(sp&&sp.d>t){const un=p.sp.map(i=>W.N[i]).find(n=>n.t<=t&&n.end>t);add(2.2,'d.mate',un&&t-un.t<2?'new':un&&t-un.t>24?'old':'x',{b:sp.id})}
    const dead=[];for(const i of[p.ma,p.pa]){const q=i&&W.P[i];if(q&&q.d<t-1&&t-q.d<40)dead.push([q,'par'])}const wd=widowedAt(W,p,t);if(wd&&t-wd.d>.6&&t-wd.d<30)dead.push([wd,'x'],[wd,'x']);if(!p.cam)for(const i of p.ch){const q=W.P[i];if(q.d<t-.6&&t-q.d<30)dead.push([q,q.d-q.b<20?'kid':'x'])}
    if(dead.length){const[q,k]=r.k(dead),n=Math.max(1,Math.round(t-q.d));add(1.7,'d.gone',k,{b:q.id},{n:nwords(n),m:nwords(Math.floor(t-q.b))})}
    if(p.want&&p.want.k&&p.want.t<=t&&!cam&&!(p.cam&&/love|child/.test(p.want.k))){const ene=relsAt(p,t).map(z=>[W.P[z.q],z]).find(z=>/enemy|rival/.test(z[1].k));add(1.7,'d.want',p.want.k,{b:b&&b.id,c:ene?ene[0].id:(c||{}).id})}
    /* the things the valley half knows */
    const kp=W.sg.late?null:null;void kp;const lamp=lampAt(W,t);if(lamp&&lamp.id!==p.id&&!hh.includes(lamp))add(.5,'d.odd','lamp',{b:lamp.id});
    if(W.sg.tune&&W.E[W.sg.tune.ev[0]]&&W.E[W.sg.tune.ev[0]].t<t)add(.4,'d.odd','tune',{b:b&&b.id});
    const sam=samAt(W,t);if(sam&&p.cam!=='sam'&&p.cam!=='emma')add(.35,'d.odd','sam',{b:sam.id});
    const mk_=u?doorMarks(W,u,p,t):null;if(mk_)add(.55,'d.odd','door',{},{marks:mk_});
    const old=u?u.occ.map(z=>W.P[z[0]]).filter(q=>q.homes.some(h=>h[0]===u.id&&h[2]<t-2&&h[2]>t-60)):[];if(old.length)add(.35,'d.odd','post',{b:r.k(old).id});
    add(.25,'d.odd','stone',{b:b&&b.id});add(.3,'d.odd','dream',{b:b&&b.id});if(W.bark.length&&W.bark[0].t<t)add(.15,'d.odd','star');if(W.sg.wrong||t-W.sh>1700)add(.12,'d.odd','rhyme')}
  /* a birthday, if it is one */
  if(o.bday){C.length=0;add(1,'d.body','bday',{b:(sp||hh[0]||r.k(nb)||{}).id},{ord:ordw(Math.floor(age))})}
  for(let n=0;n<6&&C.length;n++){const c=r.w(C);const bank=TX[c.ty];if(!bank)continue;const e={id:0,ty:c.ty,t,r:{},x:c.x,c:[],fx:[],s:0};for(const k in c.R)if(c.R[k])e.r[k]=c.R[k];let A=linesFor(e,c.k);if(used)A=A.filter(l=>!used.has(l.src||l));const x={W,e,me:p,t,m,r,said,used};const l=choose(A,x,used);if(l){if(/\{x\.sp\}/.test(l.tx)&&!sp&&!hh.length)continue;return{t,ty:c.ty,k:c.k,tx:fill(l.tx,x),b:e.r.b||0}}C.splice(C.findIndex(z=>z[0]===c),1)}
  return null}
/* who keeps the lamp lit this year */
function lampAt(W,t){if(!W._lamp){W._lamp=[];for(const s of W.saga)if(s&&s.ev)for(const i of s.ev){const e=W.E[i];if(e&&(e.ty==='keepfirst'||e.ty==='keep')&&e.r.a)W._lamp.push([e.t,e.r.a])}W._lamp.sort((a,b)=>a[0]-b[0])}let p=null;for(const[a,i]of W._lamp){if(a>t)break;p=W.P[i]}return p&&inTown(p,t)?p:null}
/* children who grew up in these rooms before */
function doorMarks(W,u,p,t){const o=[];for(const z of u.occ){const q=W.P[z[0]];if(q===p||z[2]>t-3||q.ma===p.id||q.pa===p.id||p.ma===q.id||p.pa===q.id)continue;if(z[1]-q.b<9&&z[2]-q.b>3&&!o.some(a=>a[1]===q.f))o.push([q.id,q.f])}if(!o.length)return'';const A=o.slice(0,3);return A.map(([i,f])=>lk('p'+i,f.toUpperCase())).join(', ')+(A.length<2?', twice, a hand apart':', and '+A[0][1].toUpperCase()+' again, higher')}

/* ---------- a stretch of somebody's papers ----------
   o.m0: when they can start; o.days: ordinary entries a year; o.own/o.kin/o.seen: caps; o.pub: others will read it */
function entries(W,p,t0,t1,o={}){const r=mk(hx(p.id,Math.floor(t0),o.salt||3)),used=o.used||new Set(),out=[],seenE=new Set();
  const lo=Math.max(t0,p.b+(o.min===undefined?8:o.min),p.arr||0),hi=Math.min(t1,p.d-.01,leftFor(p)?leftFor(p)+.02:1e9);if(hi<=lo)return out;
  const push=(e,k,w)=>{if(seenE.has(e.id))return;seenE.add(e.id);out.push({t:e.t+(k==='w'?.006+h1(e.id,p.id)*.02:.002),e,k,w,own:roleKeys(e,p.id).length>0,sec:!isOut(e,e.t+.05)})};
  const OW=[],cnt={};for(const i of p.ev){const e=W.E[i];if(!e||e.t<lo||e.t>hi||p.cam==='sam'&&e.ty==='left')continue;const k=myRole(W,p,e);if(k)OW.push([e,k])}
  for(const[e,k]of OW)cnt[e.ty+k]=(cnt[e.ty+k]||0)+1;const left_={...cnt},had={};for(const[e,k]of OW){const c=e.ty+k,cap_=/^(born|died|wed|cam|arrived)/.test(c)||e.sg!==undefined?14:5;if(cnt[c]>cap_){const need=cap_-(had[c]||0);if(h1(e.id,p.id,11)>=need/left_[c]){left_[c]--;continue}left_[c]--}had[c]=(had[c]||0)+1;push(e,k,9)}
  /* their own people */
  const K=[];const kin_=new Set();const addk=q=>{if(q&&q!==p)kin_.add(q)};for(const i of p.sp){const n=W.N[i];if(n.t<=hi)addk(W.P[n.a===p.id?n.b:n.a])}for(const i of p.ch)addk(W.P[i]);addk(p.ma&&W.P[p.ma]);addk(p.pa&&W.P[p.pa]);for(const i of[p.ma,p.pa])if(i)for(const j of W.P[i].ch)addk(W.P[j]);for(const i of[p.ma,p.pa])if(i)for(const j of[W.P[i].ma,W.P[i].pa])if(j)addk(W.P[j]);for(const i of p.ch)for(const j of W.P[i].ch)addk(W.P[j]);for(const z of relsAt(p,hi))if(/best|love|raised|mentor|pupil/.test(z.k))addk(W.P[z.q]);
  for(const q of kin_)for(const i of q.ev){const e=W.E[i];if(!e||e.t<lo||e.t>hi||seenE.has(e.id)||e.s&&!knows(e,p.id,e.t+.1))continue;const k=myRole(W,p,e);if(!k)continue;const w=nearness(W,p,e);K.push([e,k,w+(/died|born|wed|vanished|saved|camehome|left/.test(e.ty)?3:0)+h1(e.id,p.id)])}
  K.sort((a,b)=>b[2]-a[2]);for(const[e,k,w]of K.slice(0,o.kin===undefined?26:o.kin))push(e,k,w);
  /* what went on around them */
  const S=[];for(let y=Math.floor(lo);y<=hi;y++)for(const i of W.EY.get(y)||[]){const e=W.E[i];if(!e||e.t<lo||e.t>hi||seenE.has(e.id))continue;if(e.s&&!knows(e,p.id,e.t+.1))continue;if(h1(e.id,p.id,2)>.5&&!PUBLIC.has(e.ty))continue;const n=nearness(W,p,e);if(n<1)continue;const k=myRole(W,p,e);if(!k||k!=='w'&&k!=='all')continue;S.push([e,k,n+(e.w||0)*.25+(e.sg!==undefined?1.4:0)+h1(e.id,p.id,3)*1.5])}
  S.sort((a,b)=>b[2]-a[2]);for(const[e,k,w]of S.slice(0,o.seen===undefined?Math.round((hi-lo)*.55)+4:o.seen))push(e,k,w);
  /* something noticed, and not understood */
  if(!o.pub||o.glimpse){const Gz=[];for(let y=Math.floor(lo);y<=hi;y++)for(const i of W.EY.get(y)||[]){const e=W.E[i];if(!e||!e.s||e.t<lo||e.t>hi||knows(e,p.id,e.t+.1)||roleKeys(e,p.id).length||h1(e.id,p.id,4)>.3||!linesFor(e,'g').length)continue;const n=nearness(W,p,e);if(n>=1)Gz.push([e,'g',n+h1(e.id,p.id,5)*2])}Gz.sort((a,b)=>b[2]-a[2]);for(const[e,k]of Gz.slice(0,o.glimpse||Math.ceil((hi-lo)/9)))push(e,k,2)}
  /* ordinary days */
  const per=o.days===undefined?1.1:o.days;for(let y=Math.floor(lo);y<=hi;y++){const n=Math.floor(per)+(h1(p.id,y,31)<per%1?1:0);for(let i=0;i<n;i++){const t=y+h1(p.id,y,32+i);if(t>lo&&t<hi)out.push({t,day:1,w:1})}if(h1(p.id,y,39)<(o.bdays===undefined?.16:o.bdays)){const t=y+(p.b-Math.floor(p.b));if(t>lo&&t<hi)out.push({t,day:1,bday:1,w:1})}}
  out.sort((a,b)=>a.t-b.t);
  /* now say them, in order, so that people are introduced once and lines are not used twice */
  const said=o.said||new Set(),fin=[];let lastY=0;for(const n of out){if(n.t-lastY>6){said.clear()}lastY=n.t;const m=med(W,n.t),rr=mk(hx(p.id,n.e?n.e.id:0,Math.floor(n.t*365)));if(n.day){const d=dayLine(W,p,n.t,{r:rr,m,used,said,bday:n.bday,pub:o.pub});if(!d)continue;n.tx=d.tx;n.ty=d.ty;n.b=d.b}else{const s=speak(xOf(W,p,n.e,{r:rr,m,said,used,t:n.t}),n.k,used);if(!s||!s.trim())continue;n.tx=s;n.ty=n.e.ty}n.m=m;fin.push(n)}
  return fin}

/* ---------- the margin ---------- */
/* what was really behind it, if the writer never knew */
function margin(W,p,e,t){const C=[];for(const i of[...(e.c||[]),...(e.fx||[])]){const q=i&&W.E[i];if(!q||!q.s||q.t>t||/^(deathbed|wish|informed|saw|pined)$/.test(q.ty)&&!(q.r.b===p.id)||knows(q,p.id,Math.min(p.d,t))||q.pub&&q.pub<Math.min(p.d,t))continue;C.push(q)}if(!C.length)return'';C.sort((a,b)=>(b.w||0)-(a.w||0));return{e:C[0],tx:capt(W,C[0],{v:1})}}
/* everything that touched somebody and that they were never told */
function neverKnew(W,p,t){const o=[],seen=new Set();const T_=Math.min(t,p.d);const look=(i,why)=>{const e=i&&W.E[i];if(!e||!e.s||seen.has(i)||e.t>T_)return;seen.add(i);if(knows(e,p.id,T_)||e.pub&&e.pub<=T_)return;o.push([e,why+(e.w||0)*.3+(e.sg!==undefined?1:0)])};
  for(const i of p.ev){const e=W.E[i];if(!e)continue;look(i,4);for(const j of[...(e.c||[]),...(e.fx||[])])look(j,roleKeys(e,p.id).length?2.5:1)}
  for(const i of[p.ma,p.pa,...p.sp.filter(n=>W.N[n].t<=T_).map(n=>W.N[n].a===p.id?W.N[n].b:W.N[n].a),...p.ch])if(i)for(const j of W.P[i].ev)look(j,1);
  o.sort((a,b)=>b[1]-a[1]);return o.map(a=>a[0])}

/* ---------- how each age spelled ---------- */
const SPELLV=[[/\band\b/g,'&'],[/\bthe\b/g,'ye'],[/\bvery\b/g,'verie'],[/\bhad\b/g,'hadd'],[/\bonly\b/g,'onely'],[/\bagain\b/g,'againe'],[/\bold\b/g,'olde'],[/\bcold\b/g,'colde'],[/\byear\b/g,'yeare'],[/\byears\b/g,'yeares'],[/\bown\b/g,'owne'],[/\bhouse\b/g,'howse'],[/\bfire\b/g,'fyer'],[/\bwill\b/g,'wil'],[/\ball\b/g,'al'],[/\bsaid\b/g,'sayd'],[/\blook(ed|s)?\b/g,'looke$1'],[/\bchild\b/g,'childe'],[/\bpoor\b/g,'poore'],[/\btown\b/g,'towne'],[/\bany\b/g,'anie'],[/\bmany\b/g,'manie'],[/\bbeen\b/g,'bene'],[/\bsoul\b/g,'sowle'],[/\bhair\b/g,'haire'],[/\bnight\b/g,'nighte'],[/\bwork\b/g,'worke'],[/\bspeak\b/g,'speake'],[/\bkeep\b/g,'keepe'],[/\bdo\b/g,'doe'],[/\bgo\b/g,'goe'],[/\bbad\b/g,'badd']];
const NOUNT=/\b(house|door|horse|bread|money|man|woman|wife|husband|hand|hands|heart|head|letter|night|day|morning|evening|road|river|rain|snow|church|street|window|table|chair|fire|candle|dog|cat|friend|neighbor|neighbors|word|words|truth|name|thing|things|world|life|death|boy|girl|box|garden|tree|stone|hat|coat|shoes|supper|dinner|tea|garden|field|well|bell|grave|ring|book|paper|song|tune|story|year|years|water|face|eyes|voice)\b/g;
function spell(s,m,p){if(m==='v'){const id=p?p.id:7;return outside(s,q=>{for(let i=0;i<SPELLV.length;i++)if(h1(id,i,61)<.4)q=q.replace(SPELLV[i][0],SPELLV[i][1]);return q.replace(/\b([a-z]{3,}[bdfgklmnprvwz])ed\b/g,(a,b)=>h1(id,a.length,b.charCodeAt(1))<.25?b+"'d":a)})}
  if(m==='t')return outside(s,q=>q.replace(NOUNT,(a,_,i)=>h1(a.length*31+i,p?p.id:3,62)<.55?cap(a):a).replace(/\b(ask|look|call|seem|turn|return|receiv|remark|stopp|open|own|liv|walk|talk|dropp|lov|mov|suppos|surpris)ed\b/g,"$1'd"));return s}
/* curly quotes, for anything that was set in type or written with a pen */
const curl=s=>s.replace(/(^|[\s(\u0002\u0004\[—-])"/g,'$1“').replace(/"/g,'”').replace(/(^|[\s(\u0002\u0004“])'(?=\w)/g,(a,b,i,z)=>b+(/^'(tis|twas|em|til|cause|round)/.test(z.slice(i+b.length))?'’':'‘')).replace(/'/g,'’');
const penned=(s,m,p)=>html(curl(spell(s,m,p)));
