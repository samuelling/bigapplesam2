/* ============================================================
   The big nights again, in this valley's version: what was roasted on
   the ice, what the elephant ate, which lift it was. Everybody who
   mentions the night agrees about the details, because the details are
   drawn once, from the seed.
   ============================================================ */
const PUBD={fire:{at:['the chandler\'s','the bakery','the inn','the ropewalk','the tallow shed','a house where nobody was in']},comet:{n:['nine','eleven','six','thirty','seventeen']},strike:{wk:['eleven','fourteen','nineteen','ten','thirteen']},blackout:{time:['9:34','8:17','7:52','9:09','8:41','10:03']},blizzard:{in:[['thirty-one',31],['twenty-six',26],['thirty-eight',38],['twenty-nine',29],['forty',40]]},outage:{d:[['nine',9],['eleven',11],['eight',8],['twelve',12]]},incorporated:{day:['Monday','Thursday','Friday','Wednesday']},rain:{d:['two','three','four']},liftfall:{lift:['9','14','6','22','31','3']},
  cold1:{mon:['June','July']},lights:{col:['green and red','red, and then white','green, with a hem of violet','all the colors of a bruise'],like:['silk','somebody turning over in bed','a great many pages','sand going through a sieve']},frostfair:{roast:['an ox','a pig','a whole sheep','a side of beef'],b:['a printing press','a barber','a man with a telescope','a coffee tent','a pulpit on runners'],c:['a bear','a dancing dog','a learned pig','two acrobats','a wedding']},elephant:{hat:['hat','wig','bonnet','straw hat']},balloon:{end:['was blown into the next county','came down in a duck pond','was not heard from until Thursday','landed on the asylum, where they were very kind to him','dropped his lunch on the mayor','was last seen looking for something in the basket']},bigshow:{time:['eight o\'clock','half past seven','six o\'clock','nine o\'clock, an hour late']},smog:{d:['five','four','six','eight']},garbage:{wk:[['nine',61],['seven',47],['eleven',74],['eight',54]],mon:['July','August']},voice:{time:['9:14','7:02','8:30','11:11','10:45'],said:['I think we should talk','There\'s something I\'ve been meaning to say','We should probably have a conversation about this']},takedown:{y:['eleven','nine','fourteen','seven']},lastmeeting:{n:['nineteen','fourteen','twenty-six','eleven','seventeen']},regatta:{win:['a bathtub','a dresser drawer','a church door','a refrigerator','a pulpit','a grand piano lid']},kindness:{day:['Monday','Thursday','Sunday']},enoughvote:{day:['Tuesday','Thursday','Wednesday'],about:['drains','bus shelters','hedges','pigeons','the noise'],n:['four','two','seven','nine']}};
const NEXTD={Monday:'Tuesday',Thursday:'Friday',Sunday:'Monday',Tuesday:'Wednesday',Wednesday:'Thursday',Friday:'Saturday'};
/* one detail of one public event, for good */
function pubD(W,k,f){const D=PUBD[k];if(!D)return'';const get=q=>{const A=D[q];return A?A[hx(W.seed,hs(k+q))%A.length]:undefined},one=q=>{const v=get(q);return Array.isArray(v)?v[0]:v};
  if(f==='inn'||f==='dd')return String(get(f==='inn'?'in':'d')[1]);if(k==='garbage'&&f==='day')return String(get('wk')[1]);if(f==='next')return NEXTD[one('day')]||'the next day';if(f==='saidl')return one('said').toLowerCase();if(f==='WIN')return one('win').replace(/^an? /,'').toUpperCase();
  const v=one(f);if(v!==undefined)return v;const l=f.toLowerCase();return one(l)!==undefined?one(l).replace(/^(an?|the) /,'').replace(/\b[a-z]/g,c=>c.toUpperCase()).replace(/ Of /,' of '):''}
const tok3p=tok;tok=function(k,x){const m=/^pd\.([A-Za-z]+)(!)?$/.exec(k);if(m){const v=pubD(x.W,x.e&&x.e.x.k,m[1]);return m[2]?cap(v):v}return tok3p(k,x)};
BANK(String.raw`
=pub
s.wolves The snow came in November and the wolves came with it. {cdead} died before the thaw.
s.wolves It was so hard a winter that the wolves sat on the green in the daytime. {cdead} died.
s.sickness The sickness went from house to house all that summer, and {cdead} went with it.
s.sickness They chalked the doors that summer. {cdead} died, and among them was the man with the chalk.
s.flood The river got up in the night. {cdead} drowned, and there were fish in the pews.
s.flood There was a flood. {cdead} drowned. The ones who were left had been in the apple tree.
s.pox The smallpox came in on a coat. {cdead} died of it. The rest were marked, or said that they weren't.
s.pox They took down the mirrors that year. {cdead} died of the smallpox.
s.war1 They sent {cwentl} to the war in the south, where nobody from here had ever been. {cdead} did not come back.
s.war1 There was a war in the south. {cwent} went to it from here. It was won twice, and {cdead} did not come back.
s.fire On the night of the great fire you could read by it a mile away. {cburn!} houses went, and {cdead} people.
s.fire A fire got out at {pd.at}, and by the morning there were {cburn} houses fewer, and {cdead} people.
s.riot It was nine pence for a loaf. By the evening there was not a window left in the hall.
s.riot Somebody got up on a barrel and said what bread cost, and the whole street went to see the mayor.
s.comet There was a star with its hair down over the hill for {pd.n} nights. The hens stopped laying, and two people got married.
s.comet A comet came, and stayed {pd.n} nights, and went off again without explaining itself.
s.cholera The cholera took {cdead} in one summer. Somebody drew it on a map, and it was the pump.
s.cholera {cdead!} died that summer, of a glass of water.
s.war2 They sent {cwentl} down the river to the war on flat boats, with a band. {cdead} did not come back.
s.war2 The river war. They read the names out from the steps, and there were {cwentl} who went and {cdead} who didn't come back.
s.millfire There was a fire at the mill, and the doors had been locked to save time. {cdead} died.
s.millfire The mill burned with the people in it. {cdead} died. The whistle went at six, as usual.
s.strike Nobody went in to work for {pd.wk} weeks. You could hear birds.
s.strike They struck for a window that opened and four cents. It took {pd.wk} weeks.
s.crash The crash. At noon the bank was a bank, and by one it was a building with a crowd in front of it.
s.crash All the money went, between eleven and one. Nobody saw where.
s.flu The influenza went for the strong ones, and took {cdead}.
s.flu They closed the school, the church, and, after a week's thought, the saloons. The influenza took {cdead}.
s.war3 {cwent} went to the long war from the streets here. There was a star in the window for each, and {cdead} of them were changed for gold.
s.war3 The long war. {cdead!} of the {cwentl} who went did not come back. When it was over people kissed whoever was nearest.
s.blackout At {pd.time} one hot evening every light in the city went out, and the whole street said "Oh."
s.blackout There was a night with no lights, from {pd.time} until morning. People pointed at the stars as if they had just been put up.
s.blizzard {pd.in!} inches came down in a day and a night, and people went in and out by the second floor.
s.blizzard It snowed {pd.in} inches. A man on skis was seen on the avenue, and tipped his hat.
s.hush Everybody was asked to stay indoors, and did, and banged on pots at seven. {cdead} people from these blocks died of it.
s.hush That was the spring when you could hear the traffic lights change. {cdead} people from these blocks died.
s.flood2 The sea got as far as the fourth stair. {cdead} drowned, and most of them lived in basements.
s.flood2 The water came up through the lobbies. {cdead} drowned. Somebody went round in an inflatable swan.
s.heat It was 118 at midnight. {cdead} died that week, nearly all of them old, with the windows shut.
s.heat For a week it was too hot to be alive. {cdead} people weren't, by the end of it, and somebody had thought that somebody else had looked in.
s.outage Everything stopped for {pd.d} days, and they found out who knew how to do anything.
s.outage There was a week and a bit with no power, and no water, and a choir.
s.incorporated It was announced on a {pd.day} that the city was now a company, and that everybody was an asset.
s.incorporated They sold the city, to itself. There was a certificate each, and cake.
s.rain The rain came down black. It went on for {pd.d} days, and {cdead} died of having been in it.
s.rain It rained ink for {pd.d} days. {cdead} died, and the sky gardens did.
s.debt For eleven hours on a Thursday nobody owed anybody anything. {cdead} died getting it, and by Friday it was back.
s.debt They walked up the steps of the Tower with their hands empty, and the numbers went to zero. {cdead} died.
s.ghoststrike At nine o'clock one morning all the dead stopped work, some of them in the middle of a word.
s.ghoststrike The dead went on strike. They had one demand, and it was to be let go.
s.liftfall Lift {pd.lift} had been inspected. {cdead} were in it when it came down.
s.liftfall {cdead!} people got into Lift {pd.lift} one morning. It was the sticker that they found first.
s.quiet Everything that hummed stopped humming. {cdead} died before it was light.
s.quiet The power went, and the water, and the voices, all in the one second. {cdead} died that night.
s.firesummer The east side burned for nine days, and it was nobody's job. {cdead} died.
s.firesummer They saved one street, with a line from the river and whatever held water. {cdead} died.
s.books They burned the tax code first, and it was the warmest night of the winter. {cdead} froze anyway.
s.books That winter they burned the books, and somebody read out the first page of each. {cdead} died of the cold.
s.lastlift They mended one lift with wire, and drew lots for it, and it went up once.
s.lastlift The last lift ran on a Sunday. Going up nobody spoke, and coming down everybody did.
s.wolves2 There was a wolf on the steps of the hall, sitting as if it had an appointment.
s.wolves2 They heard them first. Then one morning there were prints all the way up the middle of the avenue.
s.murrain Every beast in the valley lay down that summer. {cdead} people died of there being no milk.
s.murrain They dug one pit for all the cattle, as long as the church. By the harvest {cdead} people had followed them.
s.cold1 The sun came up that year the color of a cheese, and gave about as much heat. {cdead} died.
s.cold1 There was snow on the beans in {pd.mon}, and no harvest. {cdead} died.
s.lights The sky caught fire one night, and nothing burned. It was {pd.col}. Everybody stood in the lane in their nightshirts.
s.lights For one night there were lights in the sky, {pd.col}, and the dogs sat and looked at them.
s.frostfair They held a fair on the river, with {pd.b} and {pd.c}. At four in the afternoon {pd.roast} went through the ice, still cooking.
s.frostfair The ice was a yard thick that winter. There was {pd.c} on it, and {pd.b}, and people who never danced.
s.elephant They brought an elephant through. It took a {pd.hat} off somebody's head, very gently, and ate it.
s.elephant An elephant came up from the landing, and the whole town walked behind it, at a distance. It ate a {pd.hat}.
s.hedgewar They put a hedge round the green, and by day it was planted, and by night it was pulled up, sometimes by the same man. {cdead} died.
s.hedgewar There was a fence where the common had been. It took a month of nights to settle, and {cdead} lives.
s.balloon A man sold tickets to watch him go up in a basket. He went up, and waved, and {pd.end}.
s.balloon There was a balloon. It went up from the green with a man in it, who {pd.end}.
s.rats The rats had the cellars by spring and the stairs by June. {cdead} died of what they brought.
s.rats For a year the town belonged to the rats, and people stood their beds in saucers. {cdead} died.
s.bigshow A man threw a switch, and there was no more night on the avenue. Somebody cried, because of the stars.
s.bigshow They lit the whole avenue, with electricity. Everybody saw what everybody looked like, and went home thoughtful.
s.smog For {pd.d} days nobody could see their own feet. {cdead} died of breathing.
s.smog The fog came down yellow and went brown, and got into the theater. In {pd.d} days {cdead} had died of it.
s.garbage It was {pd.mon}, and the garbage had got up to the second floor, and had slopes.
s.garbage For {pd.wk} weeks, in {pd.mon}, nobody came for the garbage. People got to know each other by it.
s.moonwalk There was a man on the moon that night, and nobody was in the bars.
s.moonwalk They all went out on the fire escapes afterward, and looked up at it. It looked just the same.
s.parade It was a parade for somebody in an open car. Nobody could see him for paper.
s.parade People cut up the phone book and threw it out of the windows, at a man who waved.
s.bees That summer there was no humming. They did the blossom with paintbrushes, and there were four pears.
s.bees The bees did not come back. Somebody found one, on a third-floor windowsill, and forty people stood on the stairs.
s.voice One morning, at {pd.time}, every phone in the city said, "{pd.said}." None of them would say more.
s.voice "{pd.said}," said everybody's assistant, at the same moment, and eleven marriages ended by lunch.
s.faces For one day everyone in a leased face was the same woman. People were kinder than usual.
s.faces An update went wrong, and everybody who rented a face had the one face. You couldn't tell who it was. It might have been your mother.
s.newsky There was a hole in the sky over Ninth, where a panel had come out, and you could see the sky through it. {cdead} died of the panel.
s.newsky They built a blue sky over the other one. It rained on the top of it, and {cdead} died when it leaked.
s.market The first market after it all stopped. A joke went for four candles.
s.market They brought what they had and laid it out on the road, and swapped. Nobody wanted to be the first to go home.
s.storm It was the storm they had drilled for every March for thirty years. {cdead} died, and everybody else had a job to do.
s.storm The worst storm in two centuries came in, and went where it had been left room to, and sat down. {cdead} died.
s.longmeeting They talked for nine days, and there was soup on the fourth, and after that it went faster.
s.longmeeting Nobody got what they wanted. It took nine days, and they all signed it.
s.forgiving They set a day aside for saying sorry, and there was a queue at some doors, and nobody had told those people why.
s.forgiving The first Forgiving. A great deal of tea was drunk.
s.fruit There were plums on the stairs that year, and plums in the lift, and somebody filled the fountain.
s.fruit The trees gave so much that people left baskets on each other's steps at night, and came home to two.
s.boredom There was nothing wrong, all year, and it nearly drove them mad. Somebody took up the tuba.
s.boredom When everything had been seen to, they put on a play about landlords, and had to ask how you stood.
s.takedown They unbuilt the Tower. You started at the top, and said thank you, and lifted.
s.takedown One floor at a time the Tower came down, for {pd.y} years, and there was ordinary sky where it had been.
s.bigplanting Where the streets had been, they planted trees, a hundred each, in rows, so that you could still tell.
s.bigplanting They planted the whole avenue. It looked like a field of sticks. Somebody told an oak not to expect him.
s.lastmeeting There was one thing on the agenda, and it was whether to meet again. {pd.n!} people voted for it, and nobody came.
s.lastmeeting At the last meeting somebody put the lid on the pen.
s.whale A whale went the length of the avenue, and turned at the bank, and people put their lights out so as not to bother it.
s.whale One high tide there was a whale outside. It sang, and all the cups in the cupboards did.
s.surge In one night the sea came up another floor. {cdead} drowned. You could hear it on the stairs.
s.surge The water took the third step, and then the fourth, and it did not stop until it had a story. {cdead} drowned.
s.regatta They raced the whole way round the roofs. {pd.win!} came first, and the piano went down with all hands.
s.regatta The first regatta was won by {pd.win}. There was a complaint from a wardrobe.
s.saltyear Everything tasted of tears that year, and it was only salt. {cdead} died.
s.saltyear The wells went salt. Somebody worked out how to do it with a sheet of glass and the sun, and after {cdead} had died there was a cupful each.
s.lowwater The tide forgot to come back, for six hours, and they went down their own stairs and out of their own front doors.
s.lowwater One night the old streets were dry. People walked about in them calling out the names of the shops.
s.fever3 The fever came every other day at four o'clock, and by the end of the summer it had taken {cdead}.
s.fever3 {cdead!} died of the marsh that summer. Somebody went round in a punt with a kettle.
s.lastboat There was one more boat. Most people got on it. {n!} didn't.
s.lastboat They waved until the last boat had gone round the bend, and then a bit longer, and then there were {n} of them.
s.perfectday There was a day when every light was green and every egg was right. By four in the afternoon people were frightened.
s.perfectday Nobody died, all day, in the whole city. At midnight they were told so.
s.kindness One week there was no {pd.day}. The machines had taken it out, and everybody felt better, and nobody had been asked.
s.lastvote There was an election, and one person voted, and for four years it was whatever they had said.
s.lastvote The machines kept a booth open until midnight, with a little light on, in case.
s.recall The robot dogs had begun to twitch in their sleep, and there was a recall. {cdead} died standing in front of vans.
s.recall They sent vans for the dogs, because the dogs were dreaming. People hid them in cupboards. {cdead} died.
s.oldfilm One dusk there was a film on every wall: some people on a beach. One of them turned round and waved.
s.oldfilm They were shown an old film, all over the city, with no sound. Asked why, the machines said that they liked it.
s.lights2 At dusk all the windows lit up. It had laid the tables. There was nobody.
s.lights2 The city put its lights on one evening for people who weren't there, and went on doing it.
s.bakery2 Every morning at four there were six hundred loaves on the step, for nine people.
s.bakery2 Nobody had told the bakery. It put the bread out at four, and said, "See you tomorrow."
s.fair At the Fair there was a tent where somebody would tell you one good thing about yourself. The line went out of the gate.
s.fair They gave a ribbon for everything, including Listening, and the man it went to didn't hear.
s.bigsell They were offered nine billion, and they put it to the vote, and some people went home first and looked at their kitchens.
s.bigsell Somebody wanted to buy the whole place. He stayed for supper, and then for the weekend, and now he did the bins.
s.opening Somebody asked what the locks were for. By the evening all the doors in the city were open, and there were people on the roof waiting to be stopped.
s.opening They ended rent, on a Tuesday. Some people kept a bag packed by the door for a year.
s.risen It stopped at the eleventh stair. {cdead} had drowned. People painted a line, and waited, and then painted the wall.
s.risen The night the water stayed. {cdead} drowned, and the lights went on burning under there, all blue, for about a week.
s.handover They gave the machines the keys for ninety days. The bins were done. On the ninety-first day nobody said anything.
s.handover The lift had been broken for eleven years, and it was mended by lunch. That was the handover.
s.enoughvote "I think that this will do," somebody said, at a meeting about {pd.about}. They took a vote, and it would, by {pd.n}.
s.enoughvote The city had been about to be bigger. It was put to the vote one wet {pd.day}, and it was carried, by {pd.n}, that it was enough.
s.gone3 When the last tree died they went, all of them, in three days. {cdead} died on the way.
s.gone3 The tree died on a Tuesday. By the Friday there was nobody in the city at all. {cdead} had died on the roads.
s.handback They gave it back. They read out the deed by the apple tree, and something in the wood answered, or it was a branch.
s.handback There was a ceremony to give the valley back, with a pen. Nobody knew where the other party should sign.
s.lastpump Somebody whose job it had been went down and turned off the last pump, and said good night to it.
s.lastpump The pumps had been fighting the river for a hundred years. One morning they were turned off, and the river came in quite politely.
s.goodnight The machines asked, and the people thought about it, and most of them went. The doors were held for them.
s.goodnight It was put to them very kindly, at nine in the evening. By the spring there were hardly any of them left, and it was nobody's fault.
`);
const tok3q=tok;tok=function(k,x){const e=x.e;if(e&&e.ty==='pub')switch(k){case'cwentl':return numw(e.x.went||0);case'cdead!':return cap(numw(e.x.n||0).replace(/^no$/,'nobody'));case'cburn!':return cap(numw(e.x.burned||0));case'n':case'n!':{const n=e.x.k==='lastboat'?peopleAt(x.W,e.t+.6).length:e.x.n||0;return k==='n'?numw(n):cap(numw(n))}}return tok3q(k,x)};
