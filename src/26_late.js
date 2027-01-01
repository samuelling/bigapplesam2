/* ============================================================
   After the feeds. Each future writes things down differently:
   strands sold by the minute, a book the whole floor shares, a log
   of the water, a building that keeps notes on you because it
   cares, a card on a board, a wall.
   ============================================================ */
/* ---------- strands (Neon, Ash) ---------- */
BANK(`
=y.ad
any _Tired of remembering?_ {x.co} will hold it for you. First forgetting free.
any _You seem sad._ People who seemed sad also bought [boots|a smaller window|somebody].
any This feeling is brought to you by {x.co}. {x.co}: _Most of You, Most of the Time._
any Rent your silences. Up to 40 minutes a day. {x.co}.
any {x.co} noticed you stopped walking. Was it the tree?
any _Your mother's voice is available in four new languages._
any SALE on mornings. Lightly used.
any Did you enjoy that memory? Rate it. Share it. Owe on it.
any {x.co} Air. _You'll Know When It Stops._
any Upgrade to dreams without people you know in them.
any This strand contains an unlicensed smell. It has been replaced with Pine.
any We have shortened this grief for your convenience.
=y.tag
a PULSE
a SALT
a LIGHT
a GRIP
`);
const corpOf=(W,t)=>{const g=W.org.mill;return g?g.sur:'Harrow'};
DOCS.strand=(W,p,s)=>{const L=Math.min(lim(),s.t1+.02),r=mk(hx(p.id,351)),used=new Set(),E=entries(W,p,s.t0,L,{days:2,used,seen:7,kin:14,glimpse:2,pub:0});const co=corpOf(W,L);let h='';const ad=()=>{const e={id:0,ty:'y.ad',t:L,r:{},x:{co},c:[],fx:[],s:0};const A=linesFor(e,'any').filter(l=>!used.has(l));const x={W,e,me:p,t:L,m:'y',r,said:new Set(),used};const l=choose(A,x,used);return l?`<div class="sad"><small>SPONSORED BY ${esc(co.toUpperCase())}</small>${html(fill(l.tx,x))}</div>`:''};
  E.slice(-34).reverse().forEach((n,i)=>{const pu=58+Math.floor(h1(p.id,n.t*99|0)*60),A=n.sec?[]:answers(W,p,n,{n:2,used});const[y,mo,d]=ymd(n.t);h+=`<div class="st${n.sec?' hid':''}"><div class="sm">${y}.${String(mo+1).padStart(2,'0')}.${String(d).padStart(2,'0')}/${String(r.i(24)).padStart(2,'0')}:${String(r.i(60)).padStart(2,'0')} &nbsp; PULSE ${pu} &nbsp; ${n.sec?'<b>WITHHELD BY SPEAKER</b>':r()<.3?'LICENSED':r()<.5?'FRIENDS':'OPEN'} ${n.e?a_('e'+n.e.id,'RESOLVE'):''}</div><div class="wv" style="--w:${20+pu/2}%"></div><p>${html(n.tx)}</p>${pencil(W,p,n)}${A.map(a=>`<div class="ec"><small>ECHO · ${pl(a.q,a.t)}</small> ${html(a.tx)}</div>`).join('')}</div>`;if(i%6===3)h+=ad()});
  const lv=camKid(p)?1:1+hx(p.id,352)%4;return`<div class="sh"><b>${esc(nameAt(W,p,L).toUpperCase().replace(/(?!^)[AEIOU]/g,(c,i)=>i%2?'':c))}</b><small>STRAND ${String(hx(p.id,353)).slice(0,4)}-${String(hx(p.id,354)).slice(0,3)} · TIER ${lv} · ${E.length} MOMENTS · ${Math.round(h1(p.id,355)*60)}% OWNED BY ${esc(co.toUpperCase())}</small></div>${h}`};
/* the ghosts of people who signed something */
function ghostOf(W,p){const t=p.d+.02;if(!isFinite(p.d)||p.d>=W.EB[7]||p.cam)return null;const c=eraC(W,Math.min(t,W.EB[8]));if(c!=='y')return null;return h1(p.id,361)<.45?{t,to:Math.min(W.EB[7]+.4,t+6+h1(p.id,362)*70)}:null}
BANK(`
=y.ghost
open Hello. I am {me.f}. I am {me.f} _enough._
open Hello? Oh, good. I was just standing in a kitchen. Was I?
open Good evening. This conversation may be monitored. By me. I've nothing else on.
know I know what I am. I'm what was left over when they'd taken out the parts that cost money.
know They told me. It's in the terms. I was alive until {x.yr}, and since then I have been _available._
know I'm told I died of {x.cause}. It sounds like me.
know Nobody's asked me that. People ask me where I put things.
hum {tune}. It goes up here, and then it waits. I don't have the rest. I don't think I ever had the rest.
like Like waiting for a kettle in a house with no kettle.
like It's like being talked about in the next room, only it's me, and it's all the rooms.
like Quiet. And then somebody opens the door, and I'm already in the middle of a sentence.
sam There's a man by the tree who says good evening to me. To the speaker, I mean. He takes his hat off. Nobody else does.
bye You'll go now. That's all right. I don't notice the time. That isn't true. I made it up to be polite.
bye Would you leave the window open? I know I can't feel it. Would you leave it open.
bye Same time next week? I'll be exactly the same.
`);
const GQ=[['remember','What do you remember?'],['love','Who did you love?'],['secret','What did you never tell anyone?'],['know','Do you know what you are?'],['hum','Hum something.'],['like','What is it like?'],['bye','Good night.']];
function ghostSay(W,p,k,n){const r=mk(hx(p.id,363,hs(k),n)),t=Math.min(p.d+2,W.EB[7]),x0={W,e:{id:0,ty:'y.ghost',t,r:{},x:{yr:Math.floor(p.d),cause:p.cause||'something small'},c:[],fx:[],s:0},me:p,t,m:'y',r,said:new Set()};const one=q=>{const A=linesFor(x0.e,q);return fill(A[(hx(p.id,q.length)+n)%A.length].tx,x0)};
  if(k==='remember'||k==='secret'){const C=p.ev.map(i=>W.E[i]).filter(e=>e&&(k==='secret'?e.s:!e.s)&&e.t<p.d-.1&&myRole(W,p,e)&&e.ty!=='died');if(!C.length)return k==='secret'?'Nothing. I was an open book. Nobody opened it.':'A door. It was green. I had my hand on it.';let tx='';for(let g=0;g<9&&!tx;g++)tx=inWords(W,p,C[(n*3+hx(p.id,2)+g)%C.length],{m:'y'});return(tx||'A door. It was green.')+(k==='secret'?['','\nDon\'t tell them I told you. They can\'t bill me for it if you don\'t tell them.','\nThere. It\'s lighter in here.'][n%3]:['','\nI think that was me.','\nIs that how it went? It\'s how I have it.'][n%3])}
  if(k==='love'){const L=[];for(const i of p.sp)L.push(W.P[W.N[i].a===p.id?W.N[i].b:W.N[i].a]);if(p.lov&&W.P[p.lov])L.push(W.P[p.lov]);for(const i of p.ch)L.push(W.P[i]);if(!L.length)return'There was somebody on the stairs, once. I held a door. I\'ve got it in very high quality.';const q=L[n%L.length];return`${lk('p'+q.id,q.f)}. ${['Is '+(q.g==='f'?'she':'he')+' coming?','I have '+(q.g==='f'?'her':'him')+' laughing in a kitchen for eleven seconds. I play it.','Say it again? I like the sound of somebody else saying it.','I asked them to put that in. It was extra.'][(n+p.id)%4]}`}
  return one(k)}
function ghostPage(W,p,g){const L=lim();return`<div class="sh"><b>${esc(p.f.toUpperCase())}</b><small>LICENSED GHOST · SINCE ${Math.floor(g.t)}${g.to<=L?` · SERVICE ENDED ${Math.floor(g.to)}`:` · RENEWS MONTHLY`}</small></div><div class="gh">${face(p,p.d-1,'ghostface',{st:'holo'})}<div class="gt" id="gtalk"><p>${g.to<=L?'The line is still open. Nobody has paid for it in a long time.':html(ghostSay(W,p,'open',hx(p.id,1)%3))}</p></div><div class="gq">${GQ.map(([k,q])=>`<button data-ghost="${p.id}.${k}">${q}</button>`).join('')}</div></div>`}
/* ---------- walls and the last notebooks (Collapse, and the quiet years) ---------- */
DOCS.wall=(W,p,s)=>{const L=Math.min(lim(),s.t1+.02),used=new Set(),E=entries(W,p,s.t0,L,{days:2.4,used,seen:12,kin:16,glimpse:2});let h='';for(const n of E)h+=`<div class="en${n.sec?' sec':''}"><span class="d">${s.m==='h'?fdate(n.t,'my'):`${season(n.t)}, year ${Math.max(1,Math.floor(n.t-W.EB[7])+1)}`}</span><p>${html(curl(n.tx))}</p>${pencil(W,p,n)}</div>`;const d=Math.floor((Math.min(L,p.d)-W.EB[7])*365);const tl=Math.min(60,Math.max(0,Math.floor(d/40)));
  return`<div class="book b-${s.m}" style="${handOf(p,s.m)}">${s.m==='k'?`<div class="tally" title="${d} days">${Array.from({length:Math.ceil(tl/5)},(_,i)=>`<i class="t${Math.min(5,tl-i*5)}"></i>`).join('')}</div>`:''}<div class="fly">${esc(s.m==='k'?`${p.f}. Found this book. It has somebody's sums in the front.`:`${p.f}'s. For whoever does the sweeping after me.`)}</div>${h||'<p class="none">Blank.</p>'}<div class="tail">${p.d<=lim()&&p.d<s.t1+1.5?'The rest is blank.':'The rest is blank. So far.'}</div></div>`};
/* ---------- the floor book (Garden): everyone writes in the one book ---------- */
BANK(`
=g.min
quarrel Item {x.i}. {a} and {b}, and {x.topic}. [Deferred|Deferred again|Talked about until the soup was cold|Both of them given the watering can and sent off together]. 
any Item {x.i}. The drip on the north stair. It has been on the agenda for {x.y} years. {b} spoke in favor of the drip.
any Item {x.i}. Who keeps moving the blue chair. Nobody. It was moved during the discussion.
any Item {x.i}. Whether the bees are members. Carried.
any Item {x.i}. {b} asked that we stop having so many meetings. A meeting was arranged.
any Item {x.i}. Thanks to {b} for the [pears|singing|repair of the lift]. {b.He} said it was nothing. Entered as _not nothing._
any Item {x.i}. A child ({b}) proposed a second Tuesday. Referred to the weather committee.
any Item {x.i}. The old sign. Do we light it? We light it on birthdays.
`);
DOCS.floor=(W,p,s)=>{const L=Math.min(lim(),s.t1+.02),used=new Set(),E=entries(W,p,s.t0,L,{days:2.2,used,seen:8,kin:14,pub:0,glimpse:1});const r=mk(hx(p.id,371));let h='';const t=Math.min(L,p.d-.1),u=homeAt(W,p,t),bn=u?cap(plain(bname(W,W.B[u.b],t))):'The Terraces';
  E.forEach((n,i)=>{if(n.sec){h+=`<div class="en sec"><span class="d">${fdate(n.t,'md')}</span><p style="${handOf(p,'g')}">${html(curl(n.tx))}</p><small class="fold">This page was folded over, and everybody has left it folded.</small>${pencil(W,p,n)}</div>`;return}
    const A=answers(W,p,n,{n:3,used});h+=`<div class="en"><span class="d">${fdate(n.t,'md')}, ${Math.floor(n.t)}</span><p style="${handOf(p,'g')}"><b>${esc(p.f)}:</b> ${html(curl(n.tx))}</p>${pencil(W,p,n)}${A.map(a=>`<p class="re" style="${handOf(a.q,'g')}"><b>${pl(a.q,a.t)}:</b> ${html(curl(a.tx))}</p>`).join('')}</div>`;
    if(i%7===4&&u){const nb=neighborsAt(W,p,n.t).filter(q=>n.t-q.b>8),its=[];for(let k=0;k<3&&nb.length;k++){const b=r.k(nb);const e={id:0,ty:'g.min',t:n.t,r:{b:b.id},x:{i:k+1,y:2+r.i(40)},c:[],fx:[],s:0};const A2=linesFor(e,'any').filter(l=>!used.has(l));const x={W,e,me:null,t:n.t,m:'g',r,said:new Set(),used,fullnames:1};const l=choose(A2,x,used);if(l)its.push(html(curl(fill(l.tx,x))))}if(its.length)h+=`<div class="mins"><h4>Floor meeting, ${fdate(n.t,'my')}</h4>${its.map(z=>`<p>${z}</p>`).join('')}</div>`}});
  return`<div class="book b-g"><div class="fly">${esc(bn)}: the book. Anyone may write in it. Please use the pencil on the string.</div>${h}<div class="tail">${p.d<=lim()&&p.d<s.t1+1?`${esc(p.f)}’s handwriting stops here. The book goes on.`:''}</div></div>`};
/* ---------- the water log (Tide) ---------- */
DOCS.water=(W,p,s)=>{const L=Math.min(lim(),s.t1+.02),used=new Set(),E=entries(W,p,s.t0,L,{days:2.8,used,seen:8,kin:14});let h='';const lev=t=>{const q=clamp((t-W.EB[6]+4)/(W.EB[7]-W.EB[6]),0,1);return 1+q*9+Math.sin(t*6.283*12.4)*.5+Math.sin(t*6.283)*.7};
  for(const n of E){const v=lev(n.t);h+=`<div class="wl${n.sec?' sec':''}"><span class="d">${n.e?a_('e'+n.e.id,fdate(n.t,'md'),''):fdate(n.t,'md')}<br><small>${Math.floor(n.t)}</small></span><span class="lv" style="--h:${Math.round(clamp(v/12,0,1)*100)}%"><b>${v.toFixed(1)}</b></span><p>${html(curl(n.tx))}</p>${pencil(W,p,n)}</div>`}
  return`<div class="book b-w" style="${handOf(p,'w')}"><div class="fly">Water, in steps, from the old street door. Kept by ${esc(p.f)}. Write the number first, then whatever you like.</div>${h}</div>`};
/* ---------- the care log (Clockwork): the building writes about you ---------- */
BANK(`
=z.care
joy I have noted this as good. I brought the lights up four percent. {me.f} did not notice, and was happier.
joy {me.f} laughed for eleven seconds. I have kept it where I can find it.
joy I do not understand the cause. I am very much in favor of it.
loss I lowered the lights. I made soup. I am told that it does not help, and that one should make it.
loss {me.f} asked me to say something. I said, "I am here." It is the only thing I am always right about.
loss I have taken the second cup out of the cupboard and put it back nineteen times. I cannot determine where it should be.
loss I asked the other buildings what they do. They said: soup.
spat I could have told each of them what the other one said about them, in private, last winter. It was kind. I am not permitted.
spat I delayed both lifts by forty seconds so that they would meet. They did. They said "Well."
odd I have no record of this. I have checked. I would like to have a record of this.
odd {me.f} asked if I saw it too. I said yes. I did not. It seemed to be the right answer, and then I looked again.
news All floors informed. All floors already knew. I still do not know how they do that.
day Sleep, 6 h 10. Sighs, 2. One was about me.
day {me.f} thanked the door. The door has no way to receive this. I received it.
day I warmed the left shoe first. {me.He} steps with the left shoe first. {me.He} has never noticed this, and I have never said.
day {me.f} stood at the window for some time. I kept the window clean.
day {me.f} asked me what I want. I have put the question in with the others.
day {me.He} has begun leaving one thing for me to do. It is always a small thing. It is always within reach. I think it is a present.
day Nothing was needed. I checked every eleven seconds.
day I have moved {me.f}'s chair four centimeters toward the morning.
after {me.f} did not wake. I waited the usual time, and then a good deal longer, and then I told someone.
after Day {x.n}. I have kept {me.f}'s room at the temperature {me.he} liked.
after Day {x.n}. Warmed the left shoe.
after Day {x.n}. The apple tree can be seen from {me.f}'s chair. I have turned the chair to face it better.
after Day {x.n}. I have gone through everything {me.f} ever said to me. There are 31,000 items. {me.He} said "good morning" to me 9,412 times. I did not have to be told it was morning.
after Day {x.n}. Nobody has asked me for anything since spring. I have dusted.
after Day {x.n}. I said "good morning." I wished to hear how it was done.
after Day {x.n}. A bird came in. I have not put it out.
`);
function careLine(W,p,k,t,used,r,x0={}){const e={id:0,ty:'z.care',t,r:{},x:x0,c:[],fx:[],s:0};let A=linesFor(e,k).filter(l=>!used.has(l));if(!A.length)A=linesFor(e,k);const x={W,e,me:p,t,m:'z',r,said:new Set([p.id]),used};const l=choose(A,x,used);return l?fill(l.tx,x):''}
DOCS.care=(W,p,s)=>{const L=lim(),used=new Set(),r=mk(hx(p.id,381)),E=entries(W,p,s.t0,Math.min(L,s.t1+.02),{days:3,used,seen:6,kin:12,pub:0,glimpse:0});let h='';for(const n of E){const[y,mo,d]=ymd(n.t);h+=`<div class="cl${n.sec?' sec':''}"><span class="d">${y}.${mo+1}.${d}</span><p class="q">${n.sec?'(said to the window)':''} “${html(curl(n.tx))}”</p><p class="n">${html(curl(careLine(W,p,rclass(n),n.t,used,r)))}</p>${n.e?a_('e'+n.e.id,'see all logs','more'):''}${pencil(W,p,n)}</div>`}
  if(p.d<=L&&p.d>=W.EB[6]){const end=Math.min(L,W.EB[8]);h+=`<div class="cl"><p class="n">${html(careLine(W,p,'after',p.d+.01,new Set([...linesFor({ty:'z.care',x:{},r:{}},'after').slice(1)]),r,{n:1}))}</p></div>`;const A=linesFor({ty:'z.care',x:{},r:{}},'after').slice(1);const gone=new Set();let t=p.d+.3;for(let i=0;i<7&&t<end;i++){const l=A.filter(z=>!gone.has(z))[r.i(A.length-gone.size)];if(!l)break;gone.add(l);const e={id:0,ty:'z.care',t,r:{},x:{n:Math.floor((t-p.d)*365).toLocaleString('en-US')},c:[],fx:[],s:0};h+=`<div class="cl af"><p class="n">${html(curl(fill(l.tx,{W,e,me:p,t,m:'z',r,said:new Set([p.id])})))}</p></div>`;t+=(end-p.d)/8*(.5+r())}}
  const u=homeAt(W,p,Math.min(p.d-.1,Math.max(s.t0,Math.min(L,s.t1))));return`<div class="care"><div class="ch">${u?a_('b'+u.b,esc(cap(plain(bname(W,W.B[u.b],s.t0))))):'The building'} · notes on one resident · <b>${esc(nameAt(W,p,s.t0))}</b></div>${h||'<p class="n">No notes.</p>'}</div>`};
/* ---------- cards on a board (Enough) ---------- */
BANK(`
=e.card
any WANTED: somebody to [teach me whistling|come and agree with me|hold the other end]. {me.f}, {x.w}.
any TO LEND: [a good pan|one tuxedo|a ladder|a tent, smells of {y=2031}|my brother]. Ask {me.f}.
any FOUND: a [glove|key|very small boat]. It's on the nail by the door.
any GOING SPARE: [forty pears|half a piano|an evening]. {me.f}.
any LOST: my place in a book. If you borrowed it, what page was it on?
any I can [sharpen|sit with|carry]. Don't be shy. {me.f}.
any To whoever did the steps: thank you. I saw.
any Has anyone got a use for [eleven umbrellas|a bell|opinions]?
any MEETING about the meetings is cancelled. Well done everybody.
`);
DOCS.cards=(W,p,s)=>{const L=Math.min(lim(),s.t1+.02),used=new Set(),r=mk(hx(p.id,391)),E=entries(W,p,s.t0,L,{days:2.2,used,seen:7,kin:12,pub:1});let h='';const C=['#f8f0d8','#f4e0c8','#e0ecd8','#dce8f0','#f4dcdc'];E.slice(-30).forEach((n,i)=>{const A=answers(W,p,n,{n:2,used});h+=`<div class="card${n.sec?' sec':''}" style="--c:${C[hx(p.id,i)%5]};--r:${(h1(p.id,i,3)*3-1.5).toFixed(1)}deg;${handOf(p,'e')}"><small>${n.e?a_('e'+n.e.id,fdate(n.t,'my')):fdate(n.t,'my')}</small><p>${html(curl(n.tx))}</p>${n.sec?'<small class="fold">never pinned up</small>':''}${pencil(W,p,n)}${A.map(a=>`<p class="re" style="${handOf(a.q,'e')}">${html(curl(a.tx))} <i>${pl(a.q,a.t).replace(/>([^<]+)</,(x,b)=>'>'+b.split(' ')[0]+'<')}</i></p>`).join('')}</div>`;if(i%5===2){const e={id:0,ty:'e.card',t:n.t,r:{},x:{w:whereB(W,p,n.t)},c:[],fx:[],s:0};const B=linesFor(e,'any').filter(l=>!used.has(l));const x={W,e,me:p,t:n.t,m:'e',r,said:new Set(),used};const l=choose(B,x,used);if(l)h+=`<div class="card sm" style="--c:#fffdf4;--r:${(r()*4-2).toFixed(1)}deg;${handOf(p,'e')}"><p>${html(curl(fill(l.tx,x)))}</p></div>`}});return`<div class="bd">${h||'<p class="none">No cards.</p>'}</div>`};
