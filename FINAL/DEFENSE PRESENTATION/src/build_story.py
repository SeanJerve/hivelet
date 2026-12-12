"""Builds the short reviewer, "The whole story", in the deck's style, as HTML and PDF.

Run from this folder:  python build_story.py
The long version is FINAL/THE_FULL_STORY.md.
"""
import pathlib, re, subprocess, sys

from build import mark, b64, CHROME

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent
FONTS = HERE.parents[2] / 'video' / 'public' / 'fonts'
NAME = 'Hivelet, the whole story (easy reviewer)'

s = (HERE / 'story.src.html').read_text(encoding='utf-8')
s = s.replace('{{css}}', (HERE / 'docs.css').read_text(encoding='utf-8'))
s = re.sub(r'\{\{font:([\w-]+)\}\}', lambda m: b64(FONTS / f'{m[1]}.woff2'), s)
s = re.sub(r'\{\{mark:(\d+)\}\}', lambda m: mark(int(m[1])), s)
left = re.findall(r'\{\{[^}]*\}\}', s)
if left:
    sys.exit(f'Unfilled placeholders: {left[:5]}')

html = OUT / f'{NAME}.html'
pdf = OUT / f'{NAME}.pdf'
html.write_text(s, encoding='utf-8')
subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=6000',
                f'--print-to-pdf={pdf}', html.as_uri()], check=True, capture_output=True)
print(pdf.name, round(pdf.stat().st_size / 1e6, 2), 'MB')
