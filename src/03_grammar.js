/* ---------- a small grammar machine ----------
   ~name starts a rule; each line under it is one way to say it. <name> inside a line is another rule,
   [a|b] is a choice, and "vt>" keeps a line to those years (v t s 1 2 3 4 5 m y k; c is 1 to 5).
   The same event always expands the same way, so everybody who mentions it agrees about the details. */
const GR={};
function GRAM(src){let cur=null;for(const ln of src.split('\n')){const s=ln.trim();if(!s||s[0]==='#')continue;if(s[0]==='~'){cur=GR[s.slice(1).trim()]=GR[s.slice(1).trim()]||[];continue}
  const m=/^([vtscmykfghwzex0-9]+)>/.exec(s);cur.push({tx:m?s.slice(m[0].length).trim():s,er:m?m[1].replace('c','12345'):''})}}
function gen(r,key,m,depth=0){const A=GR[key];if(!A)return'<'+key+'?>';const mb=m&&typeof BASEC!=='undefined'?BASEC[m]:'';let c=A.filter(l=>!l.er||!m||l.er.includes(m)||(mb&&l.er.includes(mb)));let s=(c.length?c:A)[Math.floor(r()*(c.length?c:A).length)].tx;
  for(let i=0;i<12&&s.indexOf('[')>=0;i++)s=s.replace(/\[([^\[\]]*)\]/g,(_,a)=>{const B=a.split('|');return B[Math.floor(r()*B.length)]});
  if(depth<7)s=s.replace(/<(\w+)>/g,(_,k)=>gen(r,k,m,depth+1));return s}
/* settle the [a|b] choices in a sentence once, so that everyone who repeats it says the same thing */
function alt(r,s){for(let i=0;i<14&&s.indexOf('[')>=0;i++)s=s.replace(/\[([^\[\]]*)\]/g,(_,a)=>{const B=a.split('|');return B[Math.floor(r()*B.length)]});return s}
/* the wordless part of any story: things, places, weather, food */
GRAM(String.raw`
~thing
a spoon
a hat
a goose
a ladder
a button
a kettle
a left boot
a cheese
a chair
a pear
a lantern
a turnip
an umbrella
a wheelbarrow
a bucket
a teapot
a walnut
a candlestick
~little
a button
a thimble
half a walnut shell
a blue bead
a bent pin
a feather
a key
a tooth
a clay marble
a chess pawn
a fish hook
a brass hinge
~animal
a goose
a heron
an otter
a badger
a mule
a hen
a toad
a fox
a cat
a pike
an owl
a goat
a hedgehog
~food
plum pudding
eel pie
onion soup
apple cake
barley bread
pickled pears
honey tart
turnip jam
mutton pasty
burnt custard
~adj
crooked
patient
blue
lost
honest
sleeping
drowned
lucky
left-handed
borrowed
second-best
quiet
~noun
lantern
heron
spoon
mule
goose
fiddler
thief
moon
bell
orchard
ladder
hen
kettle
bishop
pear
~place
v>behind the chapel
v>by the ford
v>at the wood's edge
v>in the threshing barn
vts>at the foot of the mill ladder
vts>in the orchard after dark
ts>on the back stairs of the inn
ts>in the lane behind the hall
ts>by the landing
s>behind the Works
s>under the railway arch
sc>in the coal yard
c>on the fire stairs
c>in the laundry room
c>behind the theater
c>on the roof
m>in the parking levels
m>by the service lift
y>on Level 30
y>in the vents
k>by the river stairs
~hide
v>in the chapel wall
v>under the hearthstone
v>in a hollow of the apple tree
vts>behind the vestry paneling
vts>in the case of the church clock
ts>inside the binding of the big hymnal
ts>under the seventh stair of the inn
s>in the organ, inside the lowest pipe
sc>in the lining of a good coat
sc>behind the mirror in the barber's
c>inside the piano in the school
~body
a crooked way of standing
a laugh like a gate
very small handwriting
cold hands
a habit of counting under the breath
a scar like a fish hook
a voice that carried
an honest face, which was unfortunate
~sky
It was raining.
There was a fog.
It was the first frost.
The moon was up.
It was hot, and nobody had slept.
The wind had dropped.
It was a Sunday.
It was market day.
`);
/* town names are made here too: what the place was first called, and what it wore down to */
GRAM(String.raw`
~tA
Apple
Crab
Bell
Otter
Salt
Ash
Raven
Long
Cold
Marrow
Hollow
Stone
Winter
Honey
Grey
Thorn
Wolf
Heron
Lamp
Goose
Mist
Ember
Seven
Loaf
Quiet
Cart
Lark
Nettle
~tB
ford
water
ham
stead
wick
mouth
bridge
field
combe
landing
market
haven
brook
bourne
ley
gate
`);
const TOWNV=[['the %A %b','%a%b'],['%A %B','%a%b'],['the Old %A %b','%a%b']];
function makeTown(r){const a=gen(r,'tA'),b=gen(r,'tB'),B=b[0].toUpperCase()+b.slice(1);const plur=/ham|stead|wick|ley|combe|haven/.test(b);return[plur?`${a}${b}`:`the ${a} ${B}`,(a+b).replace(/([a-z])\1\1/g,'$1$1')]}

GRAM(String.raw`
~loot
v>a ham
v>a hen
v>a purse
v>the good axe
v>seed barley
v>a wheel of cheese
t>a silver spoon
t>a bolt of blue cloth
t>a goose, already plucked
t>two candlesticks
t>a wig, in its box
t>a purse
s>the rent money
s>a watch
s>a brooch
s>a bicycle
s>a pair of boots off the step
s>a canary, cage and all
c>the cash box
c>a good coat
c>a radio
c>a wedding ring
c>a typewriter
c>the Christmas fund
345>a bicycle
345>a laptop bag with a sandwich in it
m>a bicycle
m>three packages
m>a phone
m>a password
m>a houseplant named Kevin
y>a face
y>six hours of battery
y>a memory of a beach
y>a deposit on a kidney
y>somebody's place in a queue
k>a tin of peaches
k>a blanket
k>the good knife
k>a dry box of matches
g>a prize marrow
g>somebody's turn on the good balcony
g>a cutting from the communal fig
w>an oar
w>a rope, with the boat on the end of it
w>a jar of fresh water
e>a pie off a sill
e>the last biscuit
z>a robot's hat
z>a spoon that had been made by a person
h>a wheelbarrow
h>a jar of plums
`);
