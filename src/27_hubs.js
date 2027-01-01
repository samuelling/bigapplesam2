/* ============================================================
   Everything that isn't a person: what happened and every way it was
   told, the things that get handed on, the ground, the shops, the
   stories that take three hundred years, the paper, the churchyard
   and the tree.
   ============================================================ */
const capH=(W,e,o)=>html(curl(capt(W,e,o)));
const when=(t)=>{const m=eraC(G,t);return'vt'.includes(m)?fdate(t):fdate(t,'us')};
const wrap=(title,cls,body,key)=>({title,cls,body,key});
/* ---------- one event, by everybody ---------- */
function eventPage(W,id){const e=W.E[id];if(!e)return null;const L=lim();if(e.t>L)return wrap('Not yet','hub',`<p class="none">That hasn't happened yet.</p>`,'e'+id);const m=med(W,e.t),out=isOut(e,L);let h=`<h1 class="ev">${capH(W,e)}</h1><p class="evd">${when(e.t)}${e.lot>=0&&e.b?`, at ${a_('b'+e.b,esc(curl(bname(W,W.B[e.b],e.t))))}`:''}${e.sg!==undefined&&W.saga[e.sg]?` · part of ${a_('s'+e.sg,esc(curl(W.saga[e.sg].title)))}`:''}</p>`;
  if(e.s){const K=(e.kn||[]).map((i,j)=>[W.P[i],e.kt[j]]).filter(z=>z[0]),K0=K.filter(z=>z[1]<=e.t+.1),K1=K.filter(z=>z[1]>e.t+.1&&z[1]<=L).sort((a,b)=>a[1]-b[1]).slice(0,4);h+=`<p class="kn">${K0.length?`At the time only ${list(K0.slice(0,4).map(z=>pl(z[0],e.t)))} knew.`:'At the time nobody knew.'}${K1.map(z=>` ${pl(z[0],z[1])} found out in ${Math.floor(z[1])}.`).join('')} ${e.pub&&e.pub<=L?`It came out in ${Math.floor(e.pub)}.`:L>=W.EB[9]-1?'It never came out.':'It hasn’t come out.'}</p>`}
  const V=[],seen=new Set();const add=(q,k,w)=>{if(!q||seen.has(q.id)||!k)return;const used=new Set();const s=inWords(W,q,e,{k,used});if(!s)return;seen.add(q.id);V.push({q,tx:s,w,k})};
  for(const k in e.r){const v=e.r[k];for(const i of Array.isArray(v)?v.slice(0,4):[v]){const q=W.P[i];if(q&&linesFor(e,k).length)add(q,k,9)}}
  if(!e.s||out){const near_=new Map();for(const k in e.r){const v=e.r[k];for(const i of Array.isArray(v)?v.slice(0,2):[v]){const q=W.P[i];if(!q)continue;for(const j of[q.ma,q.pa,...q.ch,...q.sp.filter(n=>W.N[n].t<=e.t).map(n=>W.N[n].a===q.id?W.N[n].b:W.N[n].a)])if(j)near_.set(j,5);for(const j of[q.ma,q.pa])if(j)for(const c of W.P[j].ch)near_.set(c,4);for(const z of relsAt(q,e.t))if(/best|friend|enemy|rival/.test(z.k))near_.set(z.q,Math.max(near_.get(z.q)||0,3));if(!e.s)for(const n of neighborsAt(W,q,e.t).slice(0,16))near_.set(n.id,Math.max(near_.get(n.id)||0,1))}}
    const C=[...near_].map(([i,w])=>[W.P[i],w+h1(e.id,i)*2]).filter(z=>inTown(z[0],e.t)&&e.t-z[0].b>8).sort((a,b)=>b[1]-a[1]);let n=0;for(const[q,w]of C){if(n>=(BIGEV.has(e.ty)?9:5))break;if(e.s&&!knows(e,q.id,e.t+.1))continue;const k=myRole(W,q,e);const b=V.length;add(q,k,w);if(V.length>b)n++}
    if(PUBLIC.has(e.ty)||e.ty==='pub'){const A=peopleAt(W,e.t,p=>e.t-p.b>8);for(let i=0;i<40&&n<9&&A.length;i++){const q=A[hx(e.id,i)%A.length];const b=V.length;add(q,myRole(W,q,e),1);if(V.length>b)n++}}}
  /* different people should not use the same line */
  const tx=new Set();const VV=V.filter(v=>{const z=plain(v.tx).slice(0,40);if(tx.has(z)&&v.w<9)return false;tx.add(z);return true});
  h+=`<div class="vers">${VV.map(v=>{const lit='vt'.includes(eraC(W,e.t))&&!v.q.lit;return`<div class="ver s-${m}${lit?' un':''}">${face(v.q,e.t,'vface')}<div><small>${pl(v.q,e.t)}${v.w<9?`, ${esc(relWord(W,v.q,e))}`:''}</small><p style="${!lit&&'vts12kghwe'.includes(m)?handOf(v.q,m):''}">${lit?html(curl(v.tx)):penned(v.tx,m,v.q)}</p></div></div>`}).join('')}</div>`;
  if(!e.s&&can(W,e.t)>TECH.press){const s=linesFor(e,'n').length&&speak({W,e,me:null,t:e.t,m,r:mk(hx(e.id,8)),said:new Set(),fullnames:1},'n');if(s)h+=`<div class="clip"><small>${a_('n'+Math.floor(e.t),esc(curl(pressName(W,e.t))))}</small><p>${html(curl(s))}</p></div>`}
  if(linesFor(e,'doc').length){const s=speak({W,e,me:null,t:e.t,m,r:mk(hx(e.id,9)),said:new Set(),fullnames:1},'doc');if(s)h+=`<div class="clip docu"><small>On paper</small><p>${html(curl(s))}</p></div>`}
  if(e.ty==='met'||e.ty==='wed'){}
  if(e.o&&W.O[e.o])h+=relicNote(W.O[e.o]);h+=chainHtml(W,e,L);return wrap(plain(capt(W,e)).slice(0,60),'hub',`<div class="doc hubdoc">${h}</div>`,'e'+id)}
const BIGEV=new Set('pub leap whiplash crime accused founded fire capsuleopen'.split(' '));
function relWord(W,q,e){for(const k of['a','b','c']){const p=e.r[k]&&W.P[e.r[k]];if(!p||p===q)continue;const r=relOf(W,p,q,e.t);if(r)return`${p.f}'s ${{mil:'mother-in-law',fil:'father-in-law',latewife:'late wife',latehusband:'late husband'}[r]||r}`}for(const k of['a','b']){const p=e.r[k]&&W.P[e.r[k]];if(!p)continue;const z=relAt(p,q,e.t);if(z&&/best|friend/.test(z.k))return`${p.f}'s friend`;const u=homeAt(W,p,e.t),v=homeAt(W,q,e.t);if(u&&v&&u.b===v.b)return'same building'}return'from the street'}
/* because of this, that */
function chainHtml(W,e,L){const up=[];let c=e,g=0;const seen=new Set([e.id]);while(c&&g++<7){const i=(c.c||[]).find(z=>z&&W.E[z]&&!seen.has(z));if(!i)break;c=W.E[i];seen.add(i);up.push(c)}const dn=(e.fx||[]).map(i=>W.E[i]).filter(z=>z&&z.t<=L&&!seen.has(z.id)).sort((a,b)=>a.t-b.t).slice(0,9);let h='';if(up.length)h+=`<h3>How it came to this</h3><div class="chain">${up.reverse().map(z=>`<p>${a_('e'+z.id,Math.floor(z.t),'y')} ${capH(W,z)}${z.s&&!isOut(z,L)?' <em>Nobody knew.</em>':''}</p>`).join('')}</div>`;if(dn.length)h+=`<h3>What came of it</h3><div class="chain">${dn.map(z=>`<p>${a_('e'+z.id,Math.floor(z.t),'y')} ${capH(W,z)}${z.s&&!isOut(z,L)?' <em>Nobody knew.</em>':''}</p>`).join('')}</div>`;if(e.o&&W.O[e.o])h+=`<p class="via">${a_('o'+e.o,'Where the '+esc(curl(W.O[e.o].nm.replace(/^(a|an|the) /,'')))+' has been')}</p>`;return h}
/* ---------- a story that outlives its people ---------- */
/* the thing itself, at the top of its own page */
function sagaKit(W,s,L){const x=s.x,past=ty=>s.ev.map(i=>W.E[i]).find(e=>e.x.k===ty&&e.t<=L),yr_=e=>a_('e'+e.id,Math.floor(e.t));
  switch(s.fam){
    case'rhyme':return`<div class="kit rhy">${x.lines.map(l=>`<p>${a_('e'+l.e,esc(curl(l.n+l.tx)))} <small>${Math.floor(W.E[l.e].t)}</small></p>`).join('')}<p>${esc(cap(curl(x.out)))}.</p></div>`;
    case'proph':return`<div class="kit">${x.lines.map(l=>{const e=l.e&&W.E[l.e];return`<p>“${esc(curl(l.l))}.” <small>${e&&e.t<=L?yr_(e):!e&&L>W.EB[8]?'never':'not yet'}</small></p>`}).join('')}</div>`;
    case'cake':return past('left')?`<aside class="pencil">What was left out was ${esc(curl(x.left))}.</aside>`:'';
    case'joke':return past('cut')&&!past('whole')?`<aside class="pencil">The rest of it goes: ${esc(curl(jokeAt(W,s,L,1).replace(/_/g,'')))}</aside>`:'';
    case'same':{const D=s.ev.map(i=>W.E[i]).filter(e=>e.t<=L);return`<div class="kit"><div class="fs wide">${D.map(e=>`<a data-go="p${e.r.a}" href="#p${e.r.a}" title="${esc(nameAt(W,W.P[e.r.a],e.t))}, ${Math.floor(e.t)}">${face(W.P[e.r.a],e.t,'tface')}</a>`).join('')}</div><p>Everybody who has been ${esc(x.at)}.</p></div>`}
    case'slow':{const ang=(n,r_)=>{const q=n/60*Math.PI*2-Math.PI/2;return`x1="50" y1="50" x2="${(50+Math.cos(q)*r_).toFixed(1)}" y2="${(50+Math.sin(q)*r_).toFixed(1)}"`},m=x.dir==='slow'?-x.N:x.N;return`<div class="kit clk"><svg viewBox="0 0 100 100" width="104" height="104" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#f4ecd6" stroke="#4a4030" stroke-width="4"/>${Array.from({length:12},(_,i)=>{const q=i/12*Math.PI*2;return`<rect x="${(49+Math.sin(q)*38).toFixed(1)}" y="${(49-Math.cos(q)*38).toFixed(1)}" width="2" height="2" fill="#4a4030"/>`}).join('')}<line ${ang(50+m/12,22)} stroke="#2a241a" stroke-width="5"/><line ${ang(10,36)} stroke="#b0a68c" stroke-width="2"/><line ${ang((10+m+60)%60,36)} stroke="#2a241a" stroke-width="3"/></svg><p>The grey hand is the time. The black one is the time here.</p></div>`}
    case'marks':{const M=(x.M||[]).filter(m=>m[1]<=L).sort((a,b)=>b[2]-a[2]);if(!M.length)return'';const hi=Math.max(...M.map(m=>m[2]))+6,lo=Math.min(...M.map(m=>m[2]))-10,H=Math.max(200,M.length*21+30),Y=c=>(hi-c)/(hi-lo)*(H-20)+10;let last=-99;const P=M.map(m=>{const y=Y(m[2]);last=Math.max(y,last+19);return[m,y,last]});const H2=Math.max(H,last+14);return`<div class="kit post"><svg viewBox="0 0 330 ${H2.toFixed(0)}" width="330" height="${H2.toFixed(0)}"><rect x="8" y="0" width="38" height="${H2.toFixed(0)}" fill="#8a6a44"/><rect x="8" y="0" width="5" height="${H2.toFixed(0)}" fill="#a07e54"/><rect x="41" y="0" width="5" height="${H2.toFixed(0)}" fill="#6a4e30"/>${P.map(([m,y,z])=>`<path d="M18 ${y.toFixed(1)}H46L62 ${z.toFixed(1)}H68" fill="none" stroke="#2e2010" stroke-width="1.6"/><a data-go="p${m[0]}" href="#p${m[0]}"><text x="74" y="${(z+4.5).toFixed(1)}">${esc(nameAt(W,W.P[m[0]],m[1]+.5))}, ${m[1]}</text></a>`).join('')}</svg></div>`}
  }return''}
function sagaPage(W,id){const s=W.saga[id];if(!s)return null;const L=lim(),E=s.ev.map(i=>W.E[i]).filter(e=>e&&e.t<=L).sort((a,b)=>a.t-b.t);if(!E.length)return wrap('Not yet','hub','<p class="none">It hasn’t started yet.</p>','s'+id);const later=s.ev.length-E.length;let h=`<h1 class="ev">${esc(curl(s.title))}</h1><p class="evd">${Math.floor(E[0].t)}${E.length>1?' to '+Math.floor(E[E.length-1].t):''} · ${E.length} turns so far${later&&!AHEAD?', and it isn’t over':''}</p>${sagaKit(W,s,L)}`;
  let last=0;const us_=new Set();for(const e of E){const gap=e.t-last;if(last&&gap>18)h+=`<div class="gap">${Math.round(gap)} years</div>`;last=e.t;const Q=[];for(const k in e.r){const v=e.r[k];if(!Array.isArray(v)&&W.P[v]&&!Q.includes(W.P[v]))Q.push(W.P[v])}const a=W.P[e.r.a]||Q[0];const k=a&&roleKeys(e,a.id).find(k=>linesFor(e,k).length);const say=a&&k?inWords(W,a,e,{k,used:us_}):'';const m=med(W,e.t);h+=`<div class="turn${e.s&&!isOut(e,L)?' sec':''}"><span class="y">${a_('e'+e.id,Math.floor(e.t))}</span><div class="fs">${Q.slice(0,3).map(q=>`<a data-go="p${q.id}" href="#p${q.id}">${face(q,e.t,'tface')}</a>`).join('')}</div><div><p>${capH(W,e)}${e.s?isOut(e,L)?` <em>It came out in ${Math.floor(e.pub)}.</em>`:' <em>Nobody knew.</em>':''}</p>${say?`<p class="say" style="${'vts12kghwe'.includes(m)?handOf(a,m):''}">${penned(say,m,a)}</p>`:''}</div></div>`}
  const O=(s.obs||[]).map(i=>W.O[i]).filter(Boolean);if(O.length)h+=`<h3>Things</h3><p>${O.slice(0,6).map(o=>a_('o'+o.id,esc(curl(o.nm)))).join(', ')}</p>`;return wrap(s.title,'hub',`<div class="doc hubdoc">${h}</div>`,'s'+id)}
/* what somebody in this valley cannot know: it is from the valley before */
const relicNote=o=>{const q=o&&o.x&&o.x.real;return q?`<aside class="pencil">It was ${esc(curl(q.was))}${q.who?', '+esc(q.who)+'’s':''}, ${q.t}. The place was called ${esc(q.town)} then. It was this one.${G&&G.prev&&G.prev.town===q.town&&q.t>G.prev.born?` <a href="${linkTo(G.prev,q.t,'n'+q.t)}">Go back and look</a>`:''}</aside>`:''};
/* ---------- a thing, and whose hands ---------- */
const HOWW={wall:'put in the wall',inherited:'came to them when somebody died','left behind':'left behind in an empty room',stolen:'took it',found:'found it',made:'new',lost:'lost it'};
function thingPage(W,id){const o=W.O[id];if(!o)return null;const L=lim();const C=o.ch.filter(c=>c[0]<=L);let h=`<h1 class="ev">${esc(cap(curl(o.nm)))}</h1><p class="evd">${o.by&&W.P[o.by]?`Made by ${pl(W.P[o.by],o.t)}, ${Math.floor(o.t)}`:`First heard of in ${Math.floor(o.t)}`}</p><div class="chain big">`;let last=o.t;for(const[t,p,how,ei,lot,g]of C){const gp=t-last;if(gp>25)h+=`<div class="gap">${Math.round(gp)} years</div>`;last=t;const q=p&&W.P[p];h+=`<p>${q?face(q,t,'tface'):'<span class="tface nof"></span>'}<span class="y">${ei&&W.E[ei]?a_('e'+ei,Math.floor(t)):Math.floor(t)}</span> <span>${q?pl(q,t)+': ':lot>=0&&!q?(W.lots[lot]?a_('l'+lot,'the ground')+': ':''):g&&W.G[g]?a_('g'+g,esc(curl(orgName(W,W.G[g],t))))+': ':''}${esc(curl(HOWW[how]||how||''))}</span>${ei&&W.E[ei]&&W.E[ei].t<=L&&!/^(died)$/.test(W.E[ei].ty)?`<small class="ob">${capH(W,W.E[ei])}</small>`:''}</p>`}
  h+='</div>'+relicNote(o);const cur=C[C.length-1];if(cur)h+=`<p class="kn">${o.gone&&o.gone<=L?'It is gone.':cur[1]&&W.P[cur[1]]&&W.P[cur[1]].d>L?`${pl(W.P[cur[1]],L)} has it now.`:cur[4]>=0&&!cur[1]?'It is still there.':''}</p>`;return wrap(cap(o.nm),'hub',`<div class="doc hubdoc">${h}</div>`,'o'+id)}
/* ---------- a building, and the ground it is on ---------- */
/* what was there before, and how it came to go */
const wasHere=(W,b)=>W.lots[b.lot].st.map(i=>W.B[i]).filter(q=>q!==b&&q.y1<=b.y0+.01).sort((x,y)=>y.y1-x.y1)[0];
function putUp(W,b){const q=wasHere(W,b);if(!q||b.y0-q.y1>40)return'';const n=a_('b'+q.id,esc(curl(bname(W,q,q.y1-.1))));return q.why==='fire'?`, after ${n} burned`:q.why==='fell down'?`, after ${n} fell down`:`, where ${n} had been`}
const cameDown=b=>({fire:'Burned down','fell down':'Fell down'}[b.why]||'Came down')+` in ${Math.floor(b.y1)}`+(/^to /.test(b.why||'')?', '+esc(curl(b.why)):'')+'.';
function placePage(W,bid){const b=W.B[bid];if(!b)return null;const L=lim(),t=Math.min(L,b.y1-.1);if(b.y0>L)return wrap('Not yet','hub','<p class="none">Nothing there yet.</p>','b'+bid);let h=`<h1 class="ev">${esc(cap(curl(bname(W,b,t))))}</h1><p class="evd">Put up in ${Math.floor(b.y0)}${putUp(W,b)}. ${b.y1<=L?cameDown(b):`${b.fl} floor${b.fl>1?'s':''}.`}${b.org&&W.G[b.org]?' '+a_('g'+b.org,esc(curl(orgName(W,W.G[b.org],t))))+'.':''}</p>`;
  const now=b.us.map(i=>W.U[i]).sort((x,y)=>y.f-x.f||x.c-y.c);const live=b.y1>L;if(now.length){const rows=[];let n=0;for(const u of now){const A=live?u.occ.filter(o=>o[1]<=L&&o[2]>L).map(o=>W.P[o[0]]):[];const ever=new Set(u.occ.filter(o=>o[1]<=L).map(o=>o[0])).size;if(live?A.length:ever){n++;if(!live){const Q=u.occ.slice(-14).map(o=>[W.P[o[0]],o]);if(rows.length<40)rows.push(`<p><span class="y">${b.fl>1?(u.f?ORD(u.f+1):'street'):''}</span> ${Q.map(([q,o])=>pl(q,o[2]-.1)).join(', ')}${u.occ.length>14?` <small>and ${u.occ.length-14} before them</small>`:''}</p>`);continue}if(rows.length<60)rows.push(`<p><span class="y">${b.fl>1?(u.f?ORD(u.f+1):'street'):''}</span> ${A.length?A.slice(0,6).map(q=>pl(q,L).replace(/>([^<]+)</,(x,s)=>'>'+(A.length>2?s.split(' ')[0]:s)+'<')).join(', '):'<i>empty</i>'} ${ever-A.length>0?`<small>(${ever-A.length} before${live?' them':''})</small>`:''}</p>`)}}if(rows.length)h+=`<h3>${live?'Who lives here':'Who lived here'}</h3><div class="occ">${rows.join('')}</div>`}
  if(live&&'345mygzwe'.includes(med(W,L))&&b.us.length>3){const C=chatOf(W,b,L-1.2,L).slice(-16);if(C.length>2)h+=`<h3>${'345'.includes(med(W,L))?'The board by the mailboxes':'Building chat'}</h3><div class="chat">${C.map(z=>`<div class="bub">${face(z.q,z.t,'av s')}<div><small>${pl(z.q,z.t)}</small><p>${html(curl(z.tx))}</p></div></div>`).join('')}</div>`}
  return wrap(cap(bname(W,b,t)),'hub',`<div class="doc hubdoc">${h}${groundHtml(W,b.lot,L,bid)}</div>`,'b'+bid)}
function groundHtml(W,lot,L,bid){const l=W.lots[lot];if(!l)return'';const S=l.st.map(i=>W.B[i]).filter(q=>q&&q.y0<=L).sort((a,b)=>b.y0-a.y0);let h=`<h3>This piece of ground</h3><div class="strata">`;for(const q of S){const E=W.E.length&&l.ev?l.ev.map(i=>W.E[i]).filter(e=>e&&e.b===q.id&&e.t<=L&&(e.w||0)>=3&&!/^(born|died|left|arrived|wed|quarrel)$/.test(e.ty)).slice(0,3):[];h+=`<div class="str${q.id===bid?' on':''}"><span class="y">${Math.floor(q.y0)}</span><div>${a_('b'+q.id,esc(cap(curl(bname(W,q,Math.min(L,q.y1-.1))))))}${E.map(e=>`<p>${a_('e'+e.id,Math.floor(e.t),'y')} ${capH(W,e)}</p>`).join('')}</div></div>`}
  /* what is still down there */
  const D=[];for(const o of W.O){if(!o)continue;let at=null;for(const c of o.ch){if(c[0]>L)break;at=c}if(at&&at[4]===lot&&!at[1]&&/buri|hid|wall|under|floor|ground|dropped|lost|well|hearth|chimney|plaster|bottom/.test(at[2]||''))D.push([o,at])}if(D.length)h+=`<div class="str under"><span class="y">under</span><div>${D.slice(0,9).map(([o,c])=>`<p>${a_('o'+o.id,esc(curl(o.nm)))}, ${esc(curl(c[2]))} in ${Math.floor(c[0])}</p>`).join('')}</div></div>`;
  h+=`<div class="str forest"><span class="y"></span><div>forest</div></div></div>`;return h}
function lotPage(W,lot){const l=W.lots[lot];if(!l)return null;return wrap('A piece of ground','hub',`<div class="doc hubdoc"><h1 class="ev">A piece of ground</h1>${groundHtml(W,lot,lim(),0)}</div>`,'l'+lot)}
/* ---------- a shop, a church, a works ---------- */
function orgPage(W,id){const g=W.G[id];if(!g)return null;const L=lim();if(g.t>L)return wrap('Not yet','hub','<p class="none">Not open yet.</p>','g'+id);const t=Math.min(L,(g.end||1e9)-.1);let h=`<h1 class="ev">${esc(cap(curl(orgName(W,g,t))))}</h1><p class="evd">Since ${Math.floor(g.t)}${g.end&&g.end<=L?', until '+Math.floor(g.end):''}.</p>`;const H=g.heads.filter(x=>x[1]<=L);h+=`<h3>Who has run it</h3><div class="chain big">${H.map(x=>{const q=W.P[x[0]];return q?`<p>${face(q,x[1]+.5,'tface')}<span class="y">${Math.floor(x[1])}</span> ${pl(q,x[1])}</p>`:''}).join('')}</div>`;
  const nms=[];for(let y=Math.ceil(g.t);y<t;y+=12){const n=orgName(W,g,y);if(!nms.length||nms[nms.length-1][1]!==n)nms.push([y,n])}if(nms.length>1)h+=`<h3>What it said over the door</h3><div class="signs">${nms.map(([y,n])=>`<p><span class="y">${y}</span> ${esc(curl(n))}</p>`).join('')}</div>`;
  const st=staffAt(W,id,t);if(st.length)h+=`<h3>${g.end&&g.end<=L?'Who worked there':'Who works there'}</h3><p>${st.slice(0,40).map(q=>pl(q,t)).join(', ')}${st.length>40?`, and ${st.length-40} more`:''}</p>`;const E=(g.ev||[]).map(i=>W.E[i]).filter(e=>e&&e.t<=L);if(E.length)h+=`<h3>What happened there</h3><div class="chain">${E.slice(-24).map(e=>`<p>${a_('e'+e.id,Math.floor(e.t),'y')} ${capH(W,e)}</p>`).join('')}</div>`;return wrap(cap(orgName(W,g,t)),'hub',`<div class="doc hubdoc">${h}</div>`,'g'+id)}
/* ---------- the paper, or whatever there was instead ---------- */
const pressName=(W,t)=>{const g=W.org.press;return g&&g.t<=t&&can(W,t)>=TECH.press?cap(orgName(W,g,t)):'The '+(townName(W,t)||'Valley')+' Intelligencer'};
BANK(`
=n.ad
inn t>AT {shop}, good Beds, dry Stabling, and a Landlord who does not repeat what he hears.
inn s>{shop}. Wholesome Dinners. No Singing after Eleven.
any t>TO BE SOLD, a Horse, sound in Wind, of decided Opinions. Enquire at {inn}.
any t>LOST, between the Bridge and the Church, a Shoe. The Owner has the other.
any t>RUN AWAY from his Wife, a tall Man with a small Hat. She asks that he be kept.
any t>Mr. {x.q} continues to draw Teeth, and is sorry about Thursday.
any s>DR. PELL'S NERVE TONIC. For Lowness, Wind, Regret, and Coal Dust.
any s>WANTED, a Girl who can cook, sew, and keep from remarking.
any s>PIANO LESSONS. Patience supplied.
any s>LOST, a grey Cat. Answers to nothing. Much missed.
any s>CORSETS that BEND when YOU do.
any 1>SHOES RESOLED WHILE YOU WAIT. WE ALSO WAIT.
any 1>ROOM TO LET. Window. Gentleman preferred, or quiet.
any 1>LEARN SAXOPHONE BY MAIL. Your neighbors will ask for our address.
any 2>CARPET! CARPET! CARPET! WE HAVE TOO MUCH CARPET!
any 2>MAN WITH VAN. No questions. One question: is there an elevator?
any 2>LOST PARAKEET. Says "{x.q}." Please do not teach it anything else.
any 2>SINGLES DANCE, Thurs. Folding chairs. Hope.
any 345>COMPUTER REPAIR. We turn it off and then on again so you don't have to.
any 345>FREE COUCH. It's outside. It has always been outside.
shop ts>{shop}: Goods new come up the River. {boss} begs to say there is no Credit, and will be found to give it.
shop s12>{shop}. {boss}, Prop. If we haven't got it, sit down.
shop 2345>{shop}. Going out of business since {y=1971}.
bakery ts>{bakery}: fresh Bread daily. Yesterday's at Half. The Day before's, to Builders.
bakery 12345>{bakery}. The line is part of it.
=n.fix
any CORRECTION. We said last week that {b} was [dead|married|from the coast]. {b.He} has been in to tell us otherwise, at length.
any CORRECTION. The cow in Tuesday's account was not at fault.
any CORRECTION. A line was dropped from the minutes of the Council. It was "No."
any The Editor regrets the word "allegedly," which was meant for the other story.
any CORRECTION. The man pictured was not {b}. {b} would like to know who it was. So would we.
=n.ed
any To the Editor: [I have lived on this street for thirty years|I am not one to complain|With respect], and [nobody has yet said who is responsible for the bench|the bell is four minutes slow and so, I believe, are you|I should like the noise to stop, or else to be explained]. Yours, {b}.
any To the Editor: Who is the man under the apple tree? My mother asked you in {y-31}, and was told that you would look into it. Yours, {b}.
any To the Editor: I see that you have spelled my name three ways in one column. I should like to keep the second. {b.full}.
any To the Editor: There used to be more [birds|hats|manners]. {b}.
`);
function yearPage(W,y){const L=lim();y=Math.min(y,Math.floor(L));const ids=(W.EY.get(y)||[]).filter(i=>W.E[i]&&W.E[i].t<=L);const c=eraC(W,y+.5),m=med(W,y+.5),E=ids.map(i=>W.E[i]).filter(e=>!e.s).sort((a,b)=>a.t-b.t);const nav=`<div class="ynav">${a_('n'+(y-1),'◂ '+(y-1))}<b>${y}</b>${y+1<=L?a_('n'+(y+1),(y+1)+' ▸'):'<span></span>'}</div>`;const r=mk(hx(W.seed,y,401));
  const hasPress=can(W,y+1)>=TECH.press&&W.org.press&&W.org.press.t<=y+1&&!'kxh'.includes(c)&&y<W.EB[7];
  if(c==='f'&&y<W.EB[1])return wrap(String(y),'hub',nav+forestYear(W,y),'n'+y);if(y>=W.EB[7]&&!E.some(e=>e.ty!=='wild')||c==='f')return wrap(String(y),'hub',nav+(typeof wildYear==='function'?wildYear(W,y):forestYear(W,y)),'n'+y);
  if(!hasPress)return wrap(`${y}`,'hub',nav+parishYear(W,y,E,c,r),'n'+y);
  const pn=pressName(W,y+.5),used=new Set();const N=E.filter(e=>linesFor(e,'n').length).map(e=>[e,(e.w||1)+(BIGEV.has(e.ty)||e.ty==='pub'?8:0)+(e.sg!==undefined?2:0)+h1(e.id,402)*1.5]).sort((a,b)=>b[1]-a[1]);const say=(e,k='n')=>speak({W,e,me:null,t:e.t,m,r:mk(hx(e.id,403)),said:new Set(),fullnames:1,used},k,used);
  const big=N.filter(z=>!/^(born|died|wed|arrived|left)$/.test(z[0].ty)).slice(0,8).map(z=>z[0]),died=E.filter(e=>e.ty==='died').slice(0,40),wed_=E.filter(e=>e.ty==='wed').slice(0,10),born=E.filter(e=>e.ty==='born').slice(0,12);
  const lead=big[0];const head=e=>{const s=plain(capt(W,e)).replace(/\.$/,'');return esc(curl(s.length>72?s.slice(0,s.lastIndexOf(' ',70))+' …':s))};const wit=e=>{const A=peopleAt(W,e.t,p=>e.t-p.b>16&&!p.cam);for(let i=0;i<14&&A.length;i++){const q=A[hx(e.id,i,5)%A.length];const k=myRole(W,q,e);if(k==='w'||k==='a'||k==='b'){const s=inWords(W,q,e,{k,used});if(s)return`<p class="wit">“${html(curl(s))}” said ${pl(q,e.t)}.</p>`}}return''};
  const obit=died.map(e=>[W.P[e.r.a],e]).sort((a,b)=>starAt(W,b[0],y+1)-starAt(W,a[0],y+1));const art=(e,i)=>{const s=say(e);return s?`<article class="${i?'':'lead'}"><h2>${head(e)}</h2><p>${html(curl(s))}</p>${i<4?wit(e):''}<p class="more">${a_('e'+e.id,'Every version')}</p></article>`:''};
  const ad=()=>{const S=W.G.filter(g=>g&&g.t<=y&&(!g.end||g.end>y)&&/shop|inn|bakery/.test(g.k));const g=S.length&&r()<.5?r.k(S):null;const A=peopleAt(W,y+.5,p=>y-p.b>20);const e={id:0,ty:'n.ad',t:y+.5,r:{},x:{q:A.length?r.k(A).l||'Pell':'Pell'},c:[],fx:[],s:0,g:g?g.id:0};const k=g?(g.k==='bakery'?'bakery':g.k==='inn'?'inn':'shop'):'any';const x={W,e,me:null,t:y+.5,m,r,said:new Set(),used,fullnames:1};const l=choose(linesFor(e,k).filter(z=>!used.has(z)),x,used);if(!l)return'';const h=g?orgHeadAt(W,g,y+.5):null;return`<div class="ad">${html(curl(fill(l.tx.replace('{boss}',h?lk('p'+h.id,nameAt(W,h,y+.5)):'The Proprietor'),x)))}</div>`};
  const sm=(k)=>{const A=peopleAt(W,y+.5,p=>y-p.b>30&&!p.cam);if(!A.length)return'';const b=r.k(A);const e={id:0,ty:k,t:y+.5,r:{b:b.id},x:{},c:[],fx:[],s:0};const x={W,e,me:null,t:y+.5,m,r,said:new Set(),used,fullnames:1};const l=choose(linesFor(e,'any'),x,used);return l?`<p>${html(curl(fill(l.tx,x)))}</p>`:''};
  const old=(W.EY.get(y-50)||[]).map(i=>W.E[i]).filter(e=>e&&!e.s&&(e.w||0)>2&&!/^(born|died)$/.test(e.ty)).sort((a,b)=>(b.w||0)-(a.w||0))[0];const P_=peopleAt(W,Math.min(y+.99,L));
  const col=[];big.slice(1,7).forEach((e,i)=>{col.push(art(e,i+1));if(i%2===1)col.push(ad())});col.push(`<article><h3>${'ts'.includes(c)?'To the Editor':'Letters'}</h3>${sm('n.ed')}</article>`);if(r()<.5)col.push(`<article>${sm('n.fix')}</article>`);if(old)col.push(`<article><h3>Fifty Years Ago</h3><p>${capH(W,old)} ${a_('e'+old.id,'more')}</p></article>`);col.push(ad());
  const dth=obit.length?`<article><h3>Deaths</h3>${obit.slice(0,9).map(([q,e],i)=>`<p>${i<2&&starAt(W,q,y+1)>4?face(q,e.t,'oface'):''}<b>${pl(q,e.t)}</b>, ${Math.floor(e.t-q.b)}. ${html(curl(obitLine(W,q,e.t)))}</p>`).join('')}${obit.length>9?`<p>And ${obit.length-9} more.</p>`:''}</article>`:'';const mar=wed_.length?`<article><h3>Married</h3><p>${wed_.map(e=>`${pl(W.P[e.r.a],e.t-.1)} and ${pl(W.P[e.r.b],e.t-.1)}`).join('; ')}.</p></article>`:'';const bor=born.length?`<article><h3>Born</h3><p>${born.map(e=>`${pl(W.P[e.r.a],e.t+.1)}`).join(', ')}.</p></article>`:'';
  return wrap(`${pn}, ${y}`,'hub',nav+`<div class="doc np np-${m}"><header><h1>${esc(curl(pn))}</h1><div class="nl"><span>${{t:'Price, a Penny, or an Egg',s:'ONE CENT',1:'THREE CENTS',2:'15¢',3:'35¢',4:'online, mostly',5:'free',m:'You have 2 articles left',y:'© '+corpOf(W,y)}[m]||'Free'}</span><span>${{thaw:'Thawing',snow:'Snow',heat:'Hot',rain:'Rain',bloom:'The apple tree is out',leaf:'Leaves down',frost:'Hard frost',fog:'Fog',wind:'Wind',dry:'No rain',storm:'Storms',clear:'Clear',grey:'Overcast'}[weatherAt(W,y+h1(y,4))]}. Population ${P_.length.toLocaleString('en-US')}</span><span>The year ${y}</span></div></header>${lead?art(lead,0):''}<div class="cols">${col.join('')}${dth}${mar}${bor}</div></div>`,'n'+y)}
function obitLine(W,q,t){const o=[];const j=q.jobs.length?q.jobs.slice().sort((a,b)=>((b[2]||t)-b[1])-((a[2]||t)-a[1]))[0][0]:'';if(j&&t-q.b>18)o.push(cap(j)+'.');if(q.cause)o.push(cap(q.cause)+'.');const B=q.ev.map(i=>W.E[i]).filter(e=>e&&!e.s&&e.t<t-.5&&!/^(born|died|wed|arrived|left|quarrel|housepass|ill)$/.test(e.ty)&&(e.w||0)>=2&&(e.r.a===q.id)).sort((a,b)=>(b.w||0)-(a.w||0))[0];if(B)o.push(capt(W,B,{full:0}).replace(/\.$/,'')+` (${Math.floor(B.t)}).`);const n=q.ch.map(i=>W.P[i]).filter(z=>z.d>t).length;if(n&&h1(q.id,7)<.5)o.push(`Leaves ${numw(n)} child${n>1?'ren':''}.`);return o.join(' ')}
/* before there was a press, the parson; after it, whoever is left */
function parishYear(W,y,E,c,r){const late=y>=W.EB[7];const h=W.org.church&&orgHeadAt(W,W.org.church,y+.5);const L=(t,A)=>A.length?`<h3>${t}</h3>${A.join('')}`:'';const N=(q,t)=>lk('p'+q.id,nameAt(W,q,t));const m=c==='v'?'v':c==='t'?'t':late?'k':'t';const ln=(t,s)=>`<p><span class="d">${late?fdate(t,'md'):MON[ymd(t)[1]].slice(0,3)+'. '+ymd(t)[2]}</span> <span>${late?html(curl(s)):penned(s,m,h||W.P[1])}</span></p>`;const A=E.filter(e=>!/^(quarrel|arrived|left)$/.test(e.ty)||1);const bp=E.filter(e=>e.ty==='born').map(e=>ln(e.t,`${N(W.P[e.r.a],e.t+.1)}, of ${W.P[e.r.ma]?N(W.P[e.r.ma],e.t):'no one'}${e.r.pa&&W.P[e.r.pa]?' and '+N(W.P[e.r.pa],e.t):''}`));const mr_=E.filter(e=>e.ty==='wed').map(e=>ln(e.t,`${N(W.P[e.r.a],e.t-.1)} and ${N(W.P[e.r.b],e.t-.1)}`));const bu=E.filter(e=>e.ty==='died').map(e=>ln(e.t,`${N(W.P[e.r.a],e.t)}, ${e.x.cause||W.P[e.r.a].cause||''}, aged ${Math.floor(e.t-W.P[e.r.a].b)}`));const ot=A.filter(e=>!/^(born|died|wed)$/.test(e.ty)&&(e.w||0)>=(late?1:2)).slice(0,18).map(e=>`<p><span class="d">${late?fdate(e.t,'md'):MON[ymd(e.t)[1]].slice(0,3)+'. '+ymd(e.t)[2]}</span> <span>${late?capH(W,e):penned(capt(W,e),m,h||W.P[1])} ${a_('e'+e.id,'more')}</span></p>`);
  return`<div class="doc book b-${late?'k':'v'} reg" style="${h&&!late?handOf(h,m):''}"><div class="fly">${late?`What people said about ${y}, afterward. Nobody was printing anything.`:`${y}. ${h?`Kept by ${esc(nameAt(W,h,y+.5))}, parson.`:'Kept by whoever had the book.'}`}</div>${L(late?'Born':'Baptised',bp)}${L('Married',mr_)}${L('Buried',bu)}${L(late?'The rest':'Remembered this year',ot)}${!E.length?'<p class="none">Nothing to set down.</p>':''}</div>`}
let forestYear=function(W,y){return`<div class="doc wild"><h1>${y}</h1><p>No one was here to write anything down.</p></div>`}
/* ---------- the churchyard ---------- */
BANK(`
=stone
any v>HERE LYETH {x.N}. {x.b}–{x.d}. {me.He} PAID WHAT {me.he} OWED.
any v>{x.N}. AGED {x.a}. GOD KNOWES THE REST.
any v>{x.N} IS UNDER THIS STONE, AND WAS SELDOM SO QUIET.
any t>Sacred to {x.N}, who departed {x.d}, aged {x.a}. Reader, go home. It is getting dark, and they are keeping Supper.
any t>{x.N}, {x.b}–{x.d}. As I am, so you will be. There is no Hurry.
any t>{x.N}. {me.He} was a tender Parent, a steady Neighbor, and could not sing.
any s>{x.N}. {x.b}–{x.d}. GONE ON AHEAD.
any s>{x.N}. NOT LOST, ONLY LATE.
any s>In memory of {x.N}, {x.d}. The Lamp is left lit.
any 1>{x.N} {x.b}–{x.d}. {me.He} TOLD IT BETTER.
any 1>{x.N}. HOME.
any 2>{x.N} {x.b}–{x.d}. I TOLD YOU I WASN'T FEELING WELL.
any 2>{x.N}. {x.b}–{x.d}. {x.J}. WORLD'S BEST {me.mam}.
any 345>{x.N}. {x.b}–{x.d}. {me.He} always stayed for the credits.
any 345>{x.N}. Loved. (You know who you are.)
any m>{x.N} {x.b}–{x.d}. scan here. [the link is broken]
any m>{x.N}. {me.he} did not have five minutes but {me.he} gave it to you anyway
any y>{x.N} · {x.b}–{x.d} · THIS PLOT IS PREPAID UNTIL {x.p}
any y>{x.N}. DO NOT RESTORE.
any k>{x.N}. {x.a}. WE DID THIS PROPERLY.
any k>{x.N}. HAD GOOD HANDS.
any g>{x.N}. Under the [quince|pear|walnut]. Help yourself.
any w>{x.N}. {x.b}–{x.d}. Rope's still on the cleat.
any z>{x.N}. {x.b}–{x.d}. I am looking after it.
any e>{x.N}. Had enough, and gave the rest away.
any h>{x.N}. The bench is for you, not for {me.him}.
any v>{x.N}. HEE SAID IT WOULD RAINE.
any v>HERE BE {x.N}. {x.b}–{x.d}. TREAD SOFT. HEE COMPLAYNETH.
any v>{x.N}. DYED {x.d}. THE BREAD WAS IN THE OVEN.
any t>{x.N}, aged {x.a}. {me.He} owed no Man, and mentioned it.
any t>In Memory of {x.N}, for whom the Bell was rung {x.a} Times, and the Ringer paid for {x.a}.
any t>{x.N}, {x.b}–{x.d}. Here at last is {me.his} Share of the Ground.
any t>{x.N}. A plain Man's Stone, by {me.his} own Order, and cheaper than the other.
any s>{x.N}. {x.b}–{x.d}. {me.He} WAS WAITING FOR THE KETTLE.
any s>{x.N}. ASLEEP. DO NOT KNOCK.
any s>{x.N}, {x.b}–{x.d}. {me.His} Hands are Folded, for Once.
any s>{x.N}. AT HOME, AFTER FOUR.
any s>{x.N}. {x.b}–{x.d}. THE STAIRS ARE BEHIND {me.him}.
any 1>{x.N}. {x.J}. OFF DUTY.
any 1>{x.N} {x.b}–{x.d}. SAVE ME A SEAT.
any 1>{x.N}. {me.He} OWES NOBODY A NICKEL.
any 2>{x.N} {x.b}–{x.d}. ASK ME ABOUT MY GRANDCHILDREN.
any 2>{x.N}. {x.b}–{x.d}. IT WAS LIKE THAT WHEN I GOT HERE.
any 2>{x.N}. {x.J}. {me.He} LET THE PHONE RING.
any 345>{x.N} {x.b}–{x.d}. brb
any 345>{x.N}. The good chair is still {me.his}.
any m>{x.N}. {x.b}–{x.d}. muted, not blocked
any m>{x.N} · typing...
any y>{x.N}. LAST SEEN: {x.d}. STATUS: SEEN.
any y>{x.N} · ALL RIGHTS RETURNED
any k>{x.N}. KEPT THE FIRE.
any k>{x.N}. {x.a}. WOULD HAVE LIKED THIS SPOT.
any gwezh>{x.N}. Still on the committee.
kid vts>{x.N}. {x.a}. Lent.
kid {x.N}. Aged {x.a}. Look where you're walking, please. This one is small.
`);
/* the stone says what they were known for, when they were known for something */
BANK(`
=stone.of
saved [WENT IN AFTER {q.cap} AND CAME OUT WITH {q.himc}.|{q.cap} LIVED. THAT WAS {me.his} DOING.|WAS STANDING IN THE RIGHT PLACE. {q.cap} WILL TELL YOU.|DID NOT STOP TO TAKE OFF {me.his} COAT.]
contest [FIRST PRIZE. IT WAS NOT CLOSE.|FIRST PRIZE, TWICE. ONCE IS DISPUTED.|BEAT {q.cap}.|CHAMPION. ASK ANYONE. ASK {me.him}.]
opened {x.sh}. CLOSED.
madeart MADE “{x.nmc}.”
found FOUND IT.
quarrel [{me.He} WAS RIGHT ABOUT {x.tp}.|NOT SPEAKING TO {q.cap}.|{x.tp}: UNRESOLVED.]
camehome CAME BACK.
fromwar CAME BACK FROM IT, MOSTLY.
deer SAW THE DEER.
keep KEPT IT UP, AS ASKED.
keepfirst STARTED IT. SEE THE OTHERS.
heropublic {me.He} SAID IT WASN'T LIKE THAT.
first HAD THE FIRST {x.wc}.
novel THE END.
refused ASKED, ONCE.
taught {me.His} PUPILS PAID FOR THIS.
vow DID WHAT {me.he} SAID.
metsam “SEE YOU LATER,” THE MAN SAID.
cleared IT WASN'T {me.him}.
holdout DID NOT SELL.
feudtruce SHOOK HANDS, {x.y}.
monument THE OTHER ONE IS BIGGER.
birdcame SURVIVED BY THE PARROT.
bet [WON THE BET.|{q.cap} STILL OWES {me.him}.]
`);
function epitaph(W,p){{const S_=p.ev.map(i=>W.E[i]).filter(e=>e&&!e.s&&e.r.a===p.id&&TX['stone.of'][e.ty]&&e.t<p.d).map(e=>[e,(e.w||1)+(e.sg!==undefined?3:0)+(e.ty==='quarrel'?-1.5:0)]).sort((a,b)=>b[1]-a[1]);if(S_.length&&h1(p.id,412)<.62&&p.d-p.b>15){const e=S_[0][0],q=e.r.b&&W.P[e.r.b];if(q||!/^[^\[]*\{q\./.test(TX['stone.of'][e.ty][0].tx)){const t=p.d-.05,N=nameAt(W,p,t).toUpperCase();const v=TX['stone.of'][e.ty][0].tx.replace(/\[([^\]]*)\]/g,(_,a)=>{const A=a.split('|').filter(z=>q||!/q\./.test(z));return A[hx(p.id,414)%A.length]}).replace('{q.cap}',q?nameAt(W,q,e.t).toUpperCase():'').replace('{q.himc}',q&&q.g==='f'?'HER':'HIM').replace('{x.nmc}',(e.x.nm||'IT').toUpperCase()).replace('{x.sh}',(e.g&&W.G[e.g]?orgName(W,W.G[e.g],e.t):'THE SHOP').toUpperCase()).replace('{x.tp}',(TOPN[e.x.topic]||'IT').toUpperCase()).replace('{x.wc}',String(e.x.what||'ONE').toUpperCase()).replace('{x.y}',Math.floor(e.t)).replace(/\{me\.(\w+)\}/g,(_,f)=>(PR[f]?PR[f][PGN(p)]:'').toUpperCase());return`${N}. ${Math.floor(p.b)}–${Math.floor(p.d)}. ${v}`}}}const r=mk(hx(p.id,411)),t=p.d+.1,m=med(W,Math.min(t,W.EB[7]+40));const a=Math.floor(p.d-p.b);const e={id:0,ty:'stone',t,r:{},x:{N:nameAt(W,p,p.d-.05).toUpperCase(),b:Math.floor(p.b),d:Math.floor(p.d),a,J:(jobAt(p,p.d-2)||'').toUpperCase()||'NEIGHBOR',p:Math.floor(p.d)+7},c:[],fx:[],s:0};const x={W,e,me:p,t:p.d-.1,m:m==='f'?'k':m,r,said:new Set()};const l=choose(linesFor(e,a<13?'kid':'any').filter(l=>!(/mam\}/.test(l.tx)&&!kidsAt(W,p,p.d).length)),x);if(!l)return e.x.N;const z=tidy(fillIn(l.tx,x));return/[a-z]/.test(l.tx.replace(/\{[^}]*\}/g,''))?z:z.toUpperCase()}
function yardPage(W,sub){const L=lim();const A=W.P.filter(p=>p&&!p.out&&p.d<=L&&p.homes.length&&!leftFor(p)&&p.d<W.EB[8]);const cen=Math.floor(Math.min(L,W.EB[7]+30)/50)*50;const c0=sub?+sub:cen;const S=A.filter(p=>p.d>=c0&&p.d<c0+50).sort((a,b)=>starAt(W,b,b.d)-starAt(W,a,a.d));const show=S.slice(0,60).sort((a,b)=>a.d-b.d);const ys=[];for(let y=Math.floor(W.EB[1]/50)*50;y<=cen;y+=50)if(A.some(p=>p.d>=y&&p.d<y+50))ys.push(y);return wrap('The churchyard','hub',`<div class="doc yard"><h1>The churchyard</h1><div class="ynav yy">${ys.map(y=>y===c0?`<b>${y}</b>`:a_('yard.'+y,y)).join('')}</div><div class="stones">${show.map(p=>{const m=med(W,p.d);return`<a class="stone g-${m}" data-go="p${p.id}.life" href="#p${p.id}">${esc(curl(plain(epitaph(W,p))))}</a>`}).join('')}</div>${S.length>60?`<p class="kn">And ${S.length-60} more in these fifty years, without much of a stone.</p>`:''}</div>`,'yard.'+c0)}
/* ---------- the apple tree ---------- */
function treePage(W){const L=lim(),B=W.bark.filter(b=>b.t<=L);const S=(W.sams||[]).filter(p=>p.arr<=L);const age=Math.floor(appleAge(L));const in_=(q,t)=>esc(q.f[0]+(nmAt(W,q,t)[1]||' ')[0].trim());return wrap('The apple tree','hub',`<div class="doc treep"><h1>The apple tree</h1><p>${age>0?`${age} years old, as far as anyone can tell.`:'Not yet.'} ${S.length?`There is nearly always somebody called Sam underneath it. ${a_('sam','His notebook')} is in the fork, in a tin.`:''}</p><h3>Cut into the bark</h3><div class="bark">${B.slice(-90).map(b=>{const a=W.P[b.a],c=b.b&&W.P[b.b];return a?`<a data-go="${b.e?'e'+b.e:'p'+a.id}" href="#" title="${esc(nameAt(W,a,b.t))}${c?' and '+esc(nameAt(W,c,b.t)):''}, ${Math.floor(b.t)}" style="--r:${(h1(b.a,b.t|0)*16-8).toFixed(0)}deg;--z:${(.8+h1(b.a,3)*.5).toFixed(2)}em">${in_(a,b.t)}${c?(b.k==='pined'?' ? ':' + ')+in_(c,b.t):''}${h1(b.a,9)<.3?' '+Math.floor(b.t):''}</a>`:''}).join(' ')}</div><h3>Who has sat there</h3><p>${S.map(p=>pl(p,p.arr+1)+' <small>('+Math.floor(p.arr)+'–'+((p.left||p.d)<=L?Math.floor(p.left||p.d):'')+')</small>').join(', ')}</p></div>`,'tree')}
/* the notebook in the fork of the tree: every life he has had here, one line at a time */
BANK(`
=sam.n
arr Back. The tree's bigger. Everything else is a different size too.
arr Came up the road again. Nobody knew me. I knew the third step would be loose.
arr Here we are. New coat. Same tin.
met Met her today. [She hadn't met me.|She asked if we'd met. I said, "Not yet."|I'd practiced what to say, and then I said something else, as always.]
end Time to go. I told her I'd see her later. I always tell her I'll see her later. I always do.
gap [Nobody yet. Apples good.|Quiet. Watched the road.|Somebody's built something. I give it eighty years.|Rain. Sat in it.|A child asked how old I was. I asked her to guess. She was the closest yet.|I've started to recognize ears. They come round again, ears.|Snow on the tin.|I told a man where the old well was. I shouldn't have. He'll wonder.]
ash [Nobody.|Dust.|Still nobody. I've planted one. I talk to it.|The first moss. I got down on my knees to look at it.|Something green by the old bank. I've put a ring of stones round it.|A beetle! I said good morning to it. I said it twice.|A bird went over. It didn't stop. It will.|There's shade now. I sat in it all day.|I keep two cups out. You have to be ready.|Counted the trees till I lost count. First time I've been able to lose count.]
`);
function samPage(W){const L=lim(),S=(W.sams||[]).filter(p=>p.arr<=L);let h='';const r=mk(hx(W.seed,421)),used=new Set();const say=(p,t,k)=>{const e={id:0,ty:'sam.n',t,r:{},x:{},c:[],fx:[],s:0};const x={W,e,me:p,t,m:med(W,t),r,said:new Set(),used};const l=choose(linesFor(e,k),x);return fill(l.tx,x)};const ln=(t,s,id)=>`<p><span class="d">${id?a_('e'+id,Math.floor(t)):Math.floor(t)}</span> ${html(curl(s))}</p>`;
  for(const p of S){const R=[];R.push([p.arr+.01,say(p,p.arr+.01,'arr')]);const end=Math.min(L,p.left||p.d);for(const i of p.ev){const e=W.E[i];if(!e||e.t>end||e.t<p.arr)continue;if(e.ty==='cam'&&e.x.k==='emma'){R.push([e.t,say(p,e.t,'met'),e.id]);continue}const k=roleKeys(e,p.id).find(k=>linesFor(e,k).length);if(!k||e.ty==='died')continue;const s=inWords(W,p,e,{k,used});if(s)R.push([e.t,s,e.id])}
    const em=W.P.filter(q=>q&&q.cam&&q.cam!=='sam'&&q.b<end&&q.d>p.arr);for(const q of em)for(const i of q.ev){const e=W.E[i];if(!e||e.ty!=='cam'||e.t>end||e.t<p.arr||R.some(z=>z[2]===e.id)||/^died_/.test(e.x.k))continue;const k=linesFor(e,'b').length&&h1(e.id,2)<.5?'b':linesFor(e,'c').length?'c':'';if(!k)continue;if(h1(e.id,3)<.35){const s=inWords(W,p,e,{k,used});if(s)R.push([e.t,s,e.id])}}
    const wild=p.sam===10&&W.path==='ash';for(let y=Math.ceil(p.arr+2);y<end;y+=wild&&y>W.EB[7]?6+r.i(9):4+r.i(7))if(!R.some(z=>Math.abs(z[0]-y)<1.5)){if(wild&&y>W.EB[7]+2){const A=linesFor({ty:'sam.n',x:{},r:{}},'ash')[0].tx.slice(1,-1).split('|');const q=clamp((y-W.EB[7])/(W.EB[9]-W.EB[7]),0,1);R.push([y,A[Math.min(A.length-1,Math.floor(q*A.length))]])}else R.push([y,say(p,y,'gap')])}
    if((p.left||p.d)<=L&&p.sam!==10)R.push([(p.left||p.d)-.02,say(p,(p.left||p.d)-.02,'end')]);R.sort((a,b)=>a[0]-b[0]);h+=`<h3>${pl(p,p.arr+1)}</h3>`+R.map(z=>ln(...z)).join('')}
  return wrap('Sam’s notebook','hub',`<div class="doc book b-1 samb" style="font-family:${HANDS[1]};color:#2a2a30"><div class="fly">Sam. If found, put it back, please. It lives in the tree.</div>${h||'<p class="none">Nothing in it yet.</p>'}</div>`,'sam')}
/* ---------- looking somebody up ---------- */
function findPage(W,q){const L=lim(),s=q.trim().toLowerCase();const P_=s?W.P.filter(p=>p&&!p.out&&p.b<=L&&(p.f+' '+(p.nh?p.nh.filter(z=>z[0]<=L).map(z=>z[1]).join(' '):p.l)).toLowerCase().includes(s)).sort((a,b)=>starAt(W,b,L)-starAt(W,a,L)):[];const SG=W.saga.filter(z=>z&&z.ev.length&&W.E[z.ev[0]].t<=L&&z.title.toLowerCase().includes(s));const O=s.length>2?W.O.filter(o=>o&&o.t<=L&&o.nm.toLowerCase().includes(s)).slice(0,12):[];const y=/^\d{4,7}$/.test(s)?+s:0;let h=`<h1 class="ev">Looking for “${esc(q)}”</h1>`;if(y)h+=`<p>${a_('n'+y,`The year ${y}`)}</p>`;if(SG.length)h+=`<h3>Stories</h3>${SG.slice(0,8).map(z=>`<p>${a_('s'+z.id,esc(curl(z.title)))}</p>`).join('')}`;if(O.length)h+=`<h3>Things</h3>${O.map(o=>`<p>${a_('o'+o.id,esc(curl(o.nm)))} <small>${Math.floor(o.t)}</small></p>`).join('')}`;h+=P_.length?`<h3>People</h3><div class="ppl">${P_.slice(0,80).map(p=>`<p>${face(p,Math.min(L,p.d-.1),'tface')}${pl(p)} <small>${life(p)}</small></p>`).join('')}</div>${P_.length>80?`<p>And ${P_.length-80} more.</p>`:''}`:s&&!y&&!SG.length&&!O.length?'<p class="none">Nobody by that name so far.</p>':'';return wrap('Find','hub',`<div class="doc hubdoc">${h}</div>`,'q:'+q)}
/* ---------- the front desk ---------- */
function deskPage(W){const L=lim(),y=Math.floor(L),c=eraC(W,L);const A=W.saga.filter(s=>s&&s.ev.length&&W.E[s.ev[0]].t<=L).map(s=>{const E=s.ev.map(i=>W.E[i]).filter(e=>e.t<=L);const e=E[E.length-1];return{s,e,n:E.length}}).filter(z=>z.s.k!=='cam'&&z.s.fam!=='cam').sort((a,b)=>b.e.t-a.e.t);const P_=peopleAt(W,L).filter(p=>L-p.b>12).sort((a,b)=>starAt(W,b,L)-starAt(W,a,L)).slice(0,14);const EV=[];for(let k=y;k>y-3;k--)for(const i of W.EY.get(k)||[]){const e=W.E[i];if(e&&e.t<=L&&(e.w||0)>2&&!/^(born|died|arrived|left)$/.test(e.ty))EV.push(e)}EV.sort((a,b)=>b.t-a.t);
  let h=`<h1 class="ev">${esc(curl(townName(W,L)||'A forest'))}, ${y}</h1><p class="evd">${popNow(L)?`${Math.round(popNow(L)).toLocaleString('en-US')} ${Math.round(popNow(L))===1?'person':'people'}.`:'Nobody.'} ${a_('n'+y,popNow(L)?(can(W,L)>=TECH.press&&L<W.EB[7]?'Read the paper':'Read the year'):'The year')} · ${a_('tree','The apple tree')} · ${a_('yard','The churchyard')}</p>`;if(W.prev&&W.prev.gone){const q=W.prev;h+=`<aside class="pencil">${L<W.EB[1]?'There was a town here.':`This is the ${ordw(W.cyc)} town to stand here.`} ${L<W.EB[1]?'It':'The one before'} was ${esc(q.town)}, from ${q.born} to ${q.gone}. <a href="${linkTo(q,q.mid,'desk')}">Go back and look</a></aside>`}if(A.length)h+=`<h3>Stories still going</h3>${A.slice(0,14).map(z=>`<div class="dsk"><b>${a_('s'+z.s.id,esc(curl(z.s.title)))}</b> <small>since ${Math.floor(W.E[z.s.ev[0]].t)}</small><p>${Math.floor(z.e.t)}: ${capH(W,z.e)}</p></div>`).join('')}`;
  if(P_.length)h+=`<h3>People to look in on</h3><div class="ppl">${P_.map(p=>`<p>${face(p,L,'tface')}${pl(p,L)} <small>${Math.floor(L-p.b)}${jobAt(p,L)?', '+esc(jobAt(p,L)):''}</small></p>`).join('')}</div>`;if(EV.length)h+=`<h3>Lately</h3><div class="chain">${EV.slice(0,14).map(e=>`<p>${a_('e'+e.id,Math.floor(e.t),'y')} ${capH(W,e)}${e.s?' <em>Nobody knows.</em>':''}</p>`).join('')}</div>`;void c;return wrap('The record','hub',`<div class="doc hubdoc">${h}</div>`,'desk')}
/* ---------- which page is that ---------- */
function pageOf(W,id){const m=/^([a-z]+):?(\d+)?(?:\.(\w+))?(.*)$/.exec(id);try{if(id.startsWith('q:'))return findPage(W,id.slice(2));if(!m)return deskPage(W);const n=+m[2];switch(m[1]){case'p':{const p=W.P[n];return p?p.b>lim()?wrap('Not yet','hub','<p class="none">Not born yet.</p>',id):personPage(W,p,m[3]):null}case'e':return eventPage(W,n);case'o':return thingPage(W,n);case'b':return placePage(W,n);case'l':return lotPage(W,n);case'g':return orgPage(W,n);case's':return sagaPage(W,n);case'n':return yearPage(W,n);case'yard':return yardPage(W,m[3]);case'tree':return treePage(W);case'sam':return samPage(W);case'ruin':return ruinPage(W,n);default:return deskPage(W)}}catch(e){if(typeof window!=='undefined')console.error(id,e);else throw e;return wrap('Torn page','hub','<p class="none">This page is torn out.</p>',id)}}
