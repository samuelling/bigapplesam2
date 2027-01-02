# Working notes

One valley, one seed, six possible futures. The look follows the first Big Apple Sam (night skyline of lit windows,
Windows 3.1 chrome, pixel rooms 16x12, CW 24, CH 20), with everything in it changing by era.

**Old school to look at, new school underneath.** The spirit is After Dark: a dark sky, a flat skyline, lit windows, hard
pixels. The depth goes into the people, the years and the pages, not into effects. So it starts in VGA, there is no halo
behind a tower, the ground is the bottom of the screen with nothing under it, and nothing jumps: what changes, changes bit by
bit, as the windows do. When in doubt, draw the plainer thing.

## Rules for what goes in

- Every seed must read as a different history. If something is the same in every valley, give it parts to draw from.
  `node test/seeds.js` measures it. On Dec 31, 2026: 0.48 of thread kinds shared between two valleys, 0.10 of titles,
  0.08 of big-event sentences.
- The six futures share one past to the last word: the same events, and the same pages, up to the day they part. So
  nothing may look past the day it is about. Use what was true then: `nmAt` for a surname (not `p.l`), `starAt` (not
  `p.star`), `relsAt`/`relAt` for ties (not `p.rel`), `staffAt` for a workplace (not `g.st`), `kidsAt` for children (not
  `p.ch`), `knows(e,id,t)` for a secret (not `e.kn`), `p.gone` for absences. While the years before the split are being
  worked out, `eraIx` won't say what comes after it. Things about the past that are only worked out at the end
  (`10_finish.js`, `10_folk.js`) have their own dice, and numbers put aside for them at the split (`setAside`), so a page
  has the same number in every future.
- The same valley for everybody: a seed must give the same people whatever was grown before it, in whatever order its
  pages are read, and in any browser. So no remembering anything between valleys by name alone, no Math.random, clock,
  sin, exp or pow in the simulation, and no dice inside a sort.
- No real politicians, wars or places. No suicide or self-harm. No known characters.
- The family: first names only, except that Sam and Matt get apple and pear surnames (and their own in the homepage
  years). Gentle stories only. The children are never married, courted or parents, and have no pages of their own under
  18. There is never more than one of anybody here at once. `test/cameo.js` checks all of it.

## How it fits together

- Years are written as canonical years and mapped to each valley's own: `can(W,t)` and `yr(W,y)`. `W.EB` has the era
  bounds, `W.EK` their names. Era letters: f v t s c(1-5) m y k, plus g h (Garden) w (Tide) z (Clockwork) e (Enough)
  x (empty).
- `09_sagas.js`: the big threads, generated during the simulation, one possible turn at a time. `10_folk.js`: the small
  ones (recipe, joke, bet, cup...), worked out at the end; `FOLKW` is the pool, eight to a valley.
- Words are banks: `BANK` with `=type`, then `role eras>line`. Roles: `s` the plain record, `a b c` the people in it, `w` a
  neighbor, `n` the paper. `s.3` is the line for version 3 of an event (`DK` says which detail picks the version).
  Tokens: `{a} {b.he} {x.detail} {s.threadDetail} {pd.publicDetail}`. `[a|b]` is a choice.
  The plain record is mostly in `18_record.js`: say what actually happened, not that something did.
- `capt(W,e)` is the plain sentence for an event; `speak(x,role)` is somebody's own version.
- Papers: `pageOf(W,id)`, ids `p12 e9 o4 b7 l3 g2 s5 n1850 yard tree sam desk q:words`.
- All files share one scope, so names must be unique, and must not hide the browser's (an engine function called
  `history` once broke the address bar). CSS class names are shared too: scope anything short.
- Anything put into a `style="..."` must not have a double quote in it, or the rest of the style is lost without a word.
  Font names take single quotes. (Until Jan 1, 2027 no journal showed its handwriting because of this.) `test/pages.js`
  looks for it.

## One valley after another

**The calendar never goes back.** When the forest has closed over the last city, the years go on, and somebody founds the next village in
it, later. So the valley it starts with runs from 1500 to 2311, the second to 3091, the third to 3891, for as long as it is left
running.

- `W.EB[0]` is the year the last one ended in (`prev.end-1`), and the founders come some thirty to sixty years after that. `W.sh` is how
  many years later than 1584 they came. The same future never comes twice running unless somebody picks it.
- Everything inside is still written in canonical years (1584, 1828, 2016), and only what people see is in their own. So **never write a
  year into the engine or a sentence**: `yr(W,1950)` in code, `{y=1950}` in a line. `test/calendar.js` grows the same valley a million
  years later and looks for anything that changed besides the dates.
- `W.line` is who came before, the oldest first. The sky belongs to the first of them, and stays.
- `18_years.js` is what goes from one to the next. The last person cuts the year into a stone, Sam adds a small cut every winter, and the
  next founders find it, which is how they know what year it is (the thread is called "What year it is"). They never find out of what.
- The tallest towers on the hill leave something standing (`stumps`), which is there in the wood and behind the new village until the
  town needs the stones (`oldStumps`). That is scenery: it must not change who lives where, or a link would open a different valley.
- The pencil notes know better than the people do, and link back to the valley before.

## The seasons

They have a clock of their own (`SEAP`, 0 to 1, in `44_land.js`), because at Steady a year is three seconds and the whole
forest used to flash from one picture to the next. `seasonStep` takes it round once in about a minute (`SEASECS`), whatever
the speed; only at Slow, a year in 25 seconds, and in real time does it follow the calendar. It stands still in a pause. So the trees can be
in leaf in January at the faster speeds. That is on purpose.

- `turnOf(h)` says what a tree is, what it is turning into and how far along it is, in sixths. `h` is the tree's own number,
  and moves its turn a little earlier or later than its neighbors'. `TURNS` holds the times.
- `treeNow` gives the picture to stamp, and `between` mixes two pictures of the same tree in clumps of 2x2. Half-turned
  pictures live in `TMIX`, where the oldest are thrown out, because they are wanted for a few seconds a year.
- `appleNow` is the apple tree: blossom, leaves, apples one at a time, autumn, bare. `snowNow` is how white the ground is,
  `flakesNow` how hard it snows, `treeSnow` what lies on the branches, which goes first.
- Anything new that grows should ask `SEAP`, `snowNow()` or `treeNow()`, never the date.

## Real time

The slowest speed (`setSpeed('real')`, `REAL`). Nothing in the history knows about it: it is all on the picture's side, in
`47_hours.js` (the clock, the sun, everybody's hours), `44_a_day.js` (daylight) and `51_b_sitting.js` (what the camera does and
says). With it off every picture is the same as without it, dot for dot.

- **The clock.** `RC` is the clock on the wall. `T` is the year on the screen with today's date in it (`realT`). What is kept is how many
  years lie between here and there (`RYEAR`; `r` in what is saved), so it is the right day after a week away, and the year changes
  at New Year. Dragging the strip of years changes the year and keeps the date. `WALLOFF` moves the clock, for a look at another hour:
  in the console, `WALLOFF=6*3600e3` is six hours from now.
- **A day goes from three to three** (`RC.h2` runs from 3 to 27), so somebody who goes to bed at half past one is still in yesterday.
- **Everybody has a day** (`dayOf`): up, off to work or school, home, an errand, an evening out, bed. It depends on the age, how old they
  are, what they do, the day of the week in the valley's own calendar (`dow`, the one in their papers), and a little on who they are. It
  is the same whoever asks. `stateOf` is what they are doing now, `whereIn` which room and which chair, `HRS.place` where they are
  when they are out. Far away and close up use the same rule for a lit window (`litIn`): somebody is up behind it.
- **The sun and the moon** are where they really are, 42.4 degrees north, as in the first game. East and west come from the time zone.
  When it is switched on by day, the sun comes up in a few seconds (`ALTS` runs to `RALT`), slowest at the horizon.
- **Weather** is `weatherAt`, which is what the papers use, with the hours filled in.
- **Daylight** (`DQ`, in sixteenths) is the same paint with more light on it (`sunlit`), and colors of its own for the land, which was nearly
  black. Anything new out of doors needs a look at noon: put its color through `sunlit(c)`, or `byDay(night, day)`. The cards with few
  colors get bands of two colors for a sky (`SKYD`), and CGA changes to its cyan, red and white set at sunrise.
- **What it says is what you see.** A caption is made from the chair somebody is in, and holds them in it while it is up. Counts are
  counted. Old news is from the record, never a secret and never from later on.
- **Always night** (`NIGHT`) keeps the sun down and the hour between supper and bedtime, whatever the time is, so then it says
  "evening" where the hour would be (`whenText`).
- **A new valley opens in its city**, here and in the screen saver. Anywhere else a new one opens in the woods, six years before the
  first house, and here that would be six years of nobody.
- `test/real.js` checks all of it with a clock of its own.

## The camera

- **The street is the bottom edge of the screen**, at every zoom and in every card: `FOOT`, held by `clampPos`. The stories have a
  river, but it runs just below the edge. So whatever happens on it has to come up into the street: the frost fair is ice laid
  over the road (`'ice'` in `drawFx`), the old pike jumps into view and drops out again. Boats only come when the sea does (Tide).
- **Zoomed out is the whole valley** (`autoCam`): at least `WIDE` from side to side, more when there is more, and every roof in it.
  The old cards zoom in `STEPS`. The widest, 1/6, is for when the town has outgrown 1/4, which happens once on the way up and once
  on the way down.
- **Zoomed out comes first.** `DIR.hold` keeps the camera there for 16 seconds after a valley opens. Between stories it stays out
  for about 9. It sets off `SPD*2.5` years before the thing happens and is there just in time.
- A caption is a subtitle in a close-up, and goes up into the sky in the wide view (`capPlace`).
- **A zoom is a movement.** The old cards used to show only the distances in `STEPS`, which made a flight from the skyline to a room six
  pictures in a row. Now `STEPS` is only where the camera may stand still; in between it draws every distance there is. Three things
  move it: `flyTo` (straight in or out, or up and over to somebody far away), `zoomAt` (the wheel, the keys and two fingers, on a
  spring, see `stepZoom`), and the slow drift in `stepCam`. All three go by the frames that are drawn.
- **Lights turn into rooms.** Far and near are two ways of drawing. `NK` fades one into the other while the camera moves (`nearNow`).
  The first rooms a browser draws are slow, so it takes some practice looks while the valley stands still (`practise`).
- `test/zoom.js` watches every frame of some zooms: no jumps, no turning back, and a proper place to rest at the end.

## As a Mac screen saver

`58_saver.js` is this page's side of it. The Mac's side is in `samuelling/big-apple-sam`, in `saver2/`, because that repo has the
signing keys. **To bring the screen saver up to date, copy `index.html` to `saver2/index.html` there and push.** The workflow
there builds it, tries it on macOS 15 and 26, and on `main` signs it and has Apple notarize it. What comes out is the run's
`mac2` artifact.

- `SAVER` is what the Mac asked for, and null on the web. There is no window, pointer, sound or network.
- It draws 30 frames a second, and every one the screen can show while the camera moves. The browser's own frames come first; the Mac's
  `BAS2_TICK` only counts when there are none.
- A screen saver's page can be taken for hidden, and then animation frames stop and timers all but stop. So nothing may wait for
  `setTimeout` or `requestAnimationFrame`: use `after(seconds, f)`, which goes by the page's own frames.
- It goes on from the year it had got to (`BAS2_STATE`), and starts with the last picture of the valley (see the top of the file).
- **Go to** in its Options sends `go` (which age) and `goto` (a word, new each time). It goes there once and keeps the word.
- `test/saver.js` runs the page the way the Mac does, with all of that switched off.

## The old graphics cards

`LOW` is the card when it is CGA, EGA or VGA, and null for SVGA, which must stay exactly as it is without all this.
`few()` means sixteen colors or fewer.

- **The picture** (`40_a_card.js`). It is drawn small (about 64,000 dots, whatever shape the screen is), then every dot
  is swapped for one of the card's colors or a pattern of two (`dipData`), and the browser blows it up. `DPR` is then less
  than 1, so a size given in `n*DPR` can come to less than a dot; `fillRect` on the small canvas rounds to whole dots and
  never draws less than one.
- The scene stands still only at the distances in `STEPS`, and on whole dots, so that windows come out the same size. `cam` is what is
  on the screen; `SUB` holds what was rounded off and gives it back before the next move. The patterns of dots go along with the
  picture when it slides and stay put while it zooms (`dipFrom`).
- CGA's colors are chosen by kind, warm, cool or neither (`solve4`), EGA's by eye (`solve`), VGA's 256 from what is in the
  picture (`vgaPick`). Small things, rooms, people and leaves get plain colors (`inkOf`, `fewWall`, `fewLook`, `fewLeaf`),
  because a pattern needs room. `CGAERA` says which set CGA uses in which age.
- **The windows** (`40_b_skin.js`). `page/style.css` is read and written out again for the card, so a new rule there needs
  nothing here: every ink, paper and line is translated. `skinHand` is for what a rule can't work out. Colors inside a
  page's own HTML go through `skinPage`, and pictures through `dipCanvas`.
- **The lettering** (`tools/fonts.py`, `page/fonts.css`): unscii, spaced by width. A character that isn't in `KEEP` shows
  in some other font, so add it there.
- `?card=cga` (or ega, vga, svga) in the address picks one for a look.

## Tests (Node, no browser)

| | |
| --- | --- |
| `test/seeds.js [seeds] [q]` | how alike valleys are |
| `test/samepast.js seeds` | the futures share every event, name, home and job before they part |
| `test/samepages.js seeds futures n` | and every page reads the same, word for word |
| `test/order.js seed future n` | pages don't depend on what was opened before |
| `test/engine.js seeds futures` | another browser would grow the same valley |
| `test/cameo.js [seeds] [futures]` | the family is all right |
| `test/pages.js seeds futures n` | opens pages of every kind |
| `test/say.js seeds future` | every event has words |
| `test/cycle.js seed future n` | the forest comes back, and what is found in it |
| `test/calendar.js [seeds] [future]` | the years go on from one valley to the next, and nothing in the engine minds which year it is |
| `test/paths.js`, `test/pop.js`, `test/threads.js` | futures run, population curve, threads |

These five need Playwright (`NODE_PATH=...`): `test/address.js` for links, reloads, and links into a third valley and back out of it,
`test/zoom.js` for the camera, `test/real.js` for real time,
`test/saver.js` for the Mac screen saver's side of the page (in WebKit), and `test/cards.js` for the old graphics cards: how many colors are really on the screen, in every age and on every kind of
page, and whether zooming, dragging, clicking and the G key still do what they should.

## The address

`#seed.future.pace.year/page`. A later valley adds which time around it is and who came before (`linkTo`, `readHash`):
`#820527246.enough.steady.2440.2.5.garden.steady` is the second valley in 2440, after seed 5 went Garden. That one's things are in its
ground, so opening such a link grows the earlier valley first. From the third time on it also says what year the one before began in,
and then the very first seed and the future and pace of each of the older ones, which is enough to go back through all of them. A year
from before a valley began is taken for an old link, from when they all began in 1500, and moved. The year in the address isn't kept up to date as time passes (that would fill the
browser's history); the tab remembers it instead, so a reload comes back to where it was.
