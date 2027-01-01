/* ============================================================
   The plain record, said properly. These are the sentences that
   captions, life pages and the town paper are built from, so each
   one says what actually happened: which note, whose glove, what the
   secret was. They replace the one-line versions in the earlier banks.
   ============================================================ */
for(const k of'deathbed affair caught blamed alias unmasked ranaway postcard camehome mail orphan died born left arrived toldchild toldhim pined buriedbox hidit foundling leftbaby divorced ended oldgrudge cheated housepass owed paidup letoff flit evicted haunted nod nodgone bet madeart recognized dream vow vowkept vowbroke wish informed questioned taught lent closed sorry rumor signal obsess obsessed willquarrel ill gaveback takesover towar fromwar refused jilted fight ranoff fenced dismissed livedapart stole spite madeup court sentenced'.split(' '))if(TX[k])for(const q in TX[k])if(q==='s'||q.startsWith('s.'))delete TX[k][q];
/* which version of an event it was, when one number doesn't say */
DK.mail=e=>e.x.got?'got':e.x.what;DK.unmasked='mercy';DK.camehome='late';DK.lent=e=>e.x.what;DK.toldhim='yes';
DK.left=e=>{const w=e.x.why||'';return/^running/.test(w)?'away':/debt/.test(w)?'debt':/accus/.test(w)?'said':/author|warrant/.test(w)?'law':/^love/.test(w)?'love':/^the wedding/.test(w)?'wedding':/found out/.test(w)?'found':/quarrel/.test(w)?'quarrel':/prison|convict/.test(w)?'prison':/nobody knows/.test(w)?'none':/^the road/.test(w)?'road':/^the river$/.test(w)?'river':/^up the river/.test(w)?'up':'to'};
DK.died=e=>{const c=e.x.cause||'',p=CAPW&&CAPW.P[e.r.a];return/^killed by/.test(c)?'killed':/^saving/.test(c)?'saving':/^found by/.test(c)?'found':p&&e.t-p.b<3?'small':'plain'};
BANK(String.raw`
=deathbed
s Dying, {a} told {b} {secret}.{stail}
s On the last night {a} told {b} {secret}.{stail}
s {a} waited until the others had gone down to supper, and told {b} {secret}.{stail}
s {b} had only come in to see to the [fire|pillow|window]. {a} told {b.him} {secret}.{stail}
s Near the end {a} sent everyone out but {b}, and told {b.him} {secret}.{stail}
s {a} told {b} {secret}, and slept. {b} did not.{stail}
s {a} told {b} {secret}. It took four minutes to say, and {syrs} to get to.{stail}
s By the time {a} died, {b} knew {secret}.{stail}
s "You may as well have it," {a} said to {b}, and told {b.him} {secret}.{stail}

=mail
s.got {b}'s letter came to {a} by mistake. {a} opened it, and learned {secret}.{stail}
s.got {a} opened a letter that was meant for {b}, and ever since has known {secret}.{stail}
s.got Because of a letter for {b} that came to the wrong door, {a} knew {secret}.{stail}
s.0 {a} got {b}'s letter by mistake, and opened it. It was only a bill. {a.He} thought about it for a year.
s.1 {a} opened {b}'s letter by mistake. Somebody in it was very sorry, and had not signed it.
s.2 A letter for {b} came to {a}. It was from a doctor. {a} was kind to {b} after that, and {b} wondered why.
s.3 {a} held a letter of {b}'s over the kettle. It was about drains.
s.4 A parcel for {b} came to {a}. {a.He} shook it, and it ticked, and {a.he} handed it over without a word.
s.5 {a} opened a love letter. It was for {b}. It was the only one that ever came to {a.his} door.
s.6 {a} got {b}'s letter by mistake, and read it, and sent it on with the flap stuck down a little too well.
s my>A message meant for {b} came to {a}. {a.He} read it nine times, and marked it unread.

=affair
s {a} and {b} began something. {c} did not know.
s It began between {a} and {b} over [a dropped glove|a joke that nobody else had got|a borrowed book]. {c} was the last to hear of it.
s {a} was married to {c}, and in love with {b}.
s.0 While the others were at church, {a} was with {b}. {c} was at church.
s.0 {c} thought that {a} had taken to walking on Sundays. {a} had taken to {b}.
s.1 {a} and {b} met on the back stairs, and learned which ones creaked. {c} did not know.
s.1 {a} and {b} had the back stairs between two and four in the morning. {c} slept well.
s.2 {a} and {b} began visiting the dead at the same hour. {c} thought that it was grief.
s.2 {a} and {b} met among the graves, where nobody looks at two people. {c} did not know.
s.3 {a} went down to the river most nights, for the air. {b} was there. {c} did not know.
s.4 There was a light in {b}'s east window, and it was meant for {a}. {c} thought that it was careless.
s.4 {a} and {b} hardly met at all. There was a light in a window, and that did. {c} did not know.
s.5 {a} and {b} met in {b}'s own kitchen with the door open, and nobody saw, because anybody could have. {c} did not know.

=caught
s {a} found out about {b} and {c}.
s.0 {a} found a letter from {c} to {b}, with a word spelled wrong.
s.0 There was a letter from {c} in {b}'s coat. {a} was only looking for a [button|match].
s.1 {a} came home early with a headache, and there were {b} and {c}.
s.2 A child said {c}'s name at the table, and {a} put down the spoon and looked at {b}.
s.3 {a} found a glove under the bed, and it was {c}'s, and {b} said nothing for some time.
s.4 {c} came to {a}'s door, and told {a.him} about {b}, to {a.his} face.
s.5 {a} followed {b} across town, and {b} went to {c}'s.

=blamed
s {a} blamed {b} for {thewhat}. It was {k}. {k} let it stand.
s {b} was blamed for what {k} did, and everybody was relieved to have it settled.
s When {thewhat} went from {a}'s, they looked at {b}. {k} looked at {b} too, and it was {k}.
s They searched {b}'s place for {thewhat}. Nobody thought of {k}'s.
s {a} could not prove that {b} had taken {thewhat}, because {b.he} hadn't. {k} said that it was a shame.
s {b} was never charged over {thewhat}. {b.He} was only looked at. It was {k}.
s {a} said that it was {b}. {b} said that it wasn't. {k}, who knew, said that it looked like rain.
s {b} lost [two friends|a place|the good opinion of the street] over {thewhat}, which {k} had.

=alias
s "{a}" was not {a.his} name. {a.He} had been {x.real}.
s.0 {x.real} had done something, and so it was {a} who arrived.
s.0 There was a paper out for {x.real}. There was none for {a}, and it was the same {a.man}.
s.1 {x.real} came by a dead {a.man}'s papers, and the name on them was {a}, and it fitted.
s.2 {x.real} left a family and three debts at the bottom of the hill, and came up it as {a}.
s.3 Two of them set out, and one got here. The one who got here said that {a.his} name was {a}, and it was the other one's.
s.4 {x.real} had been {a.his} father's name as well. So {a.he} stopped using it, and was {a}.
s.5 {x.real} read a name off a crate, and liked it, and was {a} from then on.

=unmasked
s.1 {b} found out that {a} had once been {x.real}, and decided that it was none of {b.his} business.
s.1 {b} called {a} by the old name, {x.real}, once, quietly, and never again.
s.1 {b} knew who {a} used to be. {b.He} passed {a.him} the salt.
s.0 {b} found out that {a} had been {x.real}, and told.
s.0 {b} found out who {a} had been, and by Sunday so had everybody.
s.0 After {yrs} years somebody said "{x.real}" in front of people, and {a} turned round. It was {b} who had said it.

=ranaway
s {a} ran away. {a.He} was {a.agew}.
s {a} was {a.agew}, and had had enough, and went.
s.0 {a} ran away to see what was at the other end of the road.
s.1 {a} ran away. The note said that it was nobody's fault, and then, in brackets, that it was, a bit.
s.2 {a} ran away, and left word that there was no use looking at the fair.
s.3 {a} ran away, so as not to turn into somebody who had stayed.
s.4 {a} ran away. The note was mostly about the dog.
s.5 {a} found out about the money, and ran away.
s.6 {a} went off at {a.agew} to be somebody, and said {a.he} would write when {a.he} was.
s.7 {a} ran away, because {b} had said that {a.he} never would.
s.7 "You never would," {b} said, and {a} did.

=postcard
s.0 A card came from {a}, after {yrs} years. It said that {a.he} had seen the sea.
s.1 A card came from {a}, after {yrs} years, to say that {a.he} had a dog, and that it was a fool.
s.2 After {yrs} years there was a card from {a}. {a.He} wanted to know how the middle of a song went.
s.3 After {yrs} years there was a card from {a}. It said, "I think of the stairs."
s.4 A card came from {a}, after {yrs} years. It said not to be sad, or to be a bit sad.
s.5 A card came from {a}, after {yrs} years. There was a baby, and it had {b}'s name.
s.6 After {yrs} years {b} had a card from {a}, and there was nothing written on it.
s.7 After {yrs} years {a} wrote to say that {b} had been right about the boots.

=camehome
s {a} came home after {yrs} years.
s One evening, {yrs} years on, {a} was standing in the [lane|street], looking up at the windows.
s {a} had been gone {yrs} years, and came back with a different walk.
s {a} knocked at {a.his} own door, after {yrs} years, and waited to be asked in.
s.0 {a} walked in, after {yrs} years, and {b} said that supper was nearly ready.
s.0 After {yrs} years {a} came home. {b} had never let anybody have {a.his} [peg|chair|bed].
s.0 {b} looked up from the [potatoes|washing|stove], and it was {a}. It had been {yrs} years.
s.1 {a} came home after {yrs} years, too late for the ones {a.he} had come to see.
s.1 {a} came home after {yrs} years. There was a different name by the door.

=orphan
s {a} had nobody left, and {b} took {a.him} in.
s Nobody had said what would become of {a}. {b} went over and got {a.him}.
s {b} took {a} in. It was only to be until the spring.
s {b} already had a full house, and put {a} in it.
s {b} came for {a} with a coat that was too big, and said that {a.he} would grow.
s There was nobody left at {a}'s. There was a good deal of noise at {b}'s, and {a.he} went to live in it.

=born
s {a} was born to {ma} and {pa}.
s {ma} and {pa} had a {a.son}, {a}.
s {ma} had a {a.son}, {a}, in the small hours.
s {a} was born, {nth} of {ma}'s children.
s {a} was born. {bornat}
s {ma} and {pa} had {a}, {nth}.
s vts>{ma} was brought to bed of a {a.son}, {a}.

=died
s.plain {a} died {how}. {a.He} was {aged}.
s.plain {a} died {how}, aged {a.age}. {fact}
s.plain {a}, {a.agew}, died {how}. {fact}
s.plain {a} died {how}. {facta}
s.plain {a} died {how}. {facta}
s.killed {a} was killed, at {a.agew}, {how}. {fact}
s.killed {a} died {how}. {a.He} was {aged}.
s.saving {a} died {how}. {a.He} was {aged}.
s.saving {a} died at {a.agew}, {how}. {fact}
s.found {a} was {x.cause}. {a.He} was {aged}.
s.small {a} died {how}. {a.He} was {aged}.
s.small {mum} lost {a}, {how}. {a.He} was {aged}.
s.small {a} was {aged}. {a.He} died {how}.

=left
s.to {a} left for {x.why}.
s.road {a} took to the road.
s.road {a} took to the road, with what {a.he} could carry.
s.road {a} locked the door, and then thought about it, and unlocked it, and took to the road.
s.river {a} left by the river.
s.up {a} went up the river.
s.up {a} went up the river in a small boat, and nobody saw the boat come back.
s.river {a} went down the river with [a dog|a lamp|two chairs], and did not look back until the bend.
s.river There was room for one more in the boat, and {a} was one more.
s.to {a} gave away the plates, and left for {x.why}.
s.to {a} went to try {x.why}.
s.to It was to be {x.why}, for {a}. {a.He} left the key on the nail.
s.away {a} was gone by morning.
s.away {a}'s bed had been made, which was how they knew.
s.away Somebody saw {a} on the road before it was light, with a bag.
s.away {a} left, and did not say.
s.debt {a} left on account of the debt.
s.debt {a} went in the night, and took everything but what {a.he} owed.
s.said {a} left because of what was being said, which was not true.
s.said After what they had called {a.him}, {a} did not see how to stay.
s.said {a} had not done it, and left anyway.
s.law {a} was gone before the authorities came back.
s.law They had asked {a} a few questions, and said that there would be more. {a.He} left.
s.love {a} left, for love.
s.love There was somebody. {a} went with them.
s.wedding {a} left the day after the wedding, which there had not been.
s.found {a} had been found out, and left.
s.quarrel {a} left after a quarrel, and it was the quarrel that stayed.
s.prison {a} was taken away to prison.
s.none {a} left. Nobody knew why, and there were a good many opinions.

=arrived
s {a} came to the valley from {x.from}, because of {x.why}.
s {a} and {b} came from {x.from}, because of {x.why}.
s It was {x.why} that brought {a} from {x.from}.
s It was {x.why} that brought {a} and {b} out of {x.from}.
s vt>{a} walked in from {x.from} with a bundle, and spoke of {x.why} as little as {a.he} could.
s s1>{a} got down at the station with one bag, from {x.from}. {a.He} gave the reason as {x.why}.
s 2345m>{a} moved in, from {x.from}. {a.He} said that it was {x.why}, if anybody asked, and nobody asked.
s my>{a} came in from {x.from}. On the form, under _reason_, it said {x.why}.
s k>{a} came in off the road from {x.from}, and was given soup, and said that it had been {x.why}.

=toldchild
s {a} told {b} that she was {b.his} mother.
s {a} had watched {b} grow up from across the way. In the end she went over, and said so.
s {b} learned who {b.his} mother was. It was {a}. {b.He} had known her all {b.his} life.

=toldhim
s.0 After {yrs} years {a} told {b}.
s.0 It took {a} {yrs} years to say it to {b}, and then it took four words.
s.0 {a} told {b}, after {yrs} years. {b} said that {a.he} might have mentioned it.
s.0 {a} said it to {b} at last. It was {yrs} years late, and {b} was very kind about it, which was worse.
s.1 After {yrs} years {a} told {b}, and {b} had been waiting.
s.1 {a} told {b}, after {yrs} years. "Well, thank goodness," said {b}.

=pined
s {a} loved {b} and did not say so.
s.0 {a} loved {b}, and the way {b.he} pushed {b.his} hair back with a wrist, and did not say so.
s.1 {b} laughed once at something {a} said. {a} never got over it, or mentioned it.
s.2 {b} mended something for {a}. After that a good many of {a}'s things were broken.
s.3 {a} knew {b}'s step on the stair from every other. {b} never knew that.
s.4 {a} loved {b}, and helped with the wedding, which was to somebody else.
s.5 {a} used to stop outside when {b} was singing. {b} thought that there was nobody.
s.6 {a} wrote {b} eleven pages, and did not send them.
s.7 {b} asked {a} for advice about somebody. {a} gave it, and it was good, and it worked.
s.8 {b} called {a} by the wrong name, and {a} answered to it for years.

=buriedbox
s.0 {a} and {b} buried a box, and swore to come back for it when they were a hundred.
s.1 {a} and {b} buried a box with a tooth in it.
s.2 {a} and {b} spat, and swore, and buried a box.
s.3 {a} and {b} put a letter to the future in a box, and buried it. {b} did the spelling.
s.4 {a} and {b} buried a box. {b} put in {b.his} best marble. {a} said that {a.he} had too.
s.5 {a} and {b} buried a box, with a promise in it to get married when they were old, like twenty.

=hidit
s {a} could not keep {o} and could not give it back, so {a.he} put it in the wall.
s {a} put {o} where nobody would look, and then never stopped looking at the place.
s {a} plastered {o} up in the wall, and hung something over it.

=stole
s {a} stole {o} from {b}. Nobody saw.
s {a} stole {o} from {b}. {a.He} could not have told you why.
s {a} stole {o} from {b}, who would have given it to {a.him}.
s {a} went in to {b}'s to borrow [salt|a cup of sugar|a light], and came out with {o}.
s {b} went out for ten minutes. {a} took {o}.
s {a} took {o} from {b}, and hated it, and kept it.
s {b} had {o}, and {a} had nothing. By the evening it was the other way about.
s {o} was only lying there, at {b}'s. That was how {a} put it to {a.himself}.

=foundling
s {a} was left at {b}'s door. {tokn}
s Somebody left a baby at {b}'s door, and knocked, and was gone. They called {a.him} {a.nm}.
s {b} opened the door to let the [cat|dog] in, and there was {a}. {tokn}

=leftbaby
s {a} left her baby at {b}'s door and watched from across the way until the door opened.
s {a} stood in the dark across from {b}'s until somebody picked the baby up.
s The baby at {b}'s door was {a}'s. She had walked up and down the street to choose the door.

=divorced
s {a} and {b} divorced after {yrs} years. It was {x.why}.
s {yrs} years, and then {a} and {b} signed it. It was {x.why}, they said, and it was, and it wasn't.
s After {yrs} years {a} and {b} divided the [records|plates|books], and got as far as the dog.
s {a} and {b} had been married {yrs} years. They gave the reason as {x.why}.
s It was {x.why}, in the end, with {a} and {b}. It had been {yrs} years.

=ended
s {a} and {b} ended it. Nobody ever knew. {yrs} years.
s After {yrs} years {a} and {b} shook hands, and that was the end of it, and nobody had known that there was anything to end.
s {a} and {b} stopped. From then on they said good morning to each other like people in a shop.

=oldgrudge
s.0 {a} took against {b} before {b.he} had sat down. Their families had been at it for {yrs} years, and neither knew.
s.1 {a} saw to it that {b} did not get the place. {a.He} called it a feeling. It was {yrs} years old.
s.2 {a} would have nothing to do with {b}'s people. Nobody had, for {yrs} years, and nobody now knew why.
s.3 {a} shoved {b} in the street. It was the {yrs}-year-old quarrel, using {a.his} arm.
s.4 {a} told a lie about {b}. It had been told before, about {b}'s people, by {a}'s, {yrs} years ago.
s.5 {a} beat {b} to it, and did not even want it. Their families had been at this for {yrs} years.

=cheated
s {a} cheated {b} over {x.nm}. They had been friends.
s {b} let {a} do the sums at {x.nm}. They had been friends, and the sums were wrong.
s The money from {x.nm} went to {a}, and {b} went on trusting {a.him} for some time after it had gone.

=housepass
s There was no child to take it, and {a} came into what {b} left.
s What {b} had, {a} had after {b.him}. It was thin blood, but it was the nearest.
s {b} left no child, and so it was {a} who had to learn which key was which.

=owed
s {a} owed {b} money, and {b} was not the kind to forget it.
s.0 {a} owed {b}, and crossed the road, which was narrow, when {b.he} came along it.
s.1 {a} borrowed from {b} to bury somebody, and was still paying for it long after.
s.2 {a} borrowed from {b} to pay back what {a.he} had borrowed from somebody else.
s.3 {a} signed something of {b}'s, and said that {a.he} had read it.
s.4 {b} lent {a} the money, and was very nice about it, which should have been a warning.
s.5 {a} lost to {b} at cards, and it was more than {a.he} had.
s.6 {a} told {b} that {a.he} would have it on Friday. It was several Fridays.

=paidup
s.0 {a} paid {b} back, after {yrs} years, in small coin, and made {b.him} count it.
s.1 {a} worked off what {a.he} owed {b}, with a spade. It took {yrs} years.
s.2 {a} sold something {a.he} loved, and paid {b} back.
s.3 {a} paid {b}, after {yrs} years, and walked home down the middle of the road.
s.4 {a} came into some money, and would not say how, and paid {b}.
s.5 {a} paid {b} back, after {yrs} years. {b} had forgotten all about it.

=letoff
s {a} tore up what {b} owed.
s {b} owed {a} a good deal. {a} put the paper on the fire, and talked about something else.
s {a} told {b} to forget it. It was the thing {b} remembered longest.

=flit
s {a} left in the night, owing {b}.
s {a} went by moonlight, with everything {a.he} owned and a fair amount of what was {b}'s.
s {b} went round for the money, and {a}'s door was open, and there was only the cat.

=evicted
s {b} owned the building, and {a} was put out of it.
s.0 The rent went up, and {a} was put out.
s.1 They wanted the building empty, and {a} was in it. They offered {a.him} something to go. {a.He} went.
s.2 {a} came home, and the lock had been changed.
s.3 {a}'s building was to come down. There was a picture of the new one, with a little {a.man} on the balcony, and it wasn't {a.him}.
s.4 {a} had been late with it four times. They had kept count.
s.5 {a} was put out, by something {a.he} had signed.

=haunted
s.0 Somebody used to sit on the end of {a}'s bed. {a.He} was told that it would be {g}, {yrs} years dead.
s.1 {a} kept shutting a door. Something kept opening it. They told {a.him} about {g}.
s.2 {a} could smell something at four in the morning that had been gone {yrs} years, with {g}.
s.3 {a}'s child used to wave at the corner, where {g} had died {yrs} years before.
s.4 {a} heard {g} coming up the stairs for years, and never getting to the top.
s.5 {g}'s name came up in the steam on {a}'s window. {g.He} had been dead {yrs} years.
s.6 The clocks at {a}'s stopped at ten past four, which was when {g} had.
s.7 {g}, who was dead, kept tidying {a}'s things. {a} came to depend on it.
s.8 {a} used to tell {g} about {a.his} day. {g} had been dead {yrs} years, and was a good listener.
s.9 Something took {a} by the shoulders and turned {a.him} round, and then the landing fell. {a.He} put flowers out for {g}.

=nod
s {a} and {b} began nodding to each other. They never learned each other's names.
s {a} nodded to {b} one morning, and then had to do it every morning.
s {a} and {b} had been passing each other for a year. That day one of them nodded.
s {a} called {b} "{na}" to {a.himself}. {b} called {a.him} "{nb}." They only ever nodded.

=nodgone
s {b} died, and {a}, who had nodded to {b.him} for {yrs} years, never knew {b.his} name.
s {a} looked for "{na}" every morning for a month. It was {b}, and {b.he} was dead. They had nodded for {yrs} years.
s There was nobody for {a} to nod to. {b} had died. {a.He} did not know whom to ask.

=bet
s.0 {a} bet {b} that {a.he} could go a week without speaking, and was heard to say how well it was going.
s.1 {a} and {b} had a bet about the ice. {x.won}
s.2 {a} bet {b} that {b.he} could not eat eleven eggs. {x.won}
s.3 {b} bet {a} that {a.he} would not touch the door at midnight. {x.won}
s.4 {a} and {b} had a bet on which of them would go first. The winner was to buy.
s.5 {a} and {b} had a bet on how long the new man would last. {x.won}
s.6 {a} bet {b} that {a.he} could get over the wall. {x.won} There was still the matter of getting back.
s.7 {a} and {b} put money on a snail. {x.won}

=madeart
s {a} made {x.what}, "{nm}," and {b} was in it.
s {a} made {x.what}. It was called "{nm}," and anybody could see that it was {b}.
s {a} put {b} into {x.what}, and changed the hat, and called it "{nm}."
s "{nm}" was {x.what}. {a} made it, and said that it was nobody in particular. It was {b}.

=recognized
s {a} knew {a.himself} in {b}'s {nm}.
s {a} stood in front of "{nm}," by {b}, and it was {a.him}, and {a.he} had not been asked.
s {a} saw what {b} thought of {a.him}. It was called "{nm}."

=dream
s {a} dreamed of something that had really happened, {yrs} years before, in the same place.
s {a} dreamed that there was {dreamt}. There had been, {yrs} years before, on that spot.
s It came to {a} in a dream: {dreamt}. Nobody had told {a.him} about it. It had been {yrs} years.

=vow
s.0 {a} swore off drink.
s.1 {a} promised {a.himself} not to say another word against the family.
s.2 {a} made up {a.his} mind to speak to one stranger a day.
s.3 {a} promised God a candle a week, if somebody lived.
s.4 {a} swore that {a.he} would never go back into that house.
s.5 {a} told everybody that {a.he} was going to finish it this year.
s.6 {a} decided to tell the truth from then on.
s.7 {a} swore not to cut {a.his} hair until they came home.

=vowkept
s.0 {a} had not had a drop for {yrs} years, and told nobody that {a.he} was counting.
s.1 For {yrs} years {a} had not said a word against the family. It had been noticed, and not mentioned.
s.2 {a} had spoken to a stranger every day for {yrs} years.
s.3 {a} had lit a candle every week for {yrs} years. Whoever it was for was very well.
s.4 {a} walked past that house for {yrs} years, and never went in.
s.5 {a} finished it, after {yrs} years, and looked round for somebody to tell.
s.6 {a} had told the truth for {yrs} years, and had two friends.
s.7 They came home, after {yrs} years, and {a} cut {a.his} hair.

=vowbroke
s.0 After {yrs} years {a} had one, on a Tuesday.
s.1 {a} said all of it, at once, at dinner. It had been {yrs} years.
s.2 {a} let a stranger go by. It was the first in {yrs} years.
s.3 {a} forgot the candle. It had been {yrs} years.
s.4 After {yrs} years {a} went back into that house, and it was only a house.
s.5 {a} put the thing under the stairs, after {yrs} years, and told people that it was finished.
s.6 {a} told a lie, after {yrs} years, to be kind.
s.7 {a} cut {a.his} hair, after {yrs} years. They had not come home.

=wish
s.0 {b} wanted to go out and look at it once more. {a} carried {b.him}.
s.1 {b} asked for an orange. {a} walked a long way for it, and {b.he} held it.
s.2 {b} wanted {b.his} boots on, at the end. {a} tied them, in a double knot.
s.3 {b} asked for the song. {a} could not sing, and sang it.
s.4 {a} wrote a letter for {b}, to a brother, and then wrote it again with the swearing out.
s.5 {b} asked {a} to sit there and not be sad. {a} talked about drains until it was over.

=informed
s.0 {a} told them what {b} had said at {b.his} own table.
s.1 {a} told them about {b}'s cellar. {a.He} had often been to supper there.
s.2 Somebody wrote a letter about {b}, and did not sign it. It was {a}.
s.3 {a} told them that {b}'s papers were not right.
s.4 They asked {a} for a name, any name. {a.He} gave them {b}'s.
s.5 {a} reported {b}. It took one press of a button, and it thanked {a.him}.

=questioned
s {a} was questioned.
s They had {a} in, and knew things that {a.he} had only ever said at home.
s {a} was asked to come in and answer a few questions. It was a good many, and {a.he} came back quiet.

=taught
s {a} taught {b} to be {ajob}.
s {a} took {b} on. {b} was going to be {ajob}.
s {b} learned to be {ajob} from {a}. It was mostly being told "No."
s {a} showed {b} how it was done. {b} was {ajob} from then on, and did it that way, and never asked why.

=lent
s.0 {a} lent {b} a good pan, and it {lback}.
s.1 {a} lent {b} a book, and it {lback}.
s.2 {a} lent {b} a ladder, and it {lback}.
s.3 {a} lent {b} an umbrella, in the rain, and it {lback}.
s.4 {a} lent {b} a black coat for a funeral, and it {lback}.
s.5 {a} lent {b} the only one {a.he} had, and it {lback}.

=closed
s {shop} closed. {a} swept it out {a.himself}.
s {a} shut {shop} for the last time, and read the back of the sign.
s {shop} closed. Everybody said what a pity it was, and that they had been meaning to go in.

=sorry
s {a} was sorry for what {a.he} had said about {b}, and never found the moment.
s {a} had made it up, about {b}, and went over to say so, and talked about the weather.
s {a} meant to tell {b} that it had been {a.him} who started it. {a.He} meant to for years.

=rumor
s.0 {a} let it be known that {b} watered the [milk|soup|beer].
s.1 {a} said that {b} had been seen on the bridge, talking to nobody, and getting answers.
s.2 {a} wondered aloud whether {b} was really married.
s.3 {a} told somebody that {b} had money in the mattress.
s.4 {a} said that {b} had had another family, before this one.
s.5 {a} put it about that {b} was writing things down about everybody.
s.6 {a} said that {b} had put something in the water.
s.7 {a} said that {b} was not {b.his} real name.
s.8 {a} let fall that {b} was ill, and with what sort of thing.
s.9 {a} said that {b} prayed to something in a cupboard.

=signal
s.0 {a} and {b} knocked on the wall between them, twice, every night. It meant good night.
s.1 When {a} put a certain thing in the window, {b} came up.
s.2 {b} flashed a light to say that {b.he} was home safe, and {a} flashed one back.
s.3 {a} and {b} had a whistle that meant "I'm here," and nothing else.
s.4 {b} put a stone on the sill when it was a bad day. {a} put a better one beside it.
s.5 {a} and {b} turned their blinds the same way at ten, and never once spoke of it.

=obsess
s.0 {a} began a map, which was going to be to scale.
s.1 {a} started to count the birds.
s.2 {a} began building something in the shed that would never need winding.
s.3 {a} started to write down {a.his} dreams.
s.4 {a} set out to collect one of every kind.
s.5 {a} began learning to speak to the birds, or to get them to speak to {a.him}.

=obsessed
s.0 {a} finished the map, after {yrs} years, and had left {a.his} own house off it.
s.1 {a} had counted the birds for {yrs} years. There were fewer.
s.2 The thing in {a}'s shed ran for eleven minutes. It had taken {yrs} years.
s.3 {a} had written down {yrs} years of dreams, and they were all the same house.
s.4 After {yrs} years {a} had all of them but one, and knew who had it.
s.5 After {yrs} years a crow said a word to {a}. It was "No."

=willquarrel
s.0 {c} had promised the clock to {a}. {c} had promised it to {b} as well, and to everyone else who visited.
s.1 {b} took {c}'s chair, and said that it was only lent. {a} asked who by.
s.2 {b} wanted to sell {c}'s place, and {a} had been born in it, and so had {b}.
s.3 {c} left two wills, and {a} had one, and {b} had the other.
s.4 {a} and {b} divided {c}'s plates, and there were eleven.
s.5 {c} left everything to the cat. {a} and {b} had never agreed about anything before.

=ill
s.0 {a} had a fever, and spoke at length to the curtain, and got better.
s.1 {a} was in bed for nine days, and learned the ceiling.
s.2 {a} was ill, and was given something for it that was worse, and recovered from both.
s.3 {a} was told to rest, and it nearly killed {a.him}.
s.4 {a} coughed all that winter. Then one morning {a.he} didn't, and it woke the house.
s.5 {a} had been very ill, and got up, and walked as far as the corner.

=gaveback
s {yrs} years later, {a} put it back in the night. {b} thought {b.he} was losing {b.his} mind.
s {a} got in at {b}'s window, after {yrs} years, and put {o} back where it had been.
s {b} came down one morning and found {o}, after {yrs} years, just where {b.he} had looked. {a} had not been able to stand it.

=takesover
s {a} took over from {b}.
s {b} gave {a} the keys, and told {a.him} which drawer stuck.
s It was {b}'s for a long time, and then it was {a}'s, and people went on calling it {b}'s.

=towar
s {a} went to {pubw}.
s {a} went to {pubw}, in a coat with somebody else's name in it.
s They read out {a}'s name, and {a.he} went to {pubw}.
s {b} waved until there was nothing to wave at. {a} had gone to {pubw}.

=fromwar
s {a} came back from {pubw}.
s.0 {a} came back from {pubw}, and everybody was very kind, and {a.he} could not bear it.
s.1 {a} came back from {pubw}, and slept on the floor.
s.2 {a} came back from {pubw}. The dog knew {a.him}.
s.3 {a} came back from {pubw} with all {a.his} fingers, and was told that {a.he} was lucky.
s.4 {a} came back from {pubw}, and could not abide whistling.
s.5 {a} came back from {pubw} with another man's watch, and his mother's address.
s.6 {a} came back from {pubw}, and planted beans.

=refused
s {a} asked {b} to marry {a.him}. {b} said no.
s.0 {a} asked {b}, and {b} said no as if {b.he} were helping {a.him} down from a cart.
s.1 {a} asked {b} to marry {a.him}. {b} laughed, and then saw {a.his} face.
s.2 {a} asked {b}. {b} said to ask again when {a.he} had been somewhere.
s.3 {a} put the ring in the cake. {b} swallowed it, and said no later, when it was over.
s.4 {a} asked {b}, and {b} said "Oh," and they talked about the bridge.
s.5 {a} asked {b} by letter. It came back with the spelling corrected.
s.6 {b} told {a} that there was somebody. {a} asked who. {b} said, "Nobody yet."

=jilted
s {a} stood at the church. {b} did not come.
s.0 {a} stood at the church, and a boy came with a note from {b}, and read it out.
s.1 {a} stood at the church. {b} had been seen on the road, running.
s.2 {b} came in at the back at four, and looked at {a}, and went away again.
s.3 {a} waited at the church for {b} until somebody began quietly to put out the candles.
s.4 {b} did not come. "Well," said {a}, to the whole church, "there's food."

=fight
s {a} struck {b} in the street. Forty people saw, and not one saw how it started.
s {a} and {b} fought outside [the inn|the church|somebody's wedding]. It was over somebody they both loved.
s {a} knocked {b} down in the road. {b} got up and said, "Yes. Well."

=ranoff
s {a} ran off with {b} in the night and left {c} with the house.
s {a} went away with {b}. {c} came out in the morning, and swept the step as usual.
s {c} set two places. {a} had gone off with {b}.

=fenced
s {a} sold {o} to {b}, who asked no questions in a way that was itself a question.
s {a} sold {o} to {b}, for less than it was worth, and both of them knew whose it was.
s {b} bought {o} from {a}, and kept it at the back.

=dismissed
s {a} was let go, because of talk.
s They let {a} go. People had been saying things. Nobody would say which people.

=livedapart
s {a} and {b} went on being married from opposite ends of the house.
s {a} moved into the back room. {a} and {b} were married for another [nine|eleven|fourteen] years, by the stairs.

=court
s {a} took {b} to law over {topic}. {win} won, and had to go on living next door.
s It went before the bench: {a} against {b}, over {topic}. It cost more than {topic}.
s {a} and {b} went to court about {topic}. {win} won, and was not seen to enjoy it.
s A judge was asked to consider {topic}. He found for {win}. {a} and {b} walked home on opposite sides of the road.

=spite
s.0 {b}'s fence came down in the night. {a} said that it was the wind.
s.1 {a} told the new people something about {b}. It was true.
s.2 {a} did a small thing to {b}, and it was petty, and it was perfect.
s.3 {a} took to wishing {b} good morning, at {b.his} window, very early.
s.4 {a} planted something by {b}'s wall. It spread.
s.5 {a} kept {b}'s ladder. {a.He} did not need a ladder.
s.6 {a} made a noise, every day, that {b} was going to have to hear.
s.7 {a} called {b}'s cooking "interesting," in front of eleven people.
s.8 {a} named a pig after {b}.

=madeup
s {a} and {b} made it up after {yrs} years. Neither could say who had started it.
s.illness {b} was ill, and {a} came with soup, and {yrs} years were over.
s.funeral {a} had two handkerchiefs at a funeral, and gave one to {b}. They had not spoken for {yrs} years.
s.baby Somebody put a baby in {b}'s arms, and it was {a}'s, and after {yrs} years they made it up.
s.storm A storm took both their roofs, and {a} and {b} stood in the road and began to laugh. It had been {yrs} years.
s.tired After {yrs} years {a} was too tired to hate {b} before breakfast.
s.enemy Somebody spoke ill of {b}, and it was {a} who took {b.his} part. They had not spoken for {yrs} years.
s.joke {b} fell in, and came up with {b.his} hat on, and {a} laughed, and {yrs} years were gone.

=sentenced
s {a} was tried for killing {b}.
s They tried {a} for the killing of {b}. The public seats were full by eight.

=saved
s.ford {b} was halfway over the ford when it rose. {a} went in with a rope and no plan.
s.well {b} had been down the well an hour before {a} heard singing.
s.ice The ice let {b} through. {a} lay flat, and got {b.him} out with a scarf.
s.fire They counted outside the fire, and it was {b} who was missing. {a} went back up.
s.river {b} went into the river. {a}, who could not swim, went in after {b.him}.
s.cart {a} put a shoulder under the cart, and {b} came out from beneath it.
s.belt The belt had {b} by the sleeve. {a} had {b} by everything else.
s.tram {b} was waving to somebody across the road, and there was a tram. {a} got there first.
s.platform {b} went off the edge of the platform with the lights coming. {a} went after {b.him}.
s.pool Everybody at the pool thought that {b} was playing. {a} did not.
s.car The car missed {b} by the width of {a}'s hand, which was on {b.his} collar.
s.choking {b} was going blue over a plate of [beef|peaches]. {a} had once read about it.
s.flood The water was up to the gutter when {a} came for {b}, paddling.
s.heat Nobody had seen {b} since Tuesday. {a} was the one who minded, and broke the door.
s.bike {a} put out an arm, and {b} walked into it instead of into the road.
s.lift The lift dropped a floor with {b} in it, and stopped. {a} got the doors open, and held them.
s.shaft {b} went over the rail at 31. {a} caught a strap.
s.rain {b} was caught out in the black rain. {a} opened a door that was meant to stay shut.
s.collectors {b} was three payments behind on a lung. {a} told the collectors that they had the wrong floor.
s.crowd {b} went down in the crowd. {a} stood over {b.him} with {a.his} elbows out, and was a wall.
s.floor {b} put a foot through the floor, and then the rest. {a} held on.
s.dogs There were eleven dogs, and {b} had fallen. {a} walked in among them, talking.
s.cold {a} carried {b} the last mile through the snow, telling {b.him} a long story, so that {b.he} would not sleep.

=kind
s {a} did {b} a kindness, and made sure not to be there when {b.he} found it.
s.food {a} always seemed to have made too much. {b} always seemed to be the nearest.
s.night {b} had a bad night to get through. {a} sat there until it was over, and went home and said nothing.
s.work {b} could not lift an arm that winter. {a} did {b.his} work before anyone was up.
s.coat {a} took off a good coat, and told {b} that it had always been tight.
s.money {b} went to pay what {b.he} could, and was told that it was settled. {a} looked at the ceiling.
s.read {a} taught {b} {b.his} letters, in secret, with a [spoon and some flour|nail and a slate|newspaper].
s.roof {a} told everyone that {b} was staying for a week, and did not say which week.
s.word They were all at it, about {b}. {a} said that it wasn't so, and the room went quiet.
s.ride {b} had to get there in time. {a} got {b.him} there in time.
s.grave {b} could not go to the grave, so {a} went, and told it that {b} had sent {a.him}.

=hurt
s.hand {a} lost two fingers, and went on counting on them.
s.leg {a}'s leg set crooked, and after that {a.he} knew the weather a day before anyone.
s.eye {a} lost an eye, and said that it was only stairs that wanted two.
s.ear {a} went deaf on one side, and was told a good many secrets on it.
s.back {a} lifted something one day, and {a.his} back never forgave {a.him}.

=wed
s {a} married {b}. It had begun at {x.met}.
s {a} and {b} met at {x.met}, and were married.
s {b} married {a}. They told everybody that it had been {x.met}, and it had.
s {a} and {b} were married, and it rained, and somebody said that it was lucky.

=secretchild
s {c} was {b}'s child. {d} was told otherwise, and {a} was the one who told him.
s {d} was very proud of {c}, who was {b}'s. {a} let him be.

=delivered
s There was {o.a} in {a}'s wall, from {c} to {d}. It was {yrs} years old. {a} took it to {b}, who was {d}'s blood.
s {c} had never sent it. {yrs} years later {a} put it into the hand of {b}, who was what was left of {d}.

=forgave
s {a} forgave {b}, and meant it about four days in seven.
s {a} set a place for {b} again.

=opened
s {a} opened {x.what}, and called it {shop}.
s {a} hung a sign out, and it was {x.what}: {shop}.

=razed
s {bwas} came down, after {x.age} years.
s {bwas} was {x.age} years old, and came down in a morning.
`);
/* ---------- the parts of those sentences that have to be worked out ---------- */
const shortNm=s=>s.replace(/^the /,'').replace(/, .*$/,'');
const theWhat=s=>!s?'it':/^(a|an) /.test(s)?'the '+shortNm(s.replace(/^an? /,'')):/^(the|somebody|one|his|her|my) ?/.test(s)?s:'the '+s;
/* a secret, as the end of "told Ann …" */
function secretOf(x,id,d=0){const{W,e}=x,q=W.E[id],A=e.r.a,Bb=e.ty==='deathbed'?e.r.b:-1,me=W.P[A],none='something '+PR.he[PGN(me)]+' had never told anyone';if(!q)return none;const N=i=>i===A?PR.he[PGN(me)]:who(x,W.P[i]),His=i=>i===A?PR.his[PGN(me)]:who(x,W.P[i])+'\'s',R=q.r,I=i=>i===A;
  const ob=q.o&&W.O[q.o]?lk('o'+q.o,'the '+shortNm(W.O[q.o].nm)):theWhat(q.x.what),he=PR.he[PGN(me)],hb=Bb>0?PR.his[PGN(W.P[Bb])]:'',U=i=>i===Bb;
  /* it was the one in the chair all along */
  if(Bb>0&&d<2)switch(q.ty){case'stole':if(U(R.a))return`that ${he} knew who had taken ${ob}, and had always known`;break;case'informed':if(U(R.a))return`that ${he} knew who had given them ${I(R.b)?PR.his[PGN(me)]:His(R.b)} name`;break;case'alias':if(U(R.a))return`that ${he} had always known ${hb} right name`;break;case'killed':if(U(R.a))return`that ${he} had known about ${N(R.b)} from the first night`;break;case'affair':case'ended':if((U(R.a)||U(R.b))&&!I(R.a)&&!I(R.b))return`that ${he} had known about ${N(U(R.a)?R.b:R.a)} for years`;break;case'secretchild':if(U(R.c))return`who ${hb} father was: ${N(R.b)}`;break;case'leftbaby':if(U(R.c))return I(R.a)?`that she was ${hb} mother`:`who had left ${PR.him[PGN(W.P[Bb])]} on the step: ${N(R.a)}`}
  switch(q.ty){
    case'stole':case'hidit':case'gaveback':return I(R.a)?`that ${N(R.a)} had taken ${ob}`+(R.b?` from ${N(R.b)}`:''):`who had taken ${ob}: ${N(R.a)}`;
    case'blamed':return`that it had been ${N(R.k)}, and not ${N(R.b)}`;
    case'affair':case'ended':return I(R.a)?`about ${N(R.b)}`:I(R.b)?`about ${N(R.a)}`:`about ${N(R.a)} and ${N(R.b)}`;
    case'informed':return I(R.a)?`that it was ${PR.he[PGN(me)]} who had given them ${His(R.b)} name`:`that it was ${N(R.a)} who had given them ${His(R.b)} name`;
    case'alias':return`${His(R.a)} right name, which was ${q.x.real}`;
    case'killed':case'crime':return R.b?(I(R.a)?`what had really happened to ${N(R.b)}`:`who had killed ${N(R.b)}: ${N(R.a)}`):none;
    case'secretchild':return R.c?`whose child ${N(R.c)} really was: ${I(R.b)?PGN(me)==='f'?'hers':PR.his[PGN(me)]==='their'?'theirs':'his':His(R.b)}`:none;
    case'leftbaby':return I(R.a)?`whose baby had been left at ${His(R.b)} door`:`that the baby at ${His(R.b)} door had been ${His(R.a)}`;
    case'pined':case'toldhim':return I(R.a)?`that ${N(R.a)} had loved ${N(R.b)} all along`:`that ${N(R.a)} was in love with ${N(R.b)}`;
    case'sorry':case'rumor':return`who had started the story about ${N(R.b)}: ${N(R.a)}`;
    case'kind':return I(R.a)?`that it had been ${PR.him[PGN(me)]}, the whole time`:`who had been so good to ${N(R.b)}: ${N(R.a)}`;
    case'mail':case'deathbed':{const inner=q.ty==='mail'?q.x.got:q.x.of;if(d>1||!inner)return q.ty==='mail'?`what had been in a letter of ${His(R.b)}`:none;const s=secretOf(x,inner,d+1);return s}
  }return none}
/* and how they came to know it, if it was not theirs */
function secretTail(x,id){const{W,e}=x,q=W.E[id],me=W.P[e.r.a];if(!q||secretOf(x,id).startsWith('something'))return'';if(q.ty==='mail')return` ${PR.He[PGN(me)]} had read it in somebody else's letter.`;if(q.ty==='deathbed'&&q.r.a!==e.r.a)return` ${PR.He[PGN(me)]} had had it from ${who(x,W.P[q.r.a])}, at another bedside.`;return''}
/* causes, turned into "died ___" */
let CAPW=null;
const HOWDIED=[[/^(saving|defending|trying|looking|carrying|going) /,''],[/^(the first night|the night)/,'on '],[/^childbed$/,'in '],[/^(the winter|the hard winter|the sickness|the cold)$/,'of '],[/^(the cradle|the year |the smallpox year|the long war|the river war|the war |the great fire|the mill fire|the fires|the flood|the big water|the surge|the debt riots|the outage|the frost fair|the long strike|the heat|a duel|a car accident|an accident|a drone collision|the ford|the bread riot|the hedge war|the last rush|the new sky|the blackout|the blizzard|the recall|the lift fall|the storm|the night |the fire summer|the black rain|the balloon|the regatta|the three days|the week )/,'in '],[/^(a cart|a car|an ox|a horse|a tree|the railway)/,'under '],[/^a lift /,'in '],[/, they said$/,'']];
function howDied(c,L){if(!c)return'';if(/^drowned, they said/.test(c))return'by drowning, they said';if(/^a fall, they said/.test(c))return'in a fall, they said';for(const[q,p]of HOWDIED)if(q.test(c))return p+(L?L(c):c).replace(/^Saving/,'saving');return'of '+c}
/* one true thing about somebody who has just died, for the end of the sentence */
const LASTN=new Map();
function lastOf(W,p,t){if(LASTN.W!==W){LASTN.clear();LASTN.W=W;for(const q of W.P)if(q&&q.l)for(const s of new Set([q.l,...(q.nh||[]).map(z=>z[1])])){let A=LASTN.get(s);if(!A)LASTN.set(s,A=[]);A.push(q)}}const s=nmAt(W,p,t)[1],A=(LASTN.get(s)||[]).filter(q=>q.b<t&&!(q.arr>t)&&!q.out&&nmAt(W,q,t)[1]===s);if(A.length<9)return false;for(const q of A)if(q!==p&&q.d>t&&!awayAt(q,t))return false;return true}
function lifeFact(W,p,t){const r=mk(hx(p.id,1717)),o=[],he=PR.He[PGN(p)],his=PR.his[PGN(p)],he_=PR.he[PGN(p)],age=t-p.b,add=(w,s)=>o.push([s,w]);
  if(age<12)return'';
  const J=p.jobs.filter(j=>j[1]<=t&&j[0]&&!/^(child|none|at home|retired)/.test(j[0])).map(j=>[j[0],Math.min(j[2],t)-j[1]]).sort((a,b)=>b[1]-a[1])[0];if(J&&J[1]>18&&!/^(works|lives|looks|does|keeps|runs)/.test(J[0]))add(1.2,`${he} had been ${aan(J[0])} for ${numw(Math.floor(J[1]))} years.`);
  const sp=p.sp.map(i=>W.N[i]).filter(u=>u&&u.t<=t),dead=sp.filter(u=>u.end<t&&u.how==='death').length;if(dead>1)add(3,`${he} had outlived ${numw(dead)} ${p.g==='f'?'husbands':'wives'}.`);if(sp.length>2)add(2,`${he} had been married ${numw(sp.length)} times, and spoke well of all of them.`);if(!sp.length&&age>55)add(1,`${he} had never married, and had once been asked why, and had laughed.`);
  const ch=p.ch.map(i=>W.P[i]).filter(Boolean),lost=ch.filter(c=>c.d<t).length;if(ch.length>6)add(1.6,`${he} had had ${numw(ch.length)} children, and could name them in any order.`);if(lost>2)add(1.8,`${he} had buried ${numw(lost)} of ${his} children.`);if(!ch.length&&age>60)add(.5,`There were no children. There was a good turnout.`);
  const hm=p.homes.filter(h=>h[1]<=t);if(hm.length===1&&age>50&&!p.arr)add(2.2,`${he} had been born in that house, and had never lived in another.`);if(hm.length>7)add(1.6,`${he} had lived behind ${numw(hm.length)} different doors.`);
  if(p.arr&&p.ev.length){const a=W.E[p.ev.find(i=>W.E[i]&&W.E[i].ty==='arrived')];if(a&&a.x.from&&t-p.arr>25)add(1.1,`${he} had come from ${a.x.from}, ${numw(Math.floor(t-p.arr))} years before, and still meant to go back.`)}
  for(const i of p.ev){const e=W.E[i];if(!e||!e.s||e.t>=t||(e.pub&&e.pub<=t)||e.r.a!==p.id)continue;if(e.ty==='stole'&&e.o&&W.O[e.o])add(1.5,`It was never known that it was ${he_} who had taken the ${W.O[e.o].nm}.`);else if(e.ty==='alias')add(1.6,`Nobody had ever found out that it was not ${his} name.`);else if(e.ty==='pined')add(1.4,`${he} had loved ${nameAt(W,W.P[e.r.b],t)} for ${numw(Math.floor(t-e.t))} years, and had not said so.`);else if(e.ty==='informed')add(1,`There was a thing that ${he_} had done once, to ${nameAt(W,W.P[e.r.b],t)}, and had told nobody.`)}
  if(age>20&&lastOf(W,p,t))add(6,`${he} was the last of the ${plur(nmAt(W,p,t)[1])}.`);if(age>96)add(2,`${he} put it down to spite.`);
  return o.length?r.w(o).replace(/’/g,'\''):''}
const ORDC=['the first','the second','the third','the fourth','the fifth','the sixth','the seventh','the eighth','the ninth','the tenth','the eleventh','the twelfth'];
const tok4r=tok;tok=function(k,x){const{W,e,t}=x;if(e)switch(k){
  case'secret':return secretOf(x,e.ty==='mail'?e.x.got:e.x.of);
  case'stail':return secretTail(x,e.ty==='mail'?e.x.got:e.x.of);
  case'ajob':return aan(e.x.job||'neighbor');
  case'aged':{const p=W.P[e.r.a],m=Math.floor((t-p.b)*12);return t-p.b>=2?nwords(ageAt(p,t)):m<1?nwords(Math.max(1,Math.round((t-p.b)*365)))+' days old':m===12?'a year old':nwords(m)+(m===1?' month':' months')+' old'}
  case'mum':{const p=W.P[e.r.a],m=p&&(W.P[p.ma]||W.P[p.pa]);return m?who(x,m):'They'}
  case'facta':{const p=W.P[e.r.a],f=p?lifeFact(W,p,t):'';return f||`${PR.He[PGN(p)]} was ${nwords(ageAt(p,t))}.`}
  case'syrs':{const q=W.E[e.x.of],n=q?Math.floor(t-q.t):1;return n>1?numw(n)+' years':'most of a year'}
  case'thewhat':{const s=e.c&&W.E[e.c[0]];return s&&s.o&&W.O[s.o]?lk('o'+s.o,'the '+shortNm(W.O[s.o].nm)):theWhat(e.x.what)}
  case'aX':case'aY':{const f=W.sg.feud;return f?aan(W.house[f.x[k[1]]].sur):'one of them'}
  case'how':{const c=e.x.cause||'',q=e.c&&W.E[e.c[0]];if(/^saving /.test(c)&&q&&q.ty==='saved'&&q.r.b)return'saving '+who(x,W.P[q.r.b]);if(/^killed by/.test(c))return'at the hands of '+(q&&q.ty==='killed'&&q.r.a?who(x,W.P[q.r.a]):c.slice(10));return howDied(c)}
  case'fact':{const p=W.P[e.r.a];return p?lifeFact(W,p,t):''}
  case'nth':{const m=W.P[e.r.ma];if(!m)return'the first';const i=m.ch.map(c=>W.P[c]).filter(Boolean).sort((a,b)=>a.b-b.b||a.id-b.id).findIndex(c=>c.id===e.r.a);return ORDC[i]||'one more'}
  case'bornat':{const m=W.P[e.r.ma],u=m&&homeAt(W,m,t),f=e.r.pa&&W.P[e.r.pa];const s=u?`It was at ${lk('b'+u.b,bname(W,W.B[u.b],t))}`:'It was on the road';return s+(f?`, and ${who(x,f)} [was sent for water|stood in the road|had to sit down|dropped something]`:'').replace(/\[([^\]]*)\]/,(_,a)=>{const A=a.split('|');return A[Math.floor(x.r()*A.length)]})+'.'}
  case'bwas':{const b=e.b&&W.B[e.b];return b?cap(bname(W,b,e.t-.1)):'The old place'}
  }return tok4r(k,x)};
