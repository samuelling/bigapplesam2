/* ============================================================
   From one time around to the next.

   The calendar never starts again, so somebody has to keep count
   when there is nobody there. The last one to go cuts the year into
   a stone by the river; a man with a knife adds a small cut to it
   every winter; and the first of the next ones finds it, and so they
   know what year it is, and have all the time in the world to wonder
   of what. Nobody in the valley ever finds out who it was.

   And the tallest towers leave something standing in the wood.
   ============================================================ */
DK.count='k';
function counting(W){const P=W.prev,s=saga(W,'count','What year it is',{}),F=W.EB[1],r=mk(hx(W.seed,415)),L=W.E[W.lastday],last=W.P[W.last];
  if(P&&P.gone){const no=String(P.gone),dec=n=>Math.round(n/10)*10;const say=(k,t,a,b,x={})=>{if(a&&t<W.EB[8]-2)sev(W,s,'count',t,{a,b:b||null},{sw:.8,w:k==='found'?6:4.5,c:s.ev.length?undefined:0,x:{k,no,town:P.town,born:String(F),cuts:nwords(Math.max(2,F-P.gone)),own:String(Math.floor(t)-F+1),ago:String(dec(Math.floor(t)-P.gone+150)),...x}})};
    const grown=t=>p=>t-p.b>19&&t-p.b<70&&!p.cam;const any=(t,re)=>(re&&(A=>A.length?notable(W,A,r,s,t):null)(peopleAt(W,t,p=>re.test(jobAt(p,t)||'')&&grown(t)(p))))||anyAt(W,t,r,s,grown(t));const head=(o,t)=>{const g=W.org[o],p=g&&orgHeadAt(W,g,t);return p&&!p.cam&&inV(p,t)?p:null};
    {const t=F+.82,w=W.P[W.house.word.first];say('found',t,w&&inV(w,t)?w:any(t),samAt(W,t))}
    {const t=yr(W,1652+r.i(16))+.3;say('what',t,anyAt(W,t,r,s,kidAt(t,6,12)),head('church',t))}
    {const t=yr(W,1729+r.i(14))+.9;say('alm',t,head('press',t)||any(t,/print/))}
    {const t=yr(W,1864+r.i(14))+.15;say('talk',t,any(t,/teacher|professor|lawyer|photograph/))}
    {const t=yr(W,1951+r.i(12))+.5;say('date',t,any(t,/teacher|librarian|reporter|professor/))}
    {const t=yr(W,1997+r.i(6))+.4,a=anyAt(W,t,r,s,p=>t-p.b>15&&t-p.b<46&&!p.cam);if(a)a.web=1;say('site',t,a)}
    {const t=yr(W,2044+r.i(10))+.6;say('map',t,any(t,/engineer|driver|tech|plumb|electric/))}
    {const t=yr(W,2118+r.i(16))+.3;say('name',t,any(t,/historian|teacher|archiv|librar/))}}
  if(L&&last)sev(W,s,'count',L.t-.06,{a:last},{sw:0,w:5,c:s.ev.length?undefined:0,x:{k:P&&P.gone?'left2':'left',no:P&&P.gone?String(P.gone):''}});if(!s.ev.length)W.saga.pop()}
BANK(String.raw`
=count
s.found {a} found a number cut in a stone by the river, {x.no}, with {x.cuts} small cuts under it, like somebody counting winters. {a.He} made one more, and so they knew what year it was.
s.found There was a stone by the river with {x.no} cut in it, and {x.cuts} small cuts in a row under that. {a} counted them twice, and wrote {year} on the first page of the book.
a.found It's a number, {x.no}, cut deep. Under it there are cuts, small ones, the way a person keeps winters. {x.cuts}. The last one was fresh.
a.found We wanted a year to put at the top of the page. There was one on the stone. I've used it. I don't know what it's {year} _of_.
a.found I asked who cut it. Nobody did. Then I asked who was here to cut it. That was a worse question.
b.found They asked me was it my knife. I said it was _a_ knife.
b.found {a} counted them out loud. I said I made it the same.
w.found {a} says it's the year {year}. I said, "Who told you?" {a.He} said, "A stone."
w.found I'd have begun again at one. But it was cut so neat.
s.what {a} asked {b} what had happened in the year nought. {b} said it was a very good question, and went to see to the hens.
a.what I asked how many years and he said {year} and I said since WHAT and he said since the beginning and I said of what. I have to go to bed.
b.what Nobody has asked me that before. I said that God knows. Then I sat up with the book to see, and He's keeping it to Himself.
w.what {a} has been told not to ask about the year nought any more. [Now they're all asking.|So it's going round the children, like the itch.]
s.alm {a} printed the first almanac. It had the moons in it, and when to plant beans, and the year, which was {year}. On the last page it said that nobody knew why.
a.alm I wished to print what it is counted from. I have asked everybody in the town over seventy. I have left a space for it.
w.alm It's a handsome thing, the almanac. It says when to cut your hair. It doesn't say what the {year} is _for_.
n.alm ts>JUST PRINTED, and to be had at this Office, an ALMANACK for the Year {y+1}; with the Moons, the Floods, and a blank Space, in which any Person who knows what the Years are counted from is begged to write it.
s.talk {a} gave a lecture at the hall with lantern slides, called "Since What?" Forty people came. One of them asked about the stone, and one asked about the tea.
a.talk If we had begun to count when we got here, this would be the year {x.own}. It isn't. So somebody else began, and somebody else had got as far as {x.no}, and stopped.
a.talk I had a slide of the stone. When it came up, nobody coughed.
w.talk I went for the lantern. By the end I didn't care for the walk home. You begin to think about what's under the road.
n.talk sc>LECTURE. {a} spoke at the hall upon the Age of the Calendar, and held that this town is not the first to stand here. There was tea.
s.date {a} sent a piece of the old wall to a laboratory in the north. It came back with a number on it: {x.ago} years. {a.He} wrote to ask if they had sent the wrong one.
a.date {x.ago} years, give or take thirty. I gave. I took. It's still before us.
a.date There's a box of it under my desk now. It's only brick. [Somebody laid that, and went home.|One of them has a thumb in it.]
w.date {a} says there were people here before us, with drains. I said well, somebody dug my cellar.
n.date c>OLDER THAN WE ARE. A lump of brick from the hill is {x.ago} years old, says {a}. The town isn't.
s.site {a} made a page called WHO WAS COUNTING. It had a picture of the stone on it, and a counter.
a.site the number on the stone is {x.no}. the town starts in {x.born}. there are {x.cuts} cuts. WHO WAS COUNTING IN BETWEEN?? i think about this every single day at work
a.site got an email about my page. no name on it. it just said "me." people are so strange
w.site {a}'s page about the stone made me get up and check the back door
s.map They went along the avenue with a machine that looks under streets, for a pipe, and there was another street under it. {a} was holding the machine.
a.map same street. same width. they had a manhole and we have a manhole and one is on top of the other. I had to sit down on the kerb
w.map {a} found a town under the town. they've put cones round it
s.name {a} got the word off an old blue plate. It was what the place had been called, before. It was {x.town}.
a.name {x.town}. I said it out loud in the kitchen. It's a good name. You could have lived there.
w.name it was called {x.town}. my mother said, "That's a nice name for it," as if it had just been born
s.left Before {a.he} went, {a} cut the year into a stone by the river: {year}.
a.left Somebody might want to know. I would.
s.left2 Before {a.he} went, {a} cut the year into the stone by the river, under the old one: {year}.
a.left2 I don't know who {x.no} was. I've put mine where they'd have seen it.
`);
/* ---------- what is left of the tallest towers ----------
   Only towers on the hill, so that nothing has to move when one valley turns into the next. */
function stumps(W){if(W._stumps)return W._stumps;const n={garden:2,enough:3,ash:3}[W.path]||4,o=[];for(const b of W.B.filter(b=>b&&b.row===1&&b.y1===Infinity&&b.y0<W.EB[7]&&b.fl>7&&Math.abs(b.x)<840).sort((a,b)=>b.fl-a.fl||a.id-b.id)){if(o.some(q=>Math.abs(q.x-b.x)<170))continue;const P=new Set();let z=b.y0;for(const i of b.us)for(const c of W.U[i].occ){P.add(c[0]);if(c[2]>z&&c[2]<W.EB[9])z=c[2]}o.push({id:b.id,x:b.x,w:b.w,cw:b.cw,fl:b.fl,f:Math.min(b.fl-3,5+hx(b.seed,77)%5),sd:b.seed%99991,nm:bname(W,b,W.EB[7]-1),y0:Math.floor(b.y0),y1:Math.floor(z),n:P.size,see:Math.floor(Math.min(P.size?z-1:1e9,b.y0+24,W.EB[7]-2))});if(o.length>=n)break}return W._stumps=o}
/* The ones from last time. Small houses get built up against them; each is gone when something big goes up in its place, or some time in
   the town years, when people want the stones and the view. None of this changes the valley: it has the same people in it whatever
   stood there before. */
function oldStumps(W){if(W._old)return W._old;const A=W.prev&&W.prev.ruins||[],B=W.EB;return W._old=A.map((q,i)=>{let g=B[2]+(B[3]-B[2])*[.95,.55,.2,.75][(i+hx(W.seed,15))%4],by=0;const on=W.B.filter(b=>b&&b.row===1&&b.x<q.x+q.w-2&&b.x+b.w>q.x+2);for(const b of on)if(b.fl>3&&b.y0<g){g=b.y0;by=b.id}if(!by){const b=on.filter(b=>b.y0>=g).sort((a,c)=>a.y0-c.y0)[0];if(b){by=b.id}}return{...q,i,gone:g,by,nk:['the Comb','the Tooth','the Flute','the Old Wall','the Ladder','the Grandmother','the Long Stone'][hx(q.sd,i,4)%7]}})}
/* how high one of them still is, in floors */
const stumpAt=(W,q,t)=>q.gone===undefined?q.f:t>=q.gone?0:q.f*(1-.42*clamp((t-W.EB[1]-20)/(W.EB[3]-W.EB[1]-20),0,1));
/* The address of a page in a valley, which may be one that is over. It says who came before: the last of them in full, because that one has
   to be grown again for what it left in the ground; of the ones before that the first seed and each one's future are enough. */
const linkTo=(v,y,pg)=>{const L=v.line||[],u=L[L.length-1],old=L.slice(0,-1);return`#${v.seed}.${v.path}.${v.pace}.${Math.floor(y)}${u?`.${v.cyc}.${u.slice(0,3).join('.')}${u[3]>1500?'.'+u[3]:''}${old.length?`.${old[0][0]}.${old.map(a=>a[1]+'.'+a[2]).join('.')}`:''}`:''}${pg?'/'+pg:''}`};
function lineOf(first,rest,n,last){const z=rest.split('.').slice(1),o=[];let s=first,from=1500;if(z.length!==n*2)return[];for(let i=0;i<n;i++){const path=z[i*2],pace=z[i*2+1];if(!PATHS[path]||!PACES[pace])return[];o.push([s,path,pace,from]);from=makePath(s,{path,pace,from:i?from:0}).EB[9]-1;s=nextSeed(s)}return s===last?o:[]}
function ruinPage(W,i){const q=oldStumps(W)[i],P=W.prev,L=lim();if(!q||!P)return null;const wild=L<W.EB[1],up=L<q.gone,c=eraC(W,L);
  const h=wild?'It stands in the wood, higher than the trees, with square holes in it, one above another. There is nobody to call it anything.':up?`They call it ${q.nk}. It was here when they came. ${'vt'.includes(c)?'It has square holes in it, one above another, that are no use for anything. The stones make good chimneys.':'There is a railing round it, and a board that says it is old.'}`:`${cap(q.nk)} was taken down in ${Math.floor(q.gone)}. They used the stones.${q.by&&W.B[q.by].y0<=L?` It stood where ${a_('b'+q.by,esc(curl(bname(W,W.B[q.by],W.B[q.by].y0+.5))))} was put up in ${Math.floor(W.B[q.by].y0)}.`:''}`;
  return wrap(wild?'A wall in the wood':cap(q.nk),'hub',`<div class="doc hubdoc"><h1 class="ev">${wild?'A wall in the wood':esc(cap(q.nk))}</h1><p>${h}</p><aside class="pencil">It was ${esc(curl(q.nm))}, ${numw(q.fl)} floors of it, put up in ${q.y0}.${q.n?` ${q.n.toLocaleString('en-US')} people lived in it. The last of them went in ${q.y1}.`:''} <a href="${linkTo(P,Math.max(q.see,q.y0+1),'b'+q.id)}">Go back and look</a></aside></div>`,'ruin'+i)}
