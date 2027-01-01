#!/usr/bin/env python3
"""The lettering for the old graphics cards, made from bitmaps.

    python3 tools/fonts.py            writes page/fonts.css (needs: pip install fonttools brotli)

The bitmaps are unscii by Ville-Matias Heikkilä (viznut) (public domain): 8 by 8 for CGA and EGA, 8 by 16 for VGA. tools/pixels holds only the
characters this site uses. They are spaced by width here, except in the -m faces, which keep every letter in its cell for the
terminals. Bold is the letter printed twice, one dot over; italic is its rows pushed sideways.

    python3 tools/fonts.py --take DIR   copies the characters in KEEP from unscii's fontfiles folder again
"""
import base64, io, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PIX = os.path.join(ROOT, 'tools', 'pixels')
KEEP = ''.join(map(chr, range(32, 127))) + '\u00a0¢©·½¼×–—‘’“”…•†°←→◂▸◄►▶▲▼■●♡♥✓─│┌┐└┘═║╔╗╚╝░▒▓█▀▄⅛'
# drawn here, because unscii has none of them or has them in another style
OWN = {
 8: {'’': ['##', '##', '#.'], '‘': ['.#', '##', '##'], '”': ['##.##', '##.##', '#..#.'], '“': ['.#..#', '##.##', '##.##'],
     '›': ['', '#..', '##.', '.##', '##.', '#..'], '✎': ['.....##', '....###', '...###.', '..###..', '.###...', '.##....', '#......'],
     '↺': ['.#.###.', '##....#', '###...#', '......#', '#.....#', '.#...#.', '..###..'], '🎂': ['.#.#.#.', '.#.#.#.', '#######', '#.#.#.#', '#######', '#.....#', '#######']},
 't': {'’': ['.#', '.#', '#.'], '‘': ['.#', '#.', '#.'], '”': ['.#.#', '.#.#', '#.#.'], '“': ['.#.#', '#.#.', '#.#.']},
 16: {'’': ['', '', '##', '##', '.#', '#.'], '‘': ['', '', '.#', '#.', '##', '##'], '”': ['', '', '##.##', '##.##', '.#..#', '#..#.'], '“': ['', '', '.#..#', '#..#.', '##.##', '##.##'],
      '›': ['', '', '', '', '', '#...', '.#..', '..#.', '...#', '..#.', '.#..', '#...'], '✎': ['', '', '', '.....##', '....#.#', '...#..#', '..#..#.', '.#..#..', '#..#...', '#.#....', '##.....', '#......'],
      '↺': ['', '', '', '.#.###.', '##....#', '###...#', '......#', '......#', '#.....#', '.#...#.', '..###..'], '🎂': ['', '', '.#.#.#.', '...#...', '.#.#.#.', '.#.#.#.', '#######', '#.#.#.#', '#######', '#.....#', '#######', '#######']},
}

def read(name):
    d = {}
    for l in open(os.path.join(PIX, name + '.hex'), encoding='utf-8'):
        if ':' in l:
            a, b = l.strip().split(':'); d[int(a, 16)] = b
    return d

def rows(h, hexs):
    b = len(hexs) // h; w = b * 4
    return [[(int(hexs[i * b:(i + 1) * b], 16) >> (w - 1 - x)) & 1 for x in range(w)] for i in range(h)]

def glyphs(name, h, own, mono):
    d = read(name); G = {}
    for c, v in d.items():
        n = h if len(v) in (h * 2, h * 4) else None
        if n: G[chr(c)] = rows(h, v)
    dot = [x for x in range(8) if any(r[x] for r in G['.'])]   # three full stops, close together
    G['…'] = [(r[dot[0]:dot[-1] + 1] + [0]) * 2 + r[dot[0]:dot[-1] + 1] for r in G['.']]
    for c, r in own.items():
        w = max(map(len, r)); G[c] = [[1 if x < len(r[y]) and r[y][x] == '#' else 0 for x in range(w)] if y < len(r) else [0] * w for y in range(h)]
    fig = max(sum(any(r[x] for r in G[c]) for x in range(8)) for c in '0123456789')
    out = {}
    for c, g in G.items():
        w = len(g[0])
        if mono:
            if c in own: pad = (8 - w) // 2; g = [[0] * pad + r + [0] * (8 - w - pad) for r in g]
            out[c] = (g, len(g[0])); continue
        cols = [x for x in range(w) if any(r[x] for r in g)]
        if not cols: out[c] = ([[0] * 4 for _ in g], 4); continue
        if c in '─│┌┐└┘═║╔╗╚╝░▒▓█▀▄': out[c] = (g, w); continue
        a, b = cols[0], cols[-1]; g = [r[a:b + 1] for r in g]; w = b - a + 1
        if c in '0123456789':   # figures all take the same room, so years line up
            pad = max(0, fig - w); l = pad // 2; g = [[0] * l + r + [0] * (pad - l) for r in g]; w = len(g[0])
        out[c] = (g, w + 1)
    return out

def bold(G): return {c: (g, w) if c in '…░▒▓█' else ([[1 if (x < len(r) and r[x]) or (x and r[x - 1]) else 0 for x in range(len(r) + 1)] for r in g], w + 1) for c, (g, w) in G.items()}
def slant(G, h):
    o = {}
    for c, (g, w) in G.items():
        s = [max(0, (h - 1 - h // 8 - y)) * 2 // (h // 2 * 1 + (0 if h == 8 else 2)) if h == 8 else max(0, 12 - y) // 4 for y in range(h)]
        m = max(s); o[c] = ([[0] * s[y] + r + [0] * (m - s[y]) for y, r in enumerate(g)], w)
    return o

def contours(g, h, u, base):
    """outlines of the dots, traced around the outside so nothing shows between them"""
    W = len(g[0]); f = lambda x, y: 0 <= x < W and 0 <= y < h and g[y][x]
    E = {}
    for y in range(h):
        for x in range(W):
            if not g[y][x]: continue
            if not f(x, y - 1): E.setdefault((x, y), []).append((x + 1, y))
            if not f(x + 1, y): E.setdefault((x + 1, y), []).append((x + 1, y + 1))
            if not f(x, y + 1): E.setdefault((x + 1, y + 1), []).append((x, y + 1))
            if not f(x - 1, y): E.setdefault((x, y + 1), []).append((x, y))
    out = []
    while E:
        s = next(iter(E)); p = s; d = None; L = []
        while True:
            opts = E[p]
            if len(opts) > 1 and d:  # where two dots touch at a corner, turn right, and keep them apart
                right = {(1, 0): (0, 1), (0, 1): (-1, 0), (-1, 0): (0, -1), (0, -1): (1, 0)}[d]
                q = next((o for o in opts if (o[0] - p[0], o[1] - p[1]) == right), opts[0])
            else: q = opts[0]
            opts.remove(q)
            if not opts: del E[p]
            nd = (q[0] - p[0], q[1] - p[1])
            if nd != d: L.append(p)
            d = nd; p = q
            if p == s: break
        if len(L) > 1 and ((L[0][0] == L[1][0] == L[-1][0]) or (L[0][1] == L[1][1] == L[-1][1])): L = L[1:]
        out.append([(x * u, (base - y) * u) for x, y in L])
    return out

def make(G, h, base, fam, wt, it):
    from fontTools.fontBuilder import FontBuilder
    from fontTools.pens.ttGlyphPen import TTGlyphPen
    u = 1024 // h; names = ['.notdef'] + ['u%04X' % ord(c) for c in sorted(G)]; cmap = {ord(c): 'u%04X' % ord(c) for c in G}; gl = {}; hm = {}
    def draw(g, w):
        p = TTGlyphPen(None)
        for c in contours(g, h, u, base):
            p.moveTo(c[0]); [p.lineTo(q) for q in c[1:]]; p.closePath()
        return p.glyph(), (w * u, 0)
    gl['.notdef'], hm['.notdef'] = draw([[1] * 5 if y in (1, h - 2) else [1, 0, 0, 0, 1] if 1 < y < h - 2 else [0] * 5 for y in range(h)], 6)
    for c, (g, w) in G.items(): gl['u%04X' % ord(c)], hm['u%04X' % ord(c)] = draw(g, w)
    fb = FontBuilder(1024, isTTF=True); fb.setupGlyphOrder(names); fb.setupCharacterMap(cmap); fb.setupGlyf(gl)
    fb.setupHorizontalMetrics({n: (hm[n][0], getattr(gl[n], 'xMin', 0) or 0) for n in names})
    asc, desc = base * u, -(h - base) * u
    fb.setupHorizontalHeader(ascent=asc, descent=desc); st = ('Bold ' if wt > 400 else '') + ('Italic' if it else '') or 'Regular'
    fb.setupNameTable({'familyName': fam, 'styleName': st.strip(), 'uniqueFontIdentifier': fam + st, 'fullName': fam + ' ' + st, 'psName': (fam + '-' + st).replace(' ', ''), 'version': 'Version 1.0'})
    fb.setupOS2(sTypoAscender=asc, sTypoDescender=desc, sTypoLineGap=0, usWinAscent=asc, usWinDescent=-desc, usWeightClass=wt, sxHeight=5 * u if h == 8 else 7 * u, sCapHeight=7 * u if h == 8 else 10 * u, fsSelection=(1 if it else 0) | (32 if wt > 400 else 0) or 64)
    fb.setupPost(isFixedPitch=0); fb.font['head'].macStyle = (1 if wt > 400 else 0) | (2 if it else 0)
    fb.font['head'].created = fb.font['head'].modified = 3786825600
    fb.font.flavor = 'woff2'; b = io.BytesIO(); fb.font.recalcTimestamp = False; fb.save(b); return b.getvalue()

def main():
    if '--take' in sys.argv:
        src = sys.argv[sys.argv.index('--take') + 1]; os.makedirs(PIX, exist_ok=True)
        for n in ('unscii-8', 'unscii-8-thin', 'unscii-16'):
            want = {ord(c) for c in KEEP}; L = [l for l in open(os.path.join(src, n + '.hex'), encoding='latin1') if ':' in l and int(l.split(':')[0], 16) in want]
            open(os.path.join(PIX, n + '.hex'), 'w').writelines(L); print(n, len(L))
    o8, o16 = OWN[8], OWN[16]; thin = {**o8, **OWN['t']}
    A = glyphs('unscii-8', 8, o8, 0); T = glyphs('unscii-8-thin', 8, thin, 0); V = glyphs('unscii-16', 16, o16, 0)
    M = glyphs('unscii-8', 8, o8, 1); MV = glyphs('unscii-16', 16, o16, 1)
    F = [('BAS C', 400, 0, A, 8, 7), ('BAS C', 700, 0, bold(A), 8, 7), ('BAS C', 400, 1, slant(A, 8), 8, 7),
         ('BAS E', 400, 0, T, 8, 7), ('BAS E', 700, 0, A, 8, 7), ('BAS E', 400, 1, slant(T, 8), 8, 7),
         ('BAS V', 400, 0, V, 16, 12), ('BAS V', 700, 0, bold(V), 16, 12), ('BAS V', 400, 1, slant(V, 16), 16, 12),
         ('BAS 8m', 400, 0, M, 8, 7), ('BAS 16m', 400, 0, MV, 16, 12)]
    css = ['/* made by tools/fonts.py from tools/pixels; the bitmaps are unscii, by Ville-Matias Heikkilä (viznut), in the public domain */']; tot = 0
    for fam, wt, it, G, h, base in F:
        b = make(G, h, base, fam, wt, it); tot += len(b)
        css.append("@font-face{font-family:'%s';font-weight:%d;font-style:%s;src:url(data:font/woff2;base64,%s) format('woff2')}" % (fam, wt, 'italic' if it else 'normal', base64.b64encode(b).decode()))
    open(os.path.join(ROOT, 'page', 'fonts.css'), 'w').write('\n'.join(css) + '\n'); print(len(F), 'faces', round(tot / 1024, 1), 'KB')

main()
