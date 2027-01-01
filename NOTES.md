# Working notes

One valley, one seed, six possible futures. The look follows the first Big Apple Sam (night skyline of lit windows,
Windows 3.1 chrome, pixel rooms 16x12, CW 24, CH 20), with everything in it changing by era.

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
- Never draw the canvas into itself in a loop; `mirror()` in `44_land.js` copies it once.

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
| `test/say.js seeds future` | every event has words (flags "a lot/good/second" wrongly) |
| `test/cycle.js seed future n` | the forest comes back, and what is found in it |
| `test/paths.js`, `test/pop.js`, `test/threads.js` | futures run, population curve, threads |

`NODE_PATH=... node test/address.js` needs Playwright: links, reloads, and links out of a second valley.

## The address

`#seed.future.pace.year/page`. A later valley adds which time around it is and which valley came before it
(`#820527246.enough.steady.1540.2.5.garden.steady`), because that one's things are in its ground; opening such a link
grows the earlier valley first. The year in the address isn't kept up to date as time passes (that would fill the
browser's history); the tab remembers it instead, so a reload comes back to where it was.
