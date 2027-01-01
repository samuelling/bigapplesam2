/* ============================================================
   Turning the record into words.

   Every event type has a bank of lines, sorted by who is speaking
   (the person who did it, the person it was done to, a neighbor, a
   newspaper, the plain record). A line names people by role; how a
   role is actually named depends on who is writing, to whom they are
   related, and what year it is. Names, things and events come out as
   links, and the spelling of the age is applied around them.
   ============================================================ */
const lk=(id,s)=>'\u0001'+id+'\u0002'+s+'\u0003';
const MRE=/\u0001([^\u0002]*)\u0002([^\u0003]*)\u0003/g;
const plain=s=>String(s).replace(MRE,'$2').replace(/[\u0004\u0005]/g,'');
const html=s=>esc(s).replace(MRE,(_,id,x)=>`<a href="#${id}" data-go="${id}">${x}</a>`).replace(/\u0004/g,'<em>').replace(/\u0005/g,'</em>').replace(/\n/g,'<br>');
/* run f over the words but not over the names and links */
const outside=(s,f)=>{let o='',i=0;s.replace(MRE,(m,a,b,k)=>{o+=f(s.slice(i,k))+m;i=k+m.length;return m});return o+f(s.slice(i))};

/* what people wrote on, by year: v journals, t diaries, s Victorian diaries, 1 pocket diaries, 2 the ball-point years, 3 dial-up boards, 4 homepages, 5 blogs, m feeds, y strands, k walls, f nothing */
function med(W,t){const c=eraC(W,t);if(c!=='c')return c;const y=can(W,t);return y<1946?'1':y<1985?'2':y<1995?'3':y<2006?'4':'5'}
const MEDC=m=>'12345'.includes(m)?'c':m;

/* ---------- the banks ---------- */
const TX={};
const DK={quarrel:'topic',spite:'act',madeup:'why',court:'topic',kind:'act',stole:'',affair:'where',caught:'how',pined:'detail',saved:'hz',hurt:'k',ranaway:'note',postcard:'line',madeart:'',rumor:'what',bet:'what',haunted:'sign',owed:'why',paidup:'how',vow:'what',vowkept:'what',vowbroke:'what',ill:'k',evicted:'why',contest:'what',obsess:'what',obsessed:'what',foundling:'tok',alias:'why',refused:'how',jilted:'why',mail:'what',buriedbox:'oath',informed:'of',questioned:'of',signal:'code',wish:'what',lent:'what',killed:'how',willquarrel:'over',oldgrudge:'act',pub:'k',towar:'k',fromwar:'how',first:'what',wed:'kind',built:'k',razed:'k',left:'why',
  tune:'k',herb:'k',face:'k',alive:'k',watch:'k',sawbit:'k',saw:'k',tree:'k',metsam:'said',golddig:'k',sin:'v',oath:'v',slip:'v',singame:'v',stranger:'v',hidhalf:'v',toldstray:'v',misread:'v',holiday:'v',matched:'v',apology:'v',ghosttells:'v',stayed:'v',feudstart:'over',feudtruth:'over',feudnobody:'over',sat:'why',feudduel:'out',sentence:'how',klost:'how',kfound:'how',kmuseum:'fake',kheist:'fake',samebuilding:'k',boxopened:'key',keepnight:'kk',leap:'k',monument:'form'};
/* "a.footsteps text" is a line for role a when the quarrel is about footsteps; "vt>" in front of a line keeps it to those years */
function BANK(src){let cur=null;for(const ln of src.split('\n')){const s=ln.trim();if(!s||s.startsWith('#'))continue;if(s[0]==='='){const k=s.slice(1).trim();cur=TX[k]=TX[k]||{};continue}
  const i=s.indexOf(' ');const key=s.slice(0,i);let tx=s.slice(i+1).trim(),er='';const m=/^([vtscmykfghwzex0-9]+)>/.exec(tx);if(m){er=m[1].replace('c','12345');tx=tx.slice(m[0].length).trim()}
  for(const k of key.split(','))(cur[k]=cur[k]||[]).push({tx,er,need:needs(tx)})}}
const RTOK=/\{([a-z]+)!?(?:\.[a-zA-Z]+)?\}/g,ROLES=new Set('a b c d g h k ma pa hero fled saved win kids'.split(' '));
function needs(tx){const o=[];if(typeof tx==='string')tx.replace(RTOK,(_,k)=>{if(ROLES.has(k)&&!o.includes(k))o.push(k);return''});return o}
const LISTS={};const LIST=(k,src)=>{LISTS[k]=src.split('\n').map(s=>s.trim()).filter(Boolean).map(s=>{const m=/^([vtscmykfghwzex0-9]+)>/.exec(s);return{tx:m?s.slice(m[0].length).trim():s,er:m?m[1].replace('c','12345'):'',need:[]}})};
/* things people would not say there */
const NOTHERE={g:/credit|\brent\b|landlord|\bdebt|brand|\bboss|\bsell|\bsold|invoice|promot/i,z:/credit|\brent\b|landlord|\bdebt|promot|\bboss/i,h:/credit|brand|promot/i};
/* choose a line: right years, all its people present, not already used on this page; lines written for these years are likelier */
function choose(A,x,used){if(!A||!A.length)return null;const c=[];let tot=0;const mb=BASEC[x.m];for(let i=0;i<A.length;i++){const l=A[i];let ew=1;if(l.er){if(l.er.includes(x.m))ew=mb?4:2.2;else if(mb&&l.er.includes(mb)&&!(NOTHERE[x.m]&&NOTHERE[x.m].test(l.tx)))ew=.8;else continue}else if(NOTHERE[x.m]&&NOTHERE[x.m].test(l.tx))continue;if(l.need.length&&x.e&&l.need.some(k=>!x.e.r[k]))continue;if(l.sx===undefined){const q=/\b[Mm]y (wife|husband)\b/.exec(l.tx);l.sx=q?q[1]:''}if(l.sx&&x.me&&x.W){const q=spouseAt(x.W,x.me,x.t);if(!q||(q.g==='f')!==(l.sx==='wife'))continue}let w=ew*(l.sp||1);if(used&&used.has(l))w*=.02;c.push([l,w]);tot+=w}
  if(!c.length)return null;let q=x.r()*tot;for(const[l,w]of c)if((q-=w)<0){if(used)used.add(l);return l}return c[c.length-1][0]}
/* all the lines a role could say about an event */
function linesFor(e,role){const b=TX[e.ty];if(!b)return[];const k=DK[e.ty],v=typeof k==='function'?k(e):k?e.x[k]:undefined;const A=(b[role]||[]).slice();if(v!==undefined&&b[role+'.'+v])for(const l of b[role+'.'+v])A.push({tx:l.tx,er:l.er,need:l.need,sp:3,src:l});return A}
function speak(x,role,used){const A=linesFor(x.e,role);if(!A.length)return null;const u=used?{has:l=>used.has(l.src||l),add:l=>used.add(l.src||l)}:null;const l=choose(A,x,u);return l?fill(l.tx,x):null}

/* ---------- filling a line in ----------
   x = {W, e, me: who is writing (or null for the record), t, m, r, said:Set of people already introduced} */
const PR={he:['she','he'],him:['her','him'],his:['her','his'],hers:['hers','his'],himself:['herself','himself'],He:['She','He'],His:['Her','His'],kid:['girl','boy'],son:['daughter','son'],sis:['sister','brother'],man:['woman','man'],wife:['wife','husband'],lad:['lass','lad'],mam:['mother','father']};
/* some people don't use capitals, and mean it */
const LOWER=/^[a-z]|(^|[\s"(])i[\s',.]|[a-z]\. [a-z]/;
function fill(tpl,x){const s=fillIn(tpl,x);return LOWER.test(tpl)?tidy(s):sentence(s,x)}
const tidy=s=>s.replace(/  +/g,' ').replace(/(^|[^-\w])one (year|hour|week|day|month|vote|line|time|floor|house)s\b/g,'$1one $2').replace(/(^|[^-\w])(one|One) lives\b/g,'$1$2 life').replace(/(^|[^-\w])(one|One) people\b/g,'$1$2 person').replace(/,(\u0003?),/g,',$1').replace(/,(\u0003?)([.;:!?])/g,'$1$2').replace(/\b(Co|Mrs|Mr|St)\.(\u0003?)\.(?!\.)/g,'$1.$2').replace(/\b([Tt]he) (\u0001[^\u0002]*\u0002)?[Tt]he /g,'$1 $2').replace(/([?!])[.,](\u0005?["”])/g,'$1$2').replace(/, (never sent|cage and all|in its box|already plucked|with the boat on the end of it)(\u0003?) (?=[a-z\u0001])/g,', $1$2, ');
function fillIn(tpl,x){let s=tpl;
  for(let i=0;i<14&&s.indexOf('[')>=0;i++){const n=s.replace(/\[([^\[\]]*)\]/g,(_,a)=>{const A=a.split('|');return A[Math.floor(x.r()*A.length)]});if(n===s)break;s=n}
  s=s.replace(/_([^_{}]+)_/g,'\u0004$1\u0005');
  for(let i=0;i<5&&s.indexOf('@')>=0;i++)s=s.replace(/@(\w+)@/g,(_,k)=>{const l=choose(LISTS[k],x,x.used);let q=l?l.tx:'';for(let j=0;j<8&&q.indexOf('[')>=0;j++)q=q.replace(/\[([^\[\]]*)\]/g,(_,a)=>{const A=a.split('|');return A[Math.floor(x.r()*A.length)]});return q});
  return s.replace(/\{([^{}]+)\}/g,(_,k)=>tok(k,x)).replace(/(^|[\s"(\u0002])_([^_\n]+)_(?=[\s.,;:!?")\u0003]|$)/g,'$1\u0004$2\u0005')}
function sentence(s,x){ // capitals at the start of sentences, through links
  return tidy(s).replace(/(^|[.!?][)\u0005]?\s+|\.["']\s+|\n\s*)(\u0001[^\u0002]*\u0002|[“"'(\u0004])?([a-z])/g,(m,a,b,c)=>a+(b||'')+c.toUpperCase())}
let tok=function(k,x){const{W,e,t}=x;if(k[0]==='y'&&/^y[-+=]\d+$/.test(k))return String(k[1]==='='?Math.floor(yr(W,+k.slice(2))):Math.floor(t)+(+k.slice(1)));const bang=k.endsWith('!');if(bang)k=k.slice(0,-1);
  let m=/^([a-z]+)\.([a-zA-Z]+)$/.exec(k);let role=m?m[1]:k,form=m?m[2]:'';
  if(role==='x')return String(XN(form,x));
  if(role==='me'){const p=x.me;if(!p)return'I';return form?formOf(x,p,form):nmAt(W,p,t).join(' ').trim()}
  if(role==='dead'||role==='went'||role==='all'){const A=(e.r[role]||[]);if(form==='n')return numw(A.length);const c=A.map(i=>W.P[i]).filter(p=>p!==x.me);return list(c.slice(0,form==='all'?40:3).map(p=>who(x,p)))+(c.length>3&&form!=='all'?` and ${numw(c.length-3)} more`:'')}
  if(ROLES.has(role)||role==='q'||role==='z'||role==='u'){const id=role==='q'?x.q:role==='z'?x.z:role==='u'?x.u:e&&e.r[role];const p=Array.isArray(id)?W.P[id[0]]:typeof id==='object'?id:W.P[id];if(!p)return'somebody';if(form)return formOf(x,p,form);return who(x,p,bang)}
  switch(role){
    case'o':{const ob=x.o||(e&&e.o?W.O[e.o]:null);if(!ob)return e&&e.x.what?e.x.what.replace(/^a /,'the '):'it';return lk('o'+ob.id,(form==='a'?aan(ob.nm):/^(my|first|diary|letter|portrait|photograph|payroll|half)/.test(ob.nm)&&form!=='n'?'the '+ob.nm:form==='n'?ob.nm:'the '+ob.nm))}
    case'what':return e.x.what||'';case'nm':return e.x.nm||'';case'topic':return TOPN[e.x.topic]||e.x.topic;case'yrs':return numw(e.x.yrs||0);case'n':return numw(e.x.n||0);
    case'town':return townName(W,t)||'the valley';case'year':return String(Math.floor(t));case'age':return x.me?nwords(ageAt(x.me,t)):'';
    case'old':{const c=e.x.echo||e.x.of||(e.c&&e.c[0]);return c?capt(W,W.E[c]):''}
    case'mill':case'inn':case'church':case'bakery':case'forge':case'press':case'healer':case'school':case'bank':case'theater':case'hall':case'library':case'police':case'ghostco':case'rail':case'fire':{const g=W.org[role==='ghostco'?'ghost':role];if(form==='boss'){const h=g&&orgHeadAt(W,g,t);return h?(h===x.me?'I':who(x,h)):'the '+(ORGJOB[role]||'owner')}return g&&g.t<=t+1?lk('g'+g.id,orgName(W,g,t)):{mill:'the mill',inn:'the inn',church:'the chapel',bakery:'the oven',forge:'the forge',press:'the paper',healer:'the healer',school:'the school',bank:'the bank',theater:'the theater',hall:'the hall',library:'the library',police:'the constable',rail:'the railway',fire:'the fire company'}[role]||'there'}
    case'shop':return e&&e.g&&W.G[e.g]?lk('g'+e.g,orgName(W,W.G[e.g],t)):e&&e.x.nm||'the shop';
    case'house':{const u=x.me?homeAt(W,x.me,t):null;return u?lk('b'+u.b,bname(W,W.B[u.b],t)):'the house'}
    case'season':return season(t);case'msur':return W.house.mill.sur;case'osur':return W.house.orchard.sur;case'hsur':return W.house.hearth.sur;case'lsur':return W.house.heal.sur;
    case'tune':return W.sg.tune?lk('s'+W.sg.tune.id,tuneAt(W,t)):'the tune';case'starter':return W.sg.alive&&W.sg.alive.x.kind==='starter'?lk('s'+W.sg.alive.id,W.sg.alive.x.nm):'the starter';
    case'pub':return e?lk('e'+e.id,PUBN[e.x.k]):''}
  return x[k]!==undefined?String(x[k]):''};
const TUNEN=(W,t)=>{let n='';if(W.sg.tune)for(const i of W.sg.tune.ev){const e=W.E[i];if(e.t>t)break;if(e.x.nm)n=e.x.nm}return n};
const tuneAt=(W,t)=>TUNEN(W,t)||'that tune';
function XN(k,x){const v=x.e.x[k];return v===undefined?'':v}
const PGN=p=>p.g==='f'?0:1;
let formOf=function(x,p,f){const{W,t}=x;if(PR[f])return PR[f][PGN(p)];const[a,b]=nmAt(W,p,t);
  switch(f){case'f':return lk('p'+p.id,a);case'l':return lk('p'+p.id,b||a);case'full':return lk('p'+p.id,(a+' '+b).trim());case'mr':return lk('p'+p.id,mr(W,p,t,x.m));case'job':return jobAt(p,t)||'neighbor';case'age':return String(ageAt(p,t));case'agew':return numw(ageAt(p,t));case'lit':return lk('p'+p.id,'little '+a);case'nm':return a;case'sur':return b||a;case'surs':return plur(b||a);
    case'handle':return lk('p'+p.id,handle(p));case'real':return p.alias||a}return a};
/* names change with marriages; this is what they were called then */
function nmAt(W,p,t){let l=p.l;if(p.nh){l=p.nh[0][1];for(const[y,s]of p.nh)if(y<=t)l=s}return[p.f,l]}
const nameAt=(W,p,t)=>nmAt(W,p,t).join(' ').trim();
function jobAt(p,t){for(let i=p.jobs.length-1;i>=0;i--)if(p.jobs[i][1]<=t)return p.jobs[i][2]>t?p.jobs[i][0]:'';return''}
/* the ties somebody had by then. Some are crowded out later in a long life, and were real all the same */
const relsAt=(p,t)=>(p.relx?p.rel.concat(p.relx):p.rel).filter(z=>z.t<=t).sort((a,b)=>a.t-b.t||a.q-b.q||(a.k<b.k?-1:1));
/* what one person was to another by then: the latest thing that mattered */
const SLIGHT={nod:1,owes:1,owed:1},later=(z,w)=>!w||z.t>w.t||z.t===w.t&&z.k>w.k;
const relAt=(p,q,t)=>{let w=null,o=null;for(let A=p.rel;A;A=A===p.rel?p.relx:null)for(const z of A)if(z.q===q.id&&z.t<=t){if(later(z,o))o=z;if(!SLIGHT[z.k]&&later(z,w))w=z}return w||o};
/* the children somebody had by then; one they took in counts from the day it came home */
const kidsAt=(W,p,t)=>p.ch.map(i=>W.P[i]).filter(q=>q.b<=t&&!(q.ad&&q.arr>t));
function orgAt(p,t){for(let i=p.jobs.length-1;i>=0;i--)if(p.jobs[i][1]<=t)return p.jobs[i][2]>t?p.jobs[i][3]:0;return 0}
function spouseAt(W,p,t){for(let i=p.sp.length-1;i>=0;i--){const u=W.N[p.sp[i]];if(u.t<=t&&u.end>t)return W.P[u.a===p.id?u.b:u.a]}return null}
function widowedAt(W,p,t){let w=null;for(const i of p.sp){const u=W.N[i];if(u.t<=t&&u.end<=t&&u.how==='death')w=W.P[u.a===p.id?u.b:u.a];else if(u.t<=t&&u.end>t)w=null}return w}
function mr(W,p,t,m){const[f,l]=nmAt(W,p,t),a=t-p.b,w=spouseAt(W,p,t),wd=widowedAt(W,p,t);if(a<15||!l)return f;
  if(m==='v')return p.cl>=2?(p.g==='f'?'Mistress ':'Mr. ')+l:p.g==='m'?(a>62?'old ':'Goodman ')+l:wd?'Widow '+l:w?'Goody '+l:f+' '+l;
  if(m==='y')return f+' '+l;if(p.g==='m')return'Mr. '+l;if(m==='t'&&wd)return'the Widow '+l;return(w||wd?'Mrs. ':m==='5'||m==='m'||m==='k'?'Ms. ':'Miss ')+l}
function handle(p){const r=mk(hx(p.id,61)),f=p.f.toLowerCase().replace(/[^a-z]/g,''),l=((p.nh?p.nh[0][1]:p.l)||'').toLowerCase().replace(/[^a-z]/g,''),yy=String(Math.floor(p.b)).slice(-2);return r.k([f+l,f+'_'+l,f+yy,l+f[0],f+'.'+l,'real'+f+l,f+l.slice(0,3)+yy,'its'+f,f+'sperson',l+'_'+yy])}

/* ---------- who somebody is to the person writing ---------- */
function relOf(W,me,q,t){if(me===q)return'self';const f=q.g==='f';
  if(me.ma===q.id)return'mother';if(me.pa===q.id)return'father';
  if(q.ma===me.id||q.pa===me.id)return f?'daughter':'son';
  for(const i of me.sp){const u=W.N[i];if((u.a===me.id?u.b:u.a)===q.id)return u.t>t?'':u.end>t?(f?'wife':'husband'):u.how==='death'?(f?'latewife':'latehusband'):'ex'}
  if((me.ma&&me.ma===q.ma)||(me.pa&&me.pa===q.pa))return f?'sister':'brother';
  const mp=[me.ma,me.pa].filter(Boolean).map(i=>W.P[i]),qp=[q.ma,q.pa].filter(Boolean).map(i=>W.P[i]);
  for(const p of mp)if(p.ma===q.id||p.pa===q.id)return f?'grandmother':'grandfather';
  for(const p of qp)if(p.ma===me.id||p.pa===me.id)return f?'granddaughter':'grandson';
  for(const p of mp)if(p!==q&&((p.ma&&p.ma===q.ma)||(p.pa&&p.pa===q.pa)))return f?'aunt':'uncle';
  for(const p of qp)if(p!==me&&((p.ma&&p.ma===me.ma)||(p.pa&&p.pa===me.pa)))return f?'niece':'nephew';
  for(const a of mp)for(const b of qp)if(a!==b&&((a.ma&&a.ma===b.ma)||(a.pa&&a.pa===b.pa)))return'cousin';
  const s=spouseAt(W,me,t);if(s){if(s.ma===q.id)return'mil';if(s.pa===q.id)return'fil'}return''}
const KINW={mother:{v:['my mother'],t:['my Mother','Mama'],s:['Mother','Mama'],1:['Ma','Mother'],2:['Mother','Mom'],3:['mom','my mom'],4:['my mom','Mom'],5:['my mom','Mom'],m:['my mom','mom'],y:['my mother','mom'],k:['Mam','my mother'],f:['my mother']},
  father:{v:['my father'],t:['my Father','Papa'],s:['Father','Papa'],1:['Pa','Father'],2:['Father','Dad'],3:['dad','my dad'],4:['my dad','Dad'],5:['my dad','Dad'],m:['my dad','dad'],y:['my father','dad'],k:['Da','my father'],f:['my father']},
  grandmother:{v:['my grandam'],t:['my Grandmother'],s:['Grandmother','Grandmama'],1:['Grandma','Gran'],2:['Grandma','my grandmother'],3:['my grandma'],4:['my grandma','Nana'],5:['my grandma'],m:['my grandma','nana'],y:['my grandmother'],k:['Gran'],f:['my gran']},
  grandfather:{v:['my grandsire'],t:['my Grandfather'],s:['Grandfather','Grandpapa'],1:['Grandpa'],2:['Grandpa','my grandfather'],3:['my grandpa'],4:['my grandpa','Pop-Pop'],5:['my grandpa'],m:['my grandpa'],y:['my grandfather'],k:['Grandad'],f:['my grandad']}};
/* what the writer calls someone, as a link */
function who(x,p,bang){const{W,me,t,m}=x;const[f,l]=nmAt(W,p,t),fl=(f+' '+l).trim();const said=x.said||(x.said=new Set()),first=!said.has(p.id);said.add(p.id);const L=s=>lk('p'+p.id,s);
  if(!me)return first||x.fullnames?L(fl):L(x.short===0?fl:(x.r()<.5||!l?f:x.m&&'sv1t'.includes(x.m)&&t-p.b>16?mr(W,p,t,x.m):f));
  if(p===me)return'me';
  const R=relOf(W,me,p,t),my=(w,n)=>L(first?`my ${w} ${n||f}`:f);
  if(R){if(KINW[R])return L(x.r.k(KINW[R][m]||KINW[R][BASEC[m]]||['my '+R]));
    switch(R){case'wife':case'husband':return L(first&&x.r()<.55?(x.r()<.5?`my ${R}`:`my ${R} ${f}`):f);case'latewife':case'latehusband':return L(first?`my poor ${f}`:f);case'ex':return L(can(W,t)>1950?`my ex, ${f},`.replace(/,$/,first?',':''):f);
      case'son':case'daughter':return L(t-p.b<7?(x.r()<.5?'little '+f:f):first&&x.r()<.5?`our ${f}`:f);case'brother':case'sister':return my(R);case'aunt':case'uncle':return L(cap(R)+' '+f);case'niece':case'nephew':case'cousin':case'grandson':case'granddaughter':return my(R);
      case'mil':return L(first?`my ${'12345m'.includes(m)?'mother-in-law':'husband\'s mother'.replace('husband',me.g==='f'?'husband':'wife')}`:mr(W,p,t,m));case'fil':return L(first?'my father-in-law':mr(W,p,t,m))}}
  if(p.vanish)return L(first&&x.r()<.3?fl:f);
  const k=relAt(me,p,t),a=t-p.b,close=k&&/friend|best|love|lover|raised|mentor|pupil|nod/.test(k.k);let s;
  if(a<14)s=first&&l?`${x.r()<.5?'little ':''}${fl}`:f;
  else if(close&&k.k==='nod'&&!x.named)s=first?NODN[x.r.i(NODN.length)]:f;
  else if(close)s=first&&x.r()<.5?fl:f;
  else if('vts'.includes(m))s=first&&x.r()<.4?fl:mr(W,p,t,m);
  else if(m==='1'||m==='2')s=p.b<me.b-16||x.r()<.35?mr(W,p,t,m):first?fl:f;
  else if(m==='k'||m==='f')s=a>58&&x.r()<.4?'old '+f:f;
  else s=first?fl:f;
  let o=L(s);if(bang&&first&&x.r()<.42){const c=epithet(W,p,t,x);if(c)o+=`, ${c},`}return o}
const NODN=['the one I nod to'];
/* a few words to place somebody by, the first time they come up; only what the whole street would know */
const EPI={vanished:{b:'whose {k} never came home'},feudburn:{b:'whose barn burned'},feudwell:{b:'whose well went bad'},foundling:{a:'who was left on a step as a baby'},contest:{win:'who never lets you forget that prize',a:'who never lets you forget that prize'},refused:{a:'who was turned down in front of everyone'},jilted:{b:'who was left at the church'},caught:{a:'who was caught that time'},saved:{a:'who went in after somebody and came out with them',b:'who nearly drowned, or whatever it was'},madeart:{a:'who makes things'},obsess:{a:'who has only the one subject'},obsessed:{a:'who has only the one subject'},heropublic:{a:'the hero'},novel:{a:'the writer'},birdcame:{a:'who has the parrot'},holdout:{a:'who would not sell'},kmuseum:{a:'whose old thing is in the museum'},evicted:{a:'who lost the place'},closed:{a:'whose shop closed'},opened:{a:'who opened the shop'},hurt:{a:'with the limp'},deer:{a:'who saw {beast}'},camehome:{a:'who came back'},feudduel:{a:'who fought the duel'},capsuleopen:{b:'who read out the letters'},cleared:{a:'who found that paper'},headstolen:{},bannsrefused:{a:'who never married',b:'who never married'},fromwar:{a:'who came back from it'},first:{a:'who had the first {w} anyone ever saw'}};
function epithet(W,p,t,x){const r=x.r,o=[];const j=jobAt(p,t);if(j&&!/^(child|none|at home|retired)/.test(j))o.push([/^(works|lives)/.test(j)?'who '+j:'the '+j,1.4]);
  const me=x.me;if(me){const u=homeAt(W,me,t),q=homeAt(W,p,t);if(u&&q&&u!==q){if(u.b===q.b){const d=(q.fl||0)-(u.fl||0);o.push([d>1?`up on ${FLOORW(q.fl)}`:d===1?'upstairs':d<0?'downstairs':'across the landing',2.4])}else{const a=W.B[u.b],b=W.B[q.b];if(a.row===b.row&&Math.abs(a.lot-b.lot)<=3&&a.fl<3)o.push(['next door but one'.slice(0,Math.abs(a.lot-b.lot)>a.cw?99:9),1.6])}}}
  const w=widowedAt(W,p,t);if(w&&t-w.d<4)o.push([`who buried ${w.f} ${t-w.d<1.2?'this year':'not long since'}`,1.5]);
  for(const i of p.ev){const e=W.E[i];if(!e||e.t>=t||t-e.t>30||e.s)continue;const d=EPI[e.ty];if(!d)continue;for(const k in d)if(e.r[k]===p.id){let s=d[k];if(s.includes('{k}')){const q=W.P[e.r.a];s=s.replace('{k}',q?(q.ma===p.id||q.pa===p.id?(q.g==='f'?'girl':'boy'):q.g==='f'?'wife':'husband'):'child')}if(s.includes('{w}'))s=s.replace('{w}',e.x.what||'one');if(s.includes('{beast}'))s=s.replace('{beast}',beastOf(W).nm);o.push([s,2])}}
  if(!o.length)return'';return r.w(o)}
const FLOORW=n=>['the ground floor','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'][n]||String(n);
/* ---------- a plain sentence for anything that happened ---------- */
function capt(W,e,o={}){CAPW=W;const r=mk(hx(e.id,17,o.v||0));const x={W,e,me:null,t:e.t,m:med(W,e.t),r,said:new Set(),fullnames:o.full===undefined?1:o.full};const A=linesFor(e,'s');const l=choose(A,x);let s=l?fill(l.tx,x):`${e.ty}: ${Object.keys(e.r).map(k=>Array.isArray(e.r[k])?'':full(W.P[e.r[k]])).join(', ')}`;return s.replace(/,([.,;:!?])/g,'$1')}
const TOPN={stone:'the boundary stone',pig:'the pig',well:'the well',grain:'short measure of grain',axe:'a borrowed axe',oath:'an oath',smoke:'the smoke',hedge:'the hedge',cart:'the cart',dog:'the dog',pew:'the pew',debt:'four shillings',hat:'a hat',drain:'the drain',soot:'the soot',piano:'the piano',washing:'the washing line',stairs:'whose turn it is to wash the stairs',boarder:'the boarder',cat:'the cat',coal:'the coal',
  footsteps:'the footsteps',parking:'the parking space',radio:'the radio',garbage:'the garbage',leak:'the leak',cooking:'the smell of cooking',stroller:'the stroller in the hall',packages:'the packages',drone:'the drone',bike:'the bike in the hall',camera:'the doorbell camera',renters:'the weekend renters',charger:'the charger',air:'the air meter',bandwidth:'the bandwidth',heat:'the shared heat',ads:'the ads coming through the wall',drip:'the coolant drip',ghosts:'the ghost next door',
  blanket:'a blanket',water:'the place in the water line',watch:'who slept on watch',tin:'a tin of peaches',will:'the will'};
/* what a building is called */
function bname(W,b,t){if(b.org){const g=W.G[b.org];return{hq1:'the '+g.sur+' Tower',hq2:'the '+g.sur+' Tower',hq3:g.sur.toUpperCase()+'//ONE'}[b.k]||orgName(W,g,t===undefined?b.y0:t)}if(b.nm)return b.nm;
  const h=b.us.length?W.U[b.us[0]].occ.find(o=>o[1]<=(t===undefined?b.y0+40:t)&&t-0<o[2]):null;const fam=h?nmAt(W,W.P[h[0]],t||b.y0)[1]:'';const kn={hut:'hut',longhouse:'longhouse',cottage:'cottage',farmhouse:'farmhouse',timber:'house',georgian:'house',mansion:'house',rowhouse:'rowhouse',oldhouse:'stone house',camp:'shelter',tenement:'tenement',walkup:'building',apartment:'building',office:'office building',tower:'tower',stack:'stack',hive:'hive',slab:'block',deco:'tower'}[b.k]||'building';return fam?`the ${fam} ${kn}`:`the ${kn}`}
