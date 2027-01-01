/* ============================================================
   The small threads: jokes, recipes, animals, habits, a bet, a cup.
   Each valley draws about half of these and makes up its own version
   of each one. They are worked out once the record is complete, from
   who was alive and who knew whom, so they never change what happened;
   they only show how people were holding on to each other without
   knowing it.
   ============================================================ */
const inV=(p,t)=>!p.out&&p.b<=t&&p.d>t&&!awayAt(p,t)&&(!p.arr||p.arr<=t)&&hadHome(p,t);
function kinAt(W,p,t,f){const seen=new Set([p.id]),Q=p.ch.slice(),o=[];let n=0;while(Q.length&&n++<500){const i=Q.shift();if(seen.has(i))continue;seen.add(i);const q=W.P[i];if(!q||q.b>t)continue;if(inV(q,t)&&(!f||f(q)))o.push(q);for(const c of q.ch)Q.push(c)}return o}
const plainP=p=>!p.cam&&!p.sam;
/* whoever would have it next: the family, then the people next door, then anybody */
function nextOf(W,own,t,r,s,f,not){const ok=p=>plainP(p)&&p!==own&&!(not&&not.includes(p))&&(!f||f(p));let A=own?kinAt(W,own,t,ok):[];if(A.length)return A.reduce((x,y)=>starAt(W,y,t)*.1+h1(y.id,hs(s.k),3)>starAt(W,x,t)*.1+h1(x.id,hs(s.k),3)?y:x);
  if(own){const t1=lastHere(own,t);if(homeAt(W,own,t1)){A=neighborsAt(W,own,t1,1).filter(p=>inV(p,t)&&ok(p));if(A.length)return r.k(A)}}
  A=peopleAt(W,t,ok);return A.length?notable(W,A,r,s,t):null}
const grownAt=(t,a=17,b=82)=>p=>t-p.b>a&&t-p.b<b,kidAt=(t,a=4,b=12)=>p=>t-p.b>a&&t-p.b<b;
const anyAt=(W,t,r,s,f,not)=>{const A=peopleAt(W,t,p=>plainP(p)&&!(not&&not.includes(p))&&(!f||f(p)));return A.length?notable(W,A,r,s,t):null};
/* somebody they have never met */
const strangerTo=(W,a,t,r,s)=>{const q=anyAt(W,t,r,s,p=>p!==a&&t-p.b>15&&t-p.b<80&&!relOf(W,a,p,t)&&nmAt(W,p,t)[1]!==nmAt(W,a,t)[1]&&!a.rel.concat(a.relx||[]).some(x=>x.q===p.id&&x.t0!==undefined?x.t0<=t:x.q===p.id&&x.t<=t));return q||anyAt(W,t,r,s,grownAt(t,15),[a])};
/* the years a thread turns, and what happens in each: [canonical year, stage, needs a second person, who] */
function turns(W,s,ty,L,r,pick,o={}){let own=null,last=W.EB[1];const end=W.EB[8]-2;for(const[y,k,more]of L){let t=yr(W,y)+r.r(-4,4);const z0=r();if(t>end||t<W.EB[1]+1)continue;if(o.hand&&more&&more.b&&own&&!inV(own,t)){const z=lastHere(own,t)-.15-z0*3;if(z>last+.5&&z<t&&inV(own,z))t=z}t=Math.max(t,last+.3);const q=pick(t,k,own,more||{});if(!q||!q.a)continue;last=t;const e=sev(W,s,ty,t,{a:q.a,b:q.b||null},{sw:1,w:(more&&more.w)||4,c:s.ev.length?undefined:0,x:{k,...(q.x||{})},...(more&&more.sec?{s:1,kn:[q.a]}:{})});own=q.own||q.a;if(more&&more.end)break}return s.ev.length}

const FOLKT={};
/* ---------- a recipe with something left out of it ---------- */
const DISHES=[['Apple cake','the apple cake'],['Eel pie','the eel pie'],['Plum bread','the plum bread'],['Seed cake','the seed cake'],['Gingerbread','the gingerbread'],['Onion tart','the onion tart'],['Pickled walnuts','the pickled walnuts'],['Honey cake','the honey cake'],['Barley pudding','the barley pudding'],['Pear butter','the pear butter'],['Black bread','the black bread'],['Fish stew','the fish stew'],['Dumplings','the dumplings'],['Quince cheese','the quince cheese'],['Oat biscuits','the oat biscuits'],['Cabbage pie','the cabbage pie'],['Blackberry vinegar','the blackberry vinegar'],['Mutton broth','the mutton broth']];
const LEFTOUT=['cold tea','black pepper','a spoon of vinegar','a pinch of ash','sour milk','a splash of beer','a spoon of mustard','more salt than you would believe','the water the beans had been in','a crust of the last one','orange peel','a bay leaf','a whole onion, taken out again','burnt sugar'];
FOLKT.cake=(W,r)=>{const[t0,d]=r.k(DISHES),s=saga(W,'cake',t0,{dish:d,left:r.k(LEFTOUT)});let t1=0;
  turns(W,s,'cake',[[1641,'make'],[1668,'left',{b:1,w:5,sec:1}],[1706,'pass',{b:1}],[1748,'pass',{b:1}],[1802,'pass',{b:1}],[1843,'pass',{b:1}],[1887,'contest'],[1926,'pass',{b:1}],[1957,'book'],[1984,'pass',{b:1}],[2001,'post'],[2038,'pass',{b:1}],[2094+r.i(80),'right',{w:6}],[2186,'again'],[2238,'last',{w:5}]],r,(t,k,own,m)=>{const a=k==='make'?anyAt(W,t,r,s,grownAt(t)):nextOf(W,own,t,r,s,grownAt(t,12,80));if(k==='left'&&own&&inV(own,t)){const b=nextOf(W,own,t,r,s,grownAt(t,14,60));return b&&{a:own,b,own:b,x:{why:r.i(3)}}}if(k==='left')t1=t;if(k==='post'&&a)a.web=1;return a&&{a,b:m.b&&own&&own!==a&&inV(own,t)?own:null,x:{yrs:Math.floor(t-(s.ev[1]?W.E[s.ev[1]].t:t))}}},{hand:1});return s};

/* ---------- a joke that lost its ending ---------- */
const WORKM=[['gravedigger','gravedigger','undertaker','funeral director','grave renter','gravedigger'],['miller','miller','mill hand','plumber','water seller','miller'],['tinker','tinker','locksmith','repairman','patcher','tinker'],['ferryman','ferryman','tram driver','cab driver','lift pilot','ferryman'],['ploughman','farmer','farmer','tractor salesman','vat farmer','ploughman'],['thatcher','roofer','roofer','roofer','dish cleaner','thatcher']];
const BIGM=[['bishop','bishop','alderman','landlord','chairman','captain'],['lawyer','lawyer','lawyer','lawyer','lawyer','lawyer'],['squire','squire','mill owner','boss','owner','king'],['doctor','physician','doctor','dentist','organ man','healer'],['tax gatherer','exciseman','tax inspector','tax inspector','meter man','tallyman']];
const JOKEX=['goose','pig','horse','hen','dog','goat'];
const JOKES=[['A {A} and a {B} fall down the same well. The {B} says, "Pray!"','The {A} says, "You pray. I\'ll shout."','You pray. I\'ll shout'],['A {A} tells a {B} that his {X} can talk. The {B} says, "What does it say?"','The {A} says, "It says you owe me for a {X}."','It says you owe me for a {X}'],['A {B} asks a {A} the way to heaven.','The {A} says, "I wouldn\'t start from here."','I wouldn\'t start from here'],['A {A} is digging a hole. A {B} comes by, and says, "What\'s the hole for?"','The {A} says, "It\'s to put the dirt in from the last one."','It\'s to put the dirt in from the last one'],['A {B} buys a {X} from a {A}, and by evening it\'s dead. So he brings it back.','The {A} says, "Well, it never did that with _me_."','Well, it never did that with me'],['A {A} and a {B} are in a boat, and it\'s sinking. The {B} says, "Do something!"','The {A} says, "It isn\'t my boat."','It isn\'t my boat'],['A {A} dies, and they ask him at the gate what he did all his life. He says, "As I was told." They say, "By whom?"','He says, "I was hoping that he\'d be here."','I was hoping that he\'d be here']];
const jokeIx=(W,t)=>{const c=eraC(W,t);return c==='v'||c==='f'?0:c==='t'?1:c==='s'||(c==='c'&&can(W,t)<1935)?2:c==='c'?3:c==='k'||c==='x'?5:4};
function jokeAt(W,s,t,part){const i=jokeIx(W,t),f=q=>q.replace(/\{A\}/g,WORKM[s.x.wa][i]).replace(/\{B\}/g,BIGM[s.x.wb][i]).replace(/\{X\}/g,s.x.an).replace(/\b([Aa]) (?=[aeiou])/g,'$1n ');return f(JOKES[s.x.j][part])}
FOLKT.joke=(W,r)=>{const wa=r.i(WORKM.length),wb=r.i(BIGM.length),j=r.i(JOKES.length);const s=saga(W,'joke','',{wa,wb,j,an:r.k(JOKEX)});s.title=`The one about the ${WORKM[wa][0]}${/\{B\}/.test(JOKES[j][0])?' and the '+BIGM[wb][0]:''}`;s.x.ttl=s.title.replace(/^The/,'the');s.x.punch=JOKES[j][2].replace('{X}',s.x.an);let keep=null;
  turns(W,s,'joke',[[1652,'told',{b:1}],[1699,'told',{b:1}],[1741,'told',{b:1}],[1788,'cut',{b:1,w:5}],[1836,'half',{b:1}],[1871,'kept',{}],[1902,'half',{b:1}],[1948,'half',{b:1}],[1979,'kept',{}],[2002,'post'],[2047,'half',{b:1}],[2122,'bot'],[2171,'kept',{}],[2221,'whole',{b:1,w:6}]],r,(t,k,own,m)=>{
    if(k==='kept'){keep=keep?nextOf(W,keep,t,r,s,grownAt(t,12)):null;return keep&&{a:keep,own}}
    if(k==='cut'){const b=own&&inV(own,t)?own:nextOf(W,own,t,r,s,grownAt(t));const a=b&&nextOf(W,b,t,r,s,grownAt(t,10),[b]);if(!a)return null;keep=b;return{a,b,own:a,x:{how:r.i(5)}}}
    if(k==='whole'){const b=keep&&nextOf(W,keep,t,r,s,grownAt(t,10));const a=nextOf(W,own,t,r,s,grownAt(t,10),[b]);return a&&b&&a!==b?{a,b}:null}
    const a=own?nextOf(W,own,t,r,s,grownAt(t,9)):anyAt(W,t,r,s,grownAt(t));if(k==='post'&&a)a.web=1;return a&&{a,b:m.b&&own&&own!==a&&inV(own,t)?own:null}},{hand:1});return s};

/* ---------- something somebody said once, because there was a goose ---------- */
const SAYK=[['Mind the goose','There was a goose.'],['Well, the river\'s still there','It had been down the night before.'],['Shut the gate after','The gate was open.'],['It\'s all soup by Sunday','It was what was left of a wedding.'],['Ask the tree','Nobody else had been there to see.'],['Somebody\'s got to hold the ladder','There was a ladder.'],['It was like that when I got here','It was a window, and it was broken.'],['Well, that\'s one shoe','The other was in the river.'],['Not in those boots','It was the boots.'],['There\'s a lid for that somewhere','There was a pot.'],['Who\'s got the other end?','It was a table.'],['I\'ll hold your hat','It was windy.'],['That\'s not a cow','It was not a cow.'],['Leave it, it\'s sleeping','It was a pig.'],['We\'ll want a longer rope','It was the well.'],['Who let the soup in?','It had come under the door.']];
FOLKT.saying=(W,r)=>{const[q,lit]=r.k(SAYK),s=saga(W,'saying',`“${q.replace(/'/g,'’')}”`,{q,lit});
  turns(W,s,'saying',[[1609,'first',{b:1,w:5}],[1638,'next',{b:1}],[1697,'next',{b:1}],[1771,'stitch'],[1858,'school'],[1899,'next',{b:1}],[1947,'next',{b:1}],[2000,'shirt'],[2058,'brand'],[2133,'law'],[2203,'pass',{b:1}],[2247,'back',{b:1,w:6}]],r,(t,k,own,m)=>{const a=own&&k!=='first'?nextOf(W,own,t,r,s,grownAt(t,9)):anyAt(W,t,r,s,grownAt(t));if(k==='shirt'&&a)a.web=1;return a&&{a,b:k==='pass'?strangerTo(W,a,t,r,s):k==='first'||k==='back'?nextOf(W,a,t,r,s,grownAt(t,8),[a]):m.b&&own&&own!==a&&inV(own,t)?own:null,own:a}},{hand:1});return s};

/* ---------- one dream, and everybody who has been in it ---------- */
const DREAMK=[['The long table','a long table in a field, laid for supper','at it','one empty place','a long table, in a field, that somebody had dragged out of a canteen'],['The stair in the wood','a staircase standing by itself in the trees, going up','on it','one clear step','a staircase standing by itself in the trees, going up, where there had been a house'],['The boat with the lamps','a long boat with lamps in it, going by very slowly','in it','room for one','a long boat, with lamps in it, coming in to the bank'],['The room at the end','a room at the end of a passage, with a fire lit','round the fire','one chair','a room at the end of a passage, in a building with no front, and somebody\'s fire still lit'],['Half a bridge','a bridge that goes out over the water and stops','standing at the end of it','a gap in the railing','a bridge that went out over the water and stopped'],['The shop with the light on','a shop with a light on, late, in a street that isn\'t there','in the line','nobody behind them','a shop with its light on, in a street where there was nothing else']];
const shape=(W,p,t)=>{const a=t-p.b,j=jobAt(p,t);return j&&!/^(child|none|at home|retired)|^(works|lives|looks|does|keeps|runs) /.test(j)&&a>16?aan(j):a<14?(p.g==='f'?'a girl':'a boy'):a>66?(p.g==='f'?'an old woman':'an old man'):p.g==='f'?'a woman':'a man'};
FOLKT.same=(W,r)=>{const[ti,pl_,at_,gap,real]=r.k(DREAMK),s=saga(W,'same',ti,{pl:pl_,at:at_,gap,real});const ppl=()=>{const A=(s.ev.length>4?[s.ev[0],...s.ev.slice(-3)]:s.ev).map(i=>W.E[i]).map(e=>{const p=W.P[e.r.a];return lk('p'+p.id,shape(W,p,e.t))});const n=s.ev.length-A.length;return A.length?list(n>0?[...A,n===1?'one more behind':numw(n)+' more behind']:A):''};
  turns(W,s,'same',[[1617,'first'],[1683,'next'],[1752,'next'],[1809,'next'],[1881,'doc',{w:5}],[1938,'next'],[1976,'next'],[2003,'forum',{b:1,w:6}],[2071,'next'],[2149,'lease'],[2206,'next'],[2252,'there',{w:7}]],r,(t,k,own,m)=>{const a=anyAt(W,t,r,s,grownAt(t,7,86));if(!a)return null;const q={a,x:{ppl:ppl(),n:s.ev.length+1}};if(k==='forum'){a.web=1;q.b=strangerTo(W,a,t,r,s);if(!q.b)return null;q.b.web=1}return q});return s};

/* ---------- knocks at a door, every so many years ---------- */
FOLKT.knock=(W,r)=>{const P=43+r.i(28),n=r.k([['Three','three'],['Two','two'],['Four','four'],['Five','five']]),at_=r.k(['ten past four','twenty to three','five to two','a quarter past one','seven minutes past three']);const s=saga(W,'knock',`${n[0]} knocks`,{n:n[1],P,at:at_});const t0=W.EB[1]+15+r.i(18)+.86,end=W.EB[8]-3;let i=0,said=0,prev=null;
  for(let t=t0;t<end;t+=P,i++){const y=can(W,t);const k=i===0?'first':y>1870&&!said?(said=1,'count'):y>1990&&said===1?(said=2,'wait'):y>2030?'cam':'next';const a=anyAt(W,t,r,s,grownAt(t,16,88));if(!a)continue;prev=sev(W,s,'knock',t,{a},{sw:1,w:k==='first'||k==='count'||k==='wait'?5:4,c:s.ev.length?undefined:0,x:{k,yrs:P}})}
  const t=Math.max(W.EB[8]-1.2,(prev?prev.t:0)+.5),a=anyAt(W,t,r,s,grownAt(t,9,90));if(a)sev(W,s,'knock',t,{a},{sw:2,w:7,x:{k:'knocker',yrs:P}});return s};

/* ---------- a man who never was ---------- */
const NOBF=['Oswin','Barnaby','Cuthbert','Ambrose','Hubert','Leopold','Erasmus','Septimus','Lemuel','Ignatius','Thaddeus','Ebenezer'],NOBL=['Tarr','Blott','Nemmo','Smudge','Inkpen','Quillfeather','Nonesuch','Pothook','Flourish','Ditto','Margin','Spill'];
FOLKT.nobody=(W,r)=>{const nb=r.k(NOBF)+' '+r.k(NOBL),s=saga(W,'nobody',`There is no ${nb}`,{nb,nbf:nb.split(' ')[0],why:r.k(['a blot','a sneeze','a fly on the page','somebody talking to him while he wrote'])});const late={garden:'plot',tide:'drowned',clockwork:'lost',enough:'extra'}[W.path]||'ghost';
  turns(W,s,'nobody',[[1638,'blot',{w:5,sec:1}],[1702,'tax'],[1779,'jury'],[1851,'census'],[1893,'stone'],[1934,'mail'],[1976,'elected',{w:5}],[2001,'page'],[2043,'credit'],[2139,late,{w:5}],[2231,'last',{w:6}]],r,(t,k)=>{const J={blot:/parson|sexton|clerk/,tax:/constable|clerk|lawyer/,jury:/lawyer|clerk|shop/,census:/clerk|teacher|school/,stone:/mason|bricklayer|carpenter/,elected:/teacher|lawyer|clerk/,credit:/bank|clerk|programmer|analyst/}[k];const a=(J&&anyAt(W,t,r,s,p=>grownAt(t)(p)&&J.test(jobAt(p,t)||'')))||anyAt(W,t,r,s,grownAt(t));if(a&&k==='page')a.web=1;return a&&{a}});return s};

/* ---------- a bet that nobody has won yet ---------- */
FOLKT.wager=(W,r)=>{const[rock,w]=r.k([['the leaning rock','the rock'],['the old steeple','the steeple'],['the crooked chimney at the mill','the chimney'],['the oak by the bridge','the oak'],['the wall behind the churchyard','the wall'],['the big stone above the ford','the stone']]),[st,st1,many]=r.k([['a cheese','the cheese','cheeses'],['a goose','the goose','geese'],['a pie','the pie','pies'],['a good hat','the hat','hats'],['a barrel of beer','the beer','barrels']]);const s=saga(W,'wager',`The bet about ${w}`,{rock,w,st,st1,many,st0:st1.replace('the ',''),num:numw(2+r.i(8))+' thousand and '+nwords(3+r.i(60))});let A=null,B=null;
  turns(W,s,'wager',[[1622,'made',{b:1,w:5}],[1664,'double',{b:1}],[1743,'will'],[1808,'double',{b:1}],[1861,'law',{b:1}],[1909,'engineer'],[1961,'road',{b:1,w:6}],[2004,'sheet',{b:1}],[2067,'shares'],[2146,'double',{b:1}],[2242,'falls',{b:1,w:7}]],r,(t,k)=>{A=A?nextOf(W,A,t,r,s,grownAt(t,13),[B]):anyAt(W,t,r,s,grownAt(t,20,50));B=B?nextOf(W,B,t,r,s,grownAt(t,13),[A]):anyAt(W,t,r,s,grownAt(t,20,50),[A]);if(!A||!B||A===B)return null;const yrs=Math.floor(t-(s.ev.length?W.E[s.ev[0]].t:t));return{a:A,b:B,x:{yrs}}});
  const l=s.ev.length&&W.E[s.ev[s.ev.length-1]];if(l&&l.x.k!=='falls'){const t=Math.floor(Math.min(W.EB[8]-2,Math.max(l.t+2,yr(W,2242))))+.95;const a=A&&nextOf(W,A,t,r,s,grownAt(t,13))||anyAt(W,t,r,s),b=a&&(B&&nextOf(W,B,t,r,s,grownAt(t,13),[a])||anyAt(W,t,r,s,null,[a]));if(a&&b&&a!==b)sev(W,s,'wager',t,{a,b},{sw:1,w:7,x:{k:'falls',yrs:Math.floor(t-W.E[s.ev[0]].t)}})}return s};

/* ---------- a cup that must never go home empty ---------- */
GRAM(`
~incup
v>three eggs
v>a comb of honey
v>dried peas
v>a handful of salt
t>plums
t>candle ends
t>gooseberry jam
t>a twist of tea
s>boiled sweets
s>coal, for luck
s>a cutting of the geranium
s>two cigars
1>ration sugar
1>a pair of socks, rolled very small
1>toffee
2>macaroni salad
2>green stamps
2>jellybeans, with the black ones taken out
345>brownies
345>the keys, and a note about the cat
345>dog biscuits, marked DOG
m>sourdough starter
m>a mask, hand-sewn
m>basil
y>an hour of charge
y>a real strawberry
y>clean water, all the way to the top
k>matches
k>nine beans
k>a button, washed
g>cherry tomatoes
g>somebody's turn at the good oven, written on a card
w>limes
w>a dry match
z>nothing useful, chosen with care
e>exactly enough walnuts
h>elderberries
`);
const CUPS=['the blue cup with the chip in it','the yellow bowl with the crack','the pewter mug with the dent','the white jug with one blue line','the brown cup with somebody\'s thumb in the glaze','the green bowl that does not sit flat'];
FOLKT.cup=(W,r)=>{const c=r.k(CUPS),s=saga(W,'cup','The cup that never goes home empty',{cup:c,c1:c.split(' ')[2]});s.title=`The ${c.split(' ')[2]} that never goes home empty`;const E=[null,null];let side=0;const L=[1613,1641,1678,1719,1754,1797,1834,1869,1903,1919,1936,1962,1989,2005,2034,2079,2128,2174,2209,2244];
  L.forEach((y,i)=>{const t=yr(W,y)+r.r(-5,5);if(t>W.EB[8]-2)return;for(const q of[0,1])E[q]=E[q]&&inV(E[q],t)?E[q]:E[q]?nextOf(W,E[q],t,r,s,grownAt(t,12,90),[E[1-q]]):q&&E[0]?nextOf(W,E[0],t,r,s,grownAt(t,16,70),[E[0]]):anyAt(W,t,r,s,grownAt(t,16,60));if(!E[0]||!E[1]||E[0]===E[1])return;const a=E[side],b=E[1-side];const k=i===0?'first':y===1919?'broke':y===1936?'late':y===2005?'ask':i===L.length-1?'last':'back';const e=sev(W,s,'cup',t,{a,b:k==='last'?null:b},{sw:1,w:k==='first'||k==='last'?6:k==='back'?3.5:5,c:s.ev.length?undefined:0,x:{k,in:gen(r,'incup',medS(W,t)),yrs:Math.floor(t-yr(W,1613)),n:s.ev.length+1}});side=1-side});return s};

/* ---------- children, marked on a doorpost ---------- */
const tallW=(W,t,cm)=>{const c=eraC(W,t);if('mygwzehkx'.includes(c))return`${Math.round(cm)} centimeters`;const inch=Math.round(cm/2.54),f=Math.floor(inch/12),i=inch%12;return`${numw(f)} foot${i?' '+numw(i):''}`};
FOLKT.marks=(W,r)=>{const s=saga(W,'marks','The marks on the door',{});const M=[];const L=[1629,1661,1694,1738,1776,1819,1854,1890,1922,1951,1958,1979,1994,2016,2049,2088,2137,2181,2214,2248];let own=null,lost=0;
  L.forEach((y,i)=>{const t=yr(W,y)+r.r(-4,4);if(t>W.EB[8]-2)return;let k=i===0?'first':y===1776?'move':y===1958?'paint':y===1994?'strip':y===2137?'sold':i===L.length-1?'last':'next';const kid=!/move|paint|strip|sold/.test(k);const a=kid?nextOf(W,own,t,r,s,kidAt(t,3.5,12.5)):own&&nextOf(W,own,t,r,s,grownAt(t,22,80));if(!a)return;const x={k,n:M.length,yrs:M.length?Math.floor(t-M[0].t):0};let b=null;if(kid){const cm=77+6.2*(t-a.b)+r.r(-5,5);const same=M.filter(m=>Math.abs(m.cm-cm)<2.2&&t-m.t>50);if(same.length&&k==='next'){const m=r.k(same);b=m.p;x.k='same';x.then=Math.floor(m.t);x.tall=tallW(W,t,m.cm);M.push({p:a,t,cm:m.cm})}else{x.tall=tallW(W,t,cm);M.push({p:a,t,cm})}}
    sev(W,s,'marks',t,{a,b},{sw:1,w:x.k==='same'||k==='strip'||k==='last'?5:k==='first'?4.5:3.5,c:s.ev.length?undefined:0,x});own=a});s.x.M=M.map(m=>[m.p.id,Math.floor(m.t),Math.round(m.cm)]);return s};

/* ---------- one game, a move at a time ---------- */
FOLKT.game=(W,r)=>{const g=r.k([['chess','a pawn','mate in one'],['draughts','a man','the last piece'],['chess','a knight','mate in one']]);const s=saga(W,'game','The long game',{g:g[0],pc:g[1],win:g[2],over:r.k(['a hedge','a remark about a hat','who had waved first','a boat','a dog that had died years before'])});let A=null,B=null;
  turns(W,s,'game',[[1689,'begin',{b:1,w:5}],[1727,'move',{b:1}],[1766,'left',{b:1}],[1817,'code',{b:1,w:5}],[1873,'move',{b:1}],[1921,'left',{b:1}],[1959,'move',{b:1}],[2000,'mail',{b:1}],[2052,'engine',{b:1}],[2118,'move',{b:1}],[2176,'left',{b:1}],[2228,'pawn',{b:1,w:7}]],r,(t,k)=>{A=A&&inV(A,t)&&r()<.3?A:A?nextOf(W,A,t,r,s,grownAt(t,11),[B]):anyAt(W,t,r,s,grownAt(t,22,60));B=B&&inV(B,t)&&B!==A?B:B?nextOf(W,B,t,r,s,grownAt(t,11),[A]):A&&nextOf(W,A,t,r,s,grownAt(t,22,60),[A]);if(!A||!B||A===B)return null;if(k==='mail'){A.web=1;B.web=1}const yrs=Math.floor(t-(s.ev.length?W.E[s.ev[0]].t:t)),q=r()<.5?[A,B]:[B,A];return{a:q[0],b:q[1],x:{yrs,took:numw(2+r.i(17)),mv:numw(11+r.i(300))}}});return s};

/* ---------- a clock that is always wrong by the same amount ---------- */
FOLKT.slow=(W,r)=>{const n=3+r.i(15),nw=numw(n),dir=r()<.7?'slow':'fast';const s=saga(W,'slow',`${cap(nw)} minutes ${dir}`,{n:nw,dir,N:n,why:r.k(['a girl who was always late','his mother, who was always late','the baker, who was always late, and had nine children','a man who was to be sentenced at noon'])});
  turns(W,s,'slow',[[1668,'set',{w:5,sec:1}],[1724,'noon',{b:1}],[1790,'sermon'],[1849,'rail',{w:6}],[1887,'vote'],[1933,'mend',{w:5,sec:1}],[1968,'movie',{b:1}],[2000,'zero'],[2054,'phones',{w:5}],[2137,'sync'],[2198,'stop',{w:6}],[2240,'wound']],r,(t,k,own,m)=>{if(k==='rail'&&dir==='fast')k='rail2';const J={set:/clockmaker|smith|tinker/,mend:/clock|janitor|electrician|machinist|smith/,sermon:/parson|sexton/,zero:/programmer|clerk|computer/}[k];const a=(J&&anyAt(W,t,r,s,p=>grownAt(t)(p)&&J.test(jobAt(p,t)||'')))||anyAt(W,t,r,s,grownAt(t));return a&&{a,b:m.b?nextOf(W,a,t,r,s,grownAt(t,16,60),[a]):null,x:{k,yrs:Math.floor(t-(s.ev.length?W.E[s.ev[0]].t:t))}}});return s};

/* ---------- the animal people keep seeing ---------- */
const BEASTS=[{k:'deer',t:'The white deer',nm:'the white deer'},{k:'heron',t:'The heron with one leg',nm:'the heron with one leg'},{k:'pike',t:'The old pike',nm:'the old pike'},{k:'hare',t:'The hare that stands up',nm:'the hare that stands up'},{k:'crow',t:'The white crow',nm:'the white crow'},{k:'fox',t:'The fox with three legs',nm:'the fox with three legs'},{k:'bear',t:'The bear nobody believes in',nm:'the bear'},{k:'owl',t:'The owl at noon',nm:'the owl that comes at noon'},{k:'moth',t:'The moth as big as a hand',nm:'the great moth'},{k:'horse',t:'The horse with nobody on it',nm:'the horse with nobody on it'}];
const beastOf=W=>W.beast||(W.beast=BEASTS[hx(W.seed,0xBEA5)%BEASTS.length]);
/* ---------- one line of animals ---------- */
const PETK=[{k:'dogs',t:'The brindle dogs',one:'a brindle pup',look:'one ear up and one ear down',all:'the brindle dogs'},{k:'dogs',t:'The dogs with one blue eye',one:'a pup with one blue eye',look:'one blue eye and one brown',all:'the dogs with one blue eye'},{k:'dogs',t:'The dogs that won’t bark',one:'a pup that would not bark',look:'a way of opening its mouth and thinking better of it',all:'the dogs that would not bark'},{k:'cats',t:'The cats with six toes',one:'a kitten with six toes',look:'six toes on every foot',all:'the cats with six toes'},{k:'cats',t:'The cats with one white foot',one:'a black kitten with one white foot',look:'one white foot, the left one',all:'the cats with one white foot'},{k:'tort',t:'The tortoise',one:'the tortoise',look:'a chip out of the shell the shape of a boot heel',all:'the tortoise'},{k:'hens',t:'The speckled hens',one:'a speckled chick',look:'one feather that would not lie down',all:'the speckled hens'},{k:'pigeons',t:'The pigeons that come back',one:'a blue pigeon',look:'a ring of green at the neck',all:'the pigeons'}];
const TORTN=['Clement','Hannibal','Mrs. Pell','Patience','The Bishop','Old Tom','Lightning','Ezekiel','Duchess'];

/* threads are called after the people in them, once it is known who those were */
function retitle(W){const P=i=>W.P[i],N=(s,i)=>nameAt(W,P(i),s.ev.length?W.E[s.ev[0]].t+.1:0),T_={late:s=>s.x.d&&`A letter for ${N(s,s.x.d)}`,keybox:s=>s.x.a&&`${N(s,s.x.a)}’s box`,tune:s=>{const n=TUNEN(W,W.EB[5]-.1);return n?`The tune they called “${n.replace(/^the /,'The ')}”`:'The tune with no name'},locked:s=>`The doors at ${W.house.mill.sur}’s`,marks:s=>{const e=W.E[s.ev[0]];return e&&`The marks on the ${nmAt(W,P(e.r.a),e.t)[1]} door`},game:s=>{const e=W.E[s.ev[0]];return e&&`The game between the ${plur(nmAt(W,P(e.r.a),e.t)[1])} and the ${plur(nmAt(W,P(e.r.b),e.t)[1])}`},haunt:s=>s.x.a&&`${P(s.x.a).f} and ${P(s.x.b).f}, each other’s ghosts`};
  for(const s of W.saga){const f=T_[s.fam],t=f&&f(s);if(t)s.title=t}}

/* which of them this valley has */
const FOLKW={beast:1,dogs:1,cake:1,joke:1,saying:1,rhyme:.9,proph:.9,watch:.7,haunt:.8,same:1,knock:1,nobody:1,wager:1,cup:1,marks:1,game:.9,slow:1};
function folk(W,r){beastOf(W);const pool=Object.entries(FOLKW),n=8,out=[];while(out.length<n&&pool.length){const k=r.w(pool.map((x,j)=>[j,x[1]]));out.push(pool.splice(k,1)[0][0])}return out}
