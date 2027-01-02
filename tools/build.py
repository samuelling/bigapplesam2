#!/usr/bin/env python3
"""Put the page together: page/index.html with every src/*.js in name order."""
import pathlib, re, subprocess, sys
root = pathlib.Path(__file__).resolve().parent.parent
js = '\n'.join(p.read_text() for p in sorted((root / 'src').glob('*.js')))
html = (root / 'page' / 'index.html').read_text()
css = (root / 'page' / 'style.css').read_text() if (root / 'page' / 'style.css').exists() else ''
assert '</script' not in js, 'a script tag inside the script'
# all the files share one scope, and a second function of the same name takes the place of the first without a word
names = re.findall(r'^(?:async )?function\s*\*?\s*([\w$]+)|^(?:const|let|var|class)\s+([\w$]+)', js, re.M)
twice = sorted({n for n in (a or b for a, b in names) if sum(n in pair for pair in names) > 1})
if twice: sys.exit('declared twice: ' + ', '.join(twice))
fonts = (root / 'page' / 'fonts.css').read_text()
out = html.replace('/*CSS*/', css, 1).replace('/*FONTS*/', fonts, 1).replace('/*JS*/', js, 1)
(root / 'index.html').write_text(out)
print('index.html', round(len(out.encode()) / 1024), 'KB')
