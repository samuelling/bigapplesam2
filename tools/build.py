#!/usr/bin/env python3
"""Put the page together: page/index.html with every src/*.js in name order."""
import pathlib, re, subprocess, sys
root = pathlib.Path(__file__).resolve().parent.parent
js = '\n'.join(p.read_text() for p in sorted((root / 'src').glob('*.js')))
html = (root / 'page' / 'index.html').read_text()
css = (root / 'page' / 'style.css').read_text() if (root / 'page' / 'style.css').exists() else ''
assert '</script' not in js, 'a script tag inside the script'
fonts = (root / 'page' / 'fonts.css').read_text()
out = html.replace('/*CSS*/', css, 1).replace('/*FONTS*/', fonts, 1).replace('/*JS*/', js, 1)
(root / 'index.html').write_text(out)
print('index.html', round(len(out.encode()) / 1024), 'KB')
