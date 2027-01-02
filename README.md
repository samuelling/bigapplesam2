# Big Apple Sam 2

One valley, from forest to village to town to city to megacity, and on to whatever comes after that, and back to forest. Then somebody founds the next village on top of what was left, and the years keep counting, into the 3000s and on.

![One valley, with seven hundred years going by from left to right](og.png)

Play it at [linglab.org/bigapplesam2](https://linglab.org/bigapplesam2/), or open `index.html` in a browser. It is one file, with nothing to install.

## What's in it

- **One history, worked out person by person.** A seed grows some seven hundred years of people: who was born to whom, where they lived, who lived above them, what they owed, what they took, and what they never said. A valley holds about 16,000 lives, and every one of them can be read.
- **Different in every valley.** Each seed makes up its own stories. There is always something the founders did and two families who have never got on. About twenty more threads are drawn from a pool of around forty and given their own premise: a letter that arrives a century late, a recipe with one thing left out, a street that only exists on a map, a bet about a rock, a man who was only ever a blot in a register.
- **The calendar never goes back.** In the valley it starts with, the last person leaves in 2291 and the next village is founded in 2365. Its people find a number cut in a stone and count on from there, and never learn what it is counted from. A few of the old towers still stand in their wood, and the pencil notes have links back to who lived in them.
- **Papers that fit the age.** The forest leaves nothing. Then there are parish books, journals, letters and a town paper; then diaries, dial-up boards, homepages with guestbooks, blogs and feeds; then licensed ghosts; then writing on walls. People who couldn't write get a page of what they would have said.
- **Everybody is in everybody else's papers.** The same quarrel, fire or wedding is told by several people who don't agree. Names, things, buildings and years are all links.
- **What they never knew.** Pencil notes in the margin say what the writer didn't find out. "What they didn't know" at the bottom of the window turns them off.
- **Six futures from one past.** Everything up to the end of the city stays the same, word for word. After that it can go Neon, Garden, Ash, Tide, Clockwork or Enough, from **Another future…**
- **Four paces.** Slow, steady, quick, or sudden, where one invention can squeeze a century into a decade.
- **Four graphics cards.** CGA, EGA, VGA and SVGA, at the bottom of the control panel. It starts in VGA, and remembers what you pick. SVGA is every dot your screen has. The other three draw the whole valley in about 320 by 200 dots, with 4, 16 or 256 colors and no more, and the windows, the papers and the lettering keep to the same colors. CGA only had a few fixed sets of colors, so the set changes with the age: red, green and yellow until the city comes, then cyan and magenta.
- **Real time, for sitting in one year.** A year takes a year. The valley has your date and your hour, and the sun, the moon and the daylight that go with them. People get up, go to work, come home, have supper and go to bed, each age at its own hours, and a window is lit when somebody is up behind it. Now and then the camera looks in on one of them and says what they are doing. Come back tomorrow and it is tomorrow there. **Always night** keeps it evening.
- **Seasons at their own pace.** However fast the years go by, the trees take about a minute to get from bud to snow, each in its own time. At Slow and in real time they keep to the calendar.
- **Somebody you may know.** Sam is always by the apple tree and never gets any older. Emma, Emmy, Maya, Everett, Matt, Jenn and two cats come again in every age.

## Getting around

| | |
| --- | --- |
| Scroll or pinch, drag | Zoom and look around |
| Click anyone, or a window | Read what they left behind |
| The strip of years | Drag it to go to any year (in real time, today's date in that year) |
| Space, 1–4 | Pause, and how fast the years go |
| 0 | Real time |
| W, P | Let the camera choose; look in on someone |
| R | The papers: stories still going, people, the churchyard, the year's news |
| M | Sound |
| G | The next graphics card |
| Esc | Back out |

The address holds the valley, the future, the pace, the year and the open page, so **Copy link** sends somebody to exactly what you are reading: `#5.neon.steady.1999/p6088`. It works for the second valley and the tenth, too.

## Changing it

The page is built from numbered files that share one scope:

- `src/0x` works out the history (no browser needed, and the same seed always gives the same valley)
- `src/1x` holds the words
- `src/2x` lays out the papers
- `src/4x` draws the scene
- `src/5x` runs the page
- `page/` holds the HTML and CSS

After a change, run `python3 tools/build.py`, which writes `index.html`, and commit both. The lettering for the old cards is made by `tools/fonts.py` from [unscii](https://github.com/viznut/unscii), bitmaps by Ville-Matias Heikkilä (viznut) that are in the public domain. [NOTES.md](NOTES.md) has the details and the tests.
