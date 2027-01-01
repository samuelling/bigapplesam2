/* ============================================================
   Sam, Emma, Emmy, Maya and Everett; and, across the way, Matt and
   Jenn and the two cats.

   Sam is the one person in the valley who does not age. He is there
   when the first people come down to the river, and there after the
   last of them has gone. Every era he goes by another kind of apple;
   every era the others turn up again, and have no idea. They get long
   lives, easy deaths and only the gentle stories. When one goes, the
   others know the way.
   ============================================================ */
/* [from, to, Sam's name, his work, Matt's name, Matt's work, Emma's work, Jenn's work] */
const CAMEO=[
 [1584.25,1648,'','woodcutter','','maker of whistles','she who asks the old ones','keeper of bees'],
 [1655,1706,'Costard','ferryman','Warden','clock and whistle maker','leech and listener','seedswoman'],
 [1714,1768,'Pippin','ferryman','Bosc','maker of automata','physician to forgetful persons','bookseller'],
 [1781,1836,'Russet','gravedigger and gardener','Seckel','builder of barrel organs','physician to forgetful persons','map colorist'],
 [1849,1908,'Baldwin','lamplighter','Bartlett','professor of mental philosophy','doctor of memory','botanist'],
 [1919,1977,'Winesap','elevator operator','Anjou','radio man','doctor of memory','librarian'],
 [1984,2031,'Ling','professor of vision science','Crump','professor of cognitive psychology','neuropsychologist','editor'],
 [2041,2090,'Gala','rooftop gardener','Comice','instrument builder','neuropsychologist','seed librarian'],
 [2099,2160,'Crabbe','unlicensed gardener','Forelle','builder of illegal instruments','keeper of other people\'s memories','bee smuggler'],
 [2167,2400,'','man by the tree','','mender of things that hum','she who asks the old ones','keeper of bees']];
const KIDJOB={maya:['bird watcher','fowler who lets them go','keeper of the aviary','painter of birds','ornithologist','bird warden','ornithologist','bird warden','keeper of the last birds','lookout for birds'],
  emmy:['reader aloud','reader aloud','circulating librarian','bookbinder','illustrator of novels','illustrator of novels','illustrator','illustrator','keeper of paper books','reader aloud'],
  everett:['maker of games','maker of games','toymaker','toymaker','inventor of games','inventor of games','game designer','game designer','unlicensed game designer','maker of games']};
const CLOOK={sam:{sk:2,hr:0,ey:0,bd:1,mg:0,mk:0,s:1},emma:{sk:1,hr:2,ey:1,bd:1,mg:0,mk:0,s:2},emmy:{sk:2,hr:1,ey:0,bd:0,mg:0,mk:0,s:3},maya:{sk:2,hr:0,ey:0,bd:0,mg:0,mk:0,s:4},everett:{sk:2,hr:1,ey:0,bd:1,mg:0,mk:0,s:5},matt:{sk:1,hr:2,ey:1,bd:1,mg:0,mk:0,s:6},jenn:{sk:1,hr:2,ey:1,bd:1,mg:0,mk:0,s:7}};
const SCENES=['game','bird','read','clock','engine','wall','sheet','bones','hammock','cats','supper','game','bird','engine','garden','sheet'];

function cameo(W){
  const r=mk(hx(W.seed,616)),s=saga(W,'sam','The same man',{}),f=saga(W,'again','They come again',{});W.sams=[];W.cams=[];
  const put=(t,fn)=>at(W,t,(W,t2)=>fn(t2));
  const one=(nm,key,g,t,age,l,job)=>{const p=person(W,{f:nm,l,g,b:t-age,tr:{sam:[74,16,14,88,82,36,42,66],emma:[82,22,44,86,80,30,20,74],emmy:[62,40,48,76,84,24,38,66],maya:[80,24,40,86,86,34,28,58],everett:[70,46,62,80,92,18,8,94],matt:[70,26,40,84,92,18,30,90],jenn:[80,24,38,86,70,26,20,76]}[key],look:{...CLOOK[key]},cl:2,folk:FOLK[0]});
    p.cam=key;p.keep=2;p.nowed=1;p.or=0;p.lit=1;p.star=1;p.arr=t;p.dc='old age';enter(W,p,t);p.job='';if(job)setJob(W,p,job,t,null);p.want={k:'quiet',t};W.cams.push(p);return p};
  const home=(h,t,near0)=>{/* the nearest empty rooms to the tree */W.homeless=W.homeless.filter(x=>x!==h);let b=0,bs=1e9;for(const u of W.vac){const q=W.B[W.U[u].b];if(q.y1<Infinity||LAND.has(q.k))continue;const d=Math.abs(q.n+q.cw/2-near0)+(q.row?3:0)+Math.abs(W.U[u].w*W.U[u].h-(h.ms.length>3?2:1))*1.5+W.U[u].f*.02;if(d<bs){bs=d;b=u}}
    if((!b||bs>9)&&can(W,W.y)<1745){const q=build(W,can(W,W.y)<1640?'hut':'cottage',t,{empty:1,cx:-near0,spread:3,jit:1});if(q)b=q.us[0]}
    if(b)moveHH(W,h,b,t);else{h.t=t;W.homeless.push(h)}};
  const sc=(t,k,ro,o={})=>{const e=sev(W,f,'cam',t,ro,{sw:.5,w:o.w||3,c:o.c,lot:o.lot,x:{k}});return e};
  /* which of his lives fit into this cycle's years: the first, the homepage one and the last always do */
  const plan=[];CAMEO.forEach((C,i)=>{const A=i?yr(W,C[0]+r.r(-2,2)):W.sh+C[0],must=i===0||i===6||i===9;let D=i===9?W.EB[8]+60:Math.max(yr(W,C[1]+r.r(-3,3)),A+54+r()*8);let p=plan[plan.length-1],a=A;if(p&&A<p.D+3){if(!must)return;if(p.D+4<yr(W,i===6?1996:2230))a=p.D+4;else{if(p.i)plan.pop();else p.D=A-3}}plan.push({i,C,A:a,D:Math.max(D,a+54)})});
  plan.forEach(({i,C,A,D},pi)=>{const nx=plan[pi+1];const[a0,d0,sl,sj,ml,mj,ej,jj]=C,X={};
    put(A,t=>{const p=X.sam=one('Sam','sam','m',t,46,sl,sj);p.sam=i+1;p.d0=W.sh+3000;p.or=0;if(i===0)p.b=t-46;W.sams.push(p);X.h1=household(W,[p],t);home(X.h1,t+.01,-3);sev(W,s,'cam',t,{a:p},{w:i?4:6,c:0,lot:lotAt(W,0,-1).i,x:{k:'sam'}})});
    const tE=A+(i===0?7.4:5+r()*3);
    put(tE,t=>{const p=X.emma=one('Emma','emma','f',t,r.r(27,33),'',ej);p.d0=Math.min(D-4-r()*3,p.b+96);sc(t,'emma',{a:X.sam,b:p},{w:6,lot:lotAt(W,0,-1).i});joinHH(W,p,X.h1,t);p.are=ev(W,'arrived',t-.001,{a:p},{w:.5,x:{from:'up the river',why:'no reason she could think of',folk:'hill'}}).id;
      put(t+.3+r()*.6,t2=>{const u=union(W,X.sam,p,t2,'wed',null);bond(W,X.sam,p,'love',12,t2);const e=ev(W,'wed',t2,{a:X.sam,b:p},{x:{kind:'wed',met:'the apple tree'},w:4});u.e=e.id;e.x.u=u.id})});
    put(tE+1+r()*2,t=>{const m=X.matt=one('Matt','matt','m',t,r.r(33,45),ml,mj),j=X.jenn=one('Jenn','jenn','f',t,r.r(32,43),'',jj);m.d0=Math.min(D-1,m.b+93);j.d0=Math.min(D-.5,j.b+95);X.h2=household(W,[m,j],t);home(X.h2,t+.01,2);const u=union(W,m,j,t-6,'wed',null);bond(W,m,j,'love',12,t);if(X.sam)bond(W,m,X.sam,'best',12,t);
      const e=sc(t,'matt',{a:m,b:j,c:X.sam},{w:5});m.are=j.are=e.id;m.from=j.from='up the river'});
    const ks=r.sh([['Maya','maya','f'],['Emmy','emmy','f'],['Everett','everett','m']]);ks.forEach(([nm,key,g],n)=>put(tE+2+n*1.7+r(),t=>{const p=X[key]=one(nm,key,g,t,key==='everett'?r.r(5,7):r.r(8,11),'','');p.job='';joinHH(W,p,X.h1,t);p.d0=i===9?W.sh+3000:p.b+88+r()*9;const e=sc(t,key,{a:p,b:X.sam,c:X.emma},{w:5});p.are=e.id;p.from='up the river';
      /* there is never more than one of anybody: the old one goes back up the river before the new one comes down it */
      if(nx&&p.d0>nx.A-.6){const tg=nx.A-.8-r()*2.6;put(tg,t2=>{if(here(p)){const e2=sc(t2,'gone_'+key,{a:p},{w:5,lot:lotAt(W,0,-1).i});depart(W,p,t2+.002,'up the river',{c:e2})}})}
      put(p.b+14.6,t2=>{if(here(p))setJob(W,p,KIDJOB[key][i],t2,null)})}));
    /* ordinary days, every three or four years */
    const S=r.sh(SCENES);let n=0;for(let t0=tE+8;t0<Math.min(D-4,W.EB[8]-2);t0+=2.6+r()*2.4){const k=S[n++%S.length];put(t0+(k==='bones'?.74-(t0%1):k==='hammock'?.55-(t0%1):0),t=>{const P=q=>X[q]&&here(X[q])?X[q]:null,m=P('matt'),j=P('jenn'),e=P('emma'),sm=P('sam');
      const ro={game:{a:P('everett'),b:P('emmy')||P('maya')},bird:{a:P('maya'),b:P('everett')},read:{a:P('emmy'),b:P('everett')},clock:{a:e},engine:{a:m,b:j,c:sm},wall:{a:sm,b:m},sheet:{a:sm,b:m},bones:{a:sm,b:P('everett')},hammock:{a:sm,b:e},cats:{a:j,b:m},supper:{a:e,b:j,c:sm},garden:{a:sm,b:e}}[k];if(ro&&ro.a)sc(t,k,ro)})}
    /* and how each of them goes */
    for(const key of['emma','matt','jenn','maya','emmy','everett'])put(D+60,()=>{});
    if(i<9)put(D,t=>{const p=X.sam;if(here(p)){const e=sev(W,s,'cam',t,{a:p},{w:5,lot:lotAt(W,0,-1).i,x:{k:'off'}});depart(W,p,t+.002,'up the river',{c:e,takes:1})}});
  })}
/* the day one of them dies gets its own line */
const kill1=kill;kill=function(W,p,t,cause,o={}){if(!p.cam)return kill1(W,p,t,cause,o);if(!here(p))return null;const e=kill1(W,p,t,'old age',{...o,w:5,c:0,s:0});if(e){e.ty='cam';e.x={k:'died_'+p.cam,cause:'old age'};const f=W.sg.again;if(f){f.ev.push(e.id);e.sg=f.id}}return e};
const newWorld1=newWorld;newWorld=function(seed,cyc,prev,opt){const W=newWorld1(seed,cyc,prev,opt);const S=W.sagas;W.sagas=W=>{S(W);cameo(W)};return W};
DK.cam='k';

BANK(String.raw`
=cam
s.sam v>When they came down to the river there was a man already sitting on the bank. He said his name was Sam, and the water was good, and to mind the step.
s.sam ts1>A man called {a} came and took up work by the apple tree. Several people thought he had always been there.
s.sam 2>{a} came to town. The elevator was waiting, he said. 
s.sam 345>{a} came to town to study how people see. ("Ling?" somebody said. "It's a kind of apple," he said.)
s.sam my>{a} was up on the roof by the tree one morning, with a trowel. He had no papers. He had apples.
s.sam k>Sam was by the tree. He had a bucket. Nobody had seen him come.
a.sam There are people. I had forgotten how loud they are. I have put my good coat on.
w.sam There's a Sam down by the tree. My grandmother said there was always a Sam by the tree. [She said he gave her an apple.|I said it must be a family.]
s.emma {a} met {b} under the apple tree. He had met her before. She had not met him.
a.emma There she is.
b.emma v>There is a man by the tree who looked at me as if I were late. I said so. He said, "A bit."
b.emma t>A Mr. Sam, by the apple tree, asked what had kept me. I never saw him before in my Life. I told him, the Mud.
b.emma s>I met a man under the apple tree who finished my sentence. It was a long one. It had a subordinate clause.
b.emma 12>He said, "I know how this sounds." It sounded like a line. I've heard worse. I stayed till dark.
b.emma 345>I met someone. He's weird about stripes. He said, "You always sit on that side," and I said, "We've never met," and he said, "Right."
b.emma m>met a man on a roof. he had already poured two glasses. i said who's the other one for and he said "sorry i got ahead of myself"
b.emma y>He isn't in the registry. He knew what I'd order. I checked myself for leaks. There weren't any.
b.emma k>There was a man by the tree. He'd put his coat down on the dry side, for two.
s.matt {a} and {b} moved in across the way, with two cats, one grey and one black, and something large under a cloth. {a} was already arguing with {c} as he came up the path.
a.matt {c} says we haven't met. He said it as if he was checking.
b.matt We have moved. The cats went in first and sat where they meant to sit, as though they'd had the place before.
c.matt It's Matt. He's got it under a cloth again.
w.matt New people by the tree: {a} and {b}. Two cats. There is something in the front room that hums, and it isn't either of them.
s.maya {a} came along the river with her head back, following a bird, and stayed.
a.maya It was a small brown one. It went in at the window of this house, so I did too. They were having [soup|toast]. They'd set a place.
c.maya There's a girl at the table. She said, "Shh," to all of us, and pointed at the curtain rail. I don't know how we managed before.
w.maya There's a girl at Sam and Emma's now. Maya. She told me there's a [wren|thrush|goldfinch] in my own gutter. Thirty years I've had that gutter.
s.emmy {a} came up the road, reading, and walked into Sam and Emma's gate. She finished the chapter before she looked to see whose it was.
a.emmy I walked into a gate. A woman came out and said, "Is it a good one?" I said, "It's the part with the dragon." She said, "Then come in and finish it."
c.emmy Emmy has the bed by the window. She has read everything in the house. She has started on the [almanac|cookery book|instructions].
w.emmy That girl of Sam and Emma's walks the whole length of the street reading. She's never once fallen down. People move.
s.everett One morning {a} was under Sam and Emma's table. He asked whose turn it was.
a.everett I was under the table because that is BASE.
c.everett There's a small boy under the table. He says he's been there for ages and we're very slow.
w.everett The new boy at Sam's is called Everett. He's explained the rules to me twice. I'm out, it seems. I've been out since Tuesday.
s.game v>{a} made up a game in which one person is the pig and everyone else is an acorn. It had fourteen rules by dark.
s.game t>{a} invented a game in which every player is a turnip, and the winner is whoever is eaten last.
s.game s>{a} invented a game in which you are a snowman and have to get to the other side of July.
s.game 12>{a} invented a game where you're a chocolate chip and there are Bad Guys, and then a level that is _really_ hard.
s.game 345>{a} invented a game where you are an animal, and on every level something falls on you.
s.game m>{a} made a game where you are a soccer goalie, but the goal is a toilet. Two hundred million people played it.
s.game y>{a} made a game with nothing in it to buy. The company's inspectors played it for an hour, looking for the catch.
s.game k>{a} made up a game in which you are the last potato. Even the grown-ups played.
a.game You can't do that because it's LAVA. It wasn't lava before. It is now.
a.game I've thought of a better rule. It's the same as the old one but I win.
b.game Everett's new game. I asked how you win and he said, "You don't _win_, you get to the next one."
w.game The whole street's playing Everett's game. I saw the [blacksmith|constable|mayor|super] being a [pig|turnip|snowman], very seriously.
s.bird {a} heard a bird she did not know, and was out until dark, and came home with its song and not its name.
s.bird m>{a} counted eleven goldfinches in the tree, and then the alarm went for the air, and she stayed out and counted twelve.
s.bird y>{a} found a real one. It was in a vent on 40. She told nobody where.
s.bird k>{a} wrote down the birds that had come back. It took two pages. She had to sharpen the pencil.
a.bird It goes: up, up, down, and then as if it had thought of something. I have asked everybody. Nobody else heard it.
a.bird Thirty-one kinds this [week|month]. I do not count the hens.
b.bird Maya says it's a real bird and I can't be it in the game.
w.bird Maya from by the tree told me to stop, and I stopped, and there was a [heron|hawk|white owl]. I'd have walked straight past it. I think I've been walking straight past them all my life.
s.read {a} read until the light went, and then by [the fire|candle], and then from memory.
s.read 12>{a} finished the last book in the branch library and asked what else they had.
s.read 345>{a} read nine hundred pages about a dragon and a duke in two days, and would not say how it came out.
s.read my>{a} found a paper one. She read it under the blanket with a light, because of the noise the pages made.
s.read k>{a} read aloud by the fire, and forty people who had nothing else to do that evening leaned in.
a.read Do NOT tell me what happens.
a.read He is a duke _and_ he's the dragon. I knew it. I knew it from the gloves.
b.read Emmy does all the voices. I like the dragon. I like it when he's wrong.
w.read You can set your clock by it: Emmy's window, last light on the street. She turned a page, and I thought, all right, and I read one too.
s.clock v>{a} asked the old ones to say the months backward. It was not a test, she said. Most of them began to cry at March, and she held their hands.
s.clock ts>{a} went round to the old people and asked each of them to draw her a clock.
s.clock c>{a} asked an old man to remember three words: _apple, table, penny_. An hour later he could not find them. So she told him, and they both laughed, and she wrote it down.
s.clock m>{a} sat with a woman who had forgotten her own street. {a} described it to her, house by house, until they got to the right door.
s.clock y>{a} sat with people who had sold too many memories, and helped them find the edges of what was left.
s.clock k>{a} asked the old ones what they remembered. She wrote it all down. It was most of a city.
a.clock He drew me a clock with all the numbers on the one side. I said, "What time is it?" He looked at it. "Late," he said. He was quite right.
a.clock Three words. Everyone gets three words. I always use _apple_. I don't know why I always use _apple_.
w.clock Emma came and asked Mother things. She does it as though Mother were the one who knew, and she'd only come to find out.
s.engine v>{a} put a row of pots on the mill race, so that the creek played them. It knew four notes. {c} could not be got away from it.
s.engine t>{a} built a cabinet that wrote the letter M, and then, after some adjustment, would not stop.
s.engine s>{a} built a barrel organ that was played by the weather. In a dead calm it was unbearable.
s.engine 12>{a} wired the lobby radio to the elevator, so that {c} could play it by going up and down.
s.engine 345>{a} made a box with forty knobs. Turning any one of them changed a different one. He called it finished.
s.engine m>{a} made an instrument out of other people's thermostats. 
s.engine y>{a} built a thing that turned the sound of the ads into something you could dance to. It was illegal in two ways.
s.engine k>{a} got a hum out of the old wires. It was one note. People came from three streets away to sit in it.
a.engine It does the thing. I don't know _why_ it does the thing. I've written down what I had for lunch.
a.engine {c} came over to "look at it for a minute." We had breakfast.
b.engine It's three in the morning, and it is going _whoooom_. I said, "Is that the good one or the bad one?" He said, "I don't know yet!" He was so happy.
c.engine Matt's built it again. It's the same one every time. It's always better.
w.engine There's a noise from Matt's. It's not music, but it's thinking about it.
s.wall {a} has been building the same dry stone wall since before anyone can remember. He puts up a yard a year. It doesn't go round anything.
a.wall One on two, two on one. I found a stone today that I put in in {y=1612}. It still fits.
b.wall I asked Sam what the wall's for. He said, "It's for later." We moved one rock for four hours. I think it was the best day of the year.
w.wall Sam's at his wall. There's a bit of it that's so old it's got a tree growing out of it, and he says, "Oh, yes, I did that bit quickly."
s.sheet v>{a} and {b} pinned a folded sheet to the apple tree, with small strange things written on it. The parson took it down. By then everybody had read it.
s.sheet t>{a} and {b} printed one sheet, folded into eight pages, and left it on the seats of the coach. It had a riddle in it, a tune, and a picture of a goose.
s.sheet s>{a} and {b} put out their sheet again: one piece of paper, folded to eight pages, sold for nothing. The {press} called it "of no discernible purpose."
s.sheet 12>{a} and {b} ran off two hundred copies on the office mimeograph. One sheet, folded, eight pages of weird little things. They left them in phone booths.
s.sheet 345>{a} and {b} put out another megaZINE: one sheet of paper, folded to eight pages, full of weird little things, and a code in the corner.
s.sheet m>{a} and {b} printed it on paper, to annoy the algorithm. One sheet, eight pages.
s.sheet y>{a} and {b} were fined for distributing unmonetized paper. Somebody had kept one. Then somebody copied it.
s.sheet k>{a} and {b} chalked the new issue on eight bricks.
a.sheet Issue something. We've never kept count.
b.sheet Sam wanted the goose on the front. I wanted it on the back. We folded it the other way, and now it's both.
w.sheet I found one of those folded sheets on the [bench|seat|stairs]. It's got a maze on it, and I've been in it since four.
s.bones v>In the autumn {a} set sheep's skulls along his fence with red rushlights in them. The parson asked him to take them in. He added one.
s.bones ts>In the autumn {a} put his bones out: a whole row of them along the front, lit red. He begins in September. The neighbors have stopped writing to the {press}.
s.bones c>{a} started putting the skeletons out in September. There were forty by October, and red lights. People drove in from other towns.
s.bones m>{a}'s skeletons went up in September. The homeowners' app sent him nine notices. He hung them on the skeletons.
s.bones y>{a} put out the skeletons. They were the only ones on the block that weren't advertising.
s.bones k>{a} put the plastic bones out, with a red lamp behind. It wasn't meant to be frightening. It was to show somebody lived there.
a.bones It's nearly September.
b.bones We did the bones. I did the one with the hat. He's called Gary. I don't know why he's called Gary. He just is.
w.bones Sam's got his skeletons out already, red lights and all. [The little ones go home the long way round to see them.|It's early. It's always early.|I pretend to disapprove. I've moved my chair to where I can see.]
s.hammock All of them went out to the pond and slung hammocks between the trees, and by three o'clock the whole family was asleep in the air.
a.hammock Counted five of them, swinging. I've counted five of them, swinging, more times than I can say. I never skip it.
b.hammock Everyone asleep up in the trees like a lot of washing. I stayed awake on purpose for a minute, to have it.
w.hammock Went by the pond and there was Sam's whole household hung up between the pines, snoring. It looked like the best idea anyone ever had.
s.cats The grey cat is Professor and the black one is Mochi. They have been {b}'s and {a}'s for as long as anybody has lived here, and nobody has ever liked to do the sum.
a.cats Professor sits on whatever Matt is working on. Mochi sits on whatever Professor is working on.
b.cats The cats have been looking at the same corner since noon. Both of them. In shifts.
w.cats One of Jenn's cats was on my sill. The grey one. It looked at my accounts for a while, and then at me.
s.supper The two households ate together, as they did every week, with one chair too few and both cats on the table.
a.supper Matt and Sam had the argument again. It's the one about whether you can see a thing you haven't looked at. I asked Jenn how long they've been having it, and she said, "Since soup."
b.supper Supper at theirs. Everett was the salt. Nobody else was allowed to be the salt.
c.supper Nine chairs. I've been waiting [four|eleven|thirty] years for the noise this table makes.
w.supper You can hear the lot of them from the road. It's always somebody laughing and somebody saying, "But _listen_."
s.garden {a} planted out the bed by the tree, [tomatoes|foxgloves|beans] on the sunny side, exactly where he'd had them the last time.
a.garden Same bed. Same worms, I shouldn't wonder.
b.garden He's out there talking to the beans. I asked what he says to them. "Names, mostly."
w.garden Sam gave me a cutting. He said, "That's off your great-grandmother's." I said I didn't think she gardened. He said, "No, she took one of mine."
s.died_emma {a} died, very old, in her own bed, having asked everyone in the room to remember three words for her.
s.died_matt {a} died, very old, in his workshop. Something in there went on playing until Thursday, and nobody could find how to turn it off, or wanted to.
s.died_jenn {a} died, very old, with both cats on the bed. They had been there since Tuesday. They had known.
s.died_maya {a} died, very old, early in the morning, with the window open so that she could hear who was up.
s.died_emmy {a} died, very old, with eleven pages left. Somebody sat and read them to her, and did the voices.
s.died_everett {a} died, very old, in the middle of explaining the rules. It was somebody else's turn.
w.died_emma Emma died. She'd sat with every old person on this street, and when it came to it the whole street sat with her. The words were _apple, table, penny_. We've all been saying them.
w.died_matt Matt's gone. They've left the window of the workshop open. I don't think it's for the air.
w.died_jenn Jenn's gone. I saw the two cats go off up the river path together that evening, tails up, like they'd an appointment.
w.died_maya Maya's gone. There were so many birds in the tree this morning that you could not see the tree.
w.died_emmy Emmy's gone. Nobody'll tell me how the book came out. They say I've got to read it.
w.died_everett Everett's gone. The children have chalked the whole street for him, and we've all got to go round.
s.gone_maya {a} heard a bird from up the river that she had never heard before, and packed a bag, at {a.agew}, and went to see.
s.gone_emmy {a} got to the last page, and put the book on the shelf where it went, and took the boat up the river.
s.gone_everett {a} said that it was somebody else's turn, and took the boat up the river, at {a.agew}, to see what was round the bend.
a.gone_maya It went up, and then it went up again at the end, like a question. I've got my good shoes on. I'll be back when I've seen it.
a.gone_emmy I've left a marker in it, for whoever is next. I've left markers in all of them.
a.gone_everett I've left the rules in the box. There's one rule that I've not told anybody. They'll find it.
w.gone_maya {a} has gone up the river after a bird. At {a.his} age! She waved with the field glasses.
w.gone_emmy {a} has gone. I went in, and the lamp was still warm, and every book was back in its place, and one of them had my name in it.
w.gone_everett {a} has gone up the river. He left a box on the step, and the children have been round it all day, and not one of them has opened it.
s.off {a} shut the gate, put on his good coat, and went off up the river with a small bag. He told them he'd see them later. He always did.
a.off See you later.
w.off Sam's gone. He's left the gate shut and the wall one stone higher. [My mother says not to fret, there'll be another.|He told me, "Same time next," and then he thought about it, and said, "Well. Next."]
`);
