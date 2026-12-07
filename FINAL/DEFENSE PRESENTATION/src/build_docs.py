"""Builds the two reading documents in the deck's style, each as HTML and PDF:

  How to present         the script for the five speakers, slide by slide
  Study workbook         everything to know before the defense, read beside the manuscript
  Study workbook (print) the same workbook with little colour, for printing

Run from this folder, after build.py (the guide shows the rendered slides):  python build_docs.py
"""
import base64, io, pathlib, re, subprocess, sys

from build import HERE, OUT, REPO, FONTS, CHROME, ICONS, mark, commits, b64

FIG = REPO / 'docs' / 'FINAL MANUSCRIPT' / 'figures'
SLIDES = OUT / 'slides (PNG)'


def jpeg(path, width):
    """A figure, resized and saved as JPEG inside the page, so the PDFs stay small."""
    from PIL import Image
    im = Image.open(path).convert('RGB')
    if im.width > width:
        im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    buf = io.BytesIO()
    im.save(buf, 'JPEG', quality=72, optimize=True, progressive=True)
    return 'data:image/jpeg;base64,' + base64.b64encode(buf.getvalue()).decode()


def fill(s):
    s = s.replace('{{css}}', (HERE / 'docs.css').read_text(encoding='utf-8'))
    s = re.sub(r'\{\{font:([\w-]+)\}\}', lambda m: b64(FONTS / f'{m[1]}.woff2'), s)
    s = re.sub(r'\{\{fig:([^|}]+)\|(\d+)\}\}', lambda m: jpeg(FIG / m[1], int(m[2])), s)
    s = re.sub(r'\{\{slide:(\d+)\}\}', lambda m: jpeg(SLIDES / f'{int(m[1]):02d}.png', 900), s)
    s = re.sub(r'\{\{img:(\w+)\}\}', lambda m: jpeg(HERE / 'img' / f'{m[1]}.jpg', 1400), s)
    s = re.sub(r'\{\{i:(\w+)\}\}', lambda m: f'<svg class="i" viewBox="0 0 24 24">{ICONS[m[1]]}</svg>', s)
    s = re.sub(r'\{\{mark:(\d+)\}\}', lambda m: mark(int(m[1])), s)
    s = s.replace('{{commits}}', commits())  # sized by .chart svg in docs.css
    left = re.findall(r'\{\{[^}]*\}\}', s)
    if left:
        sys.exit(f'Unfilled placeholders: {left[:5]}')
    return s


def pdf(html_path, pdf_path):
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--no-pdf-header-footer', '--virtual-time-budget=6000',
                    f'--print-to-pdf={pdf_path}', html_path.as_uri()], check=True, capture_output=True)
    return pdf_path


def build(src, name, extra_class=''):
    s = fill((HERE / src).read_text(encoding='utf-8'))
    if extra_class:
        s = s.replace('<html lang="en">', f'<html lang="en" class="{extra_class}">', 1)
    h = OUT / f'{name}.html'
    h.write_text(s, encoding='utf-8')
    p = pdf(h, OUT / f'{name}.pdf')
    print(h.name, round(h.stat().st_size / 1e6, 1), 'MB;', p.name, round(p.stat().st_size / 1e6, 1), 'MB')


if __name__ == '__main__':
    build('guide.src.html', 'How to present, 9 December 2026')
    build('workbook.src.html', 'Hivelet study workbook')
    build('workbook.src.html', 'Hivelet study workbook (print)', 'print')
