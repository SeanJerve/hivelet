"""Builds the defense deck: one self-contained HTML file, then a PNG of every slide,
a PPTX made of those pictures with the speaker notes, and a PDF.

Run from this folder:  python build.py
Needs Chrome, Pillow and python-pptx. Fonts come from the repository's video/public/fonts.
"""
import base64, html, pathlib, re, subprocess, sys

HERE = pathlib.Path(__file__).resolve().parent
OUT = HERE.parent
REPO = OUT.parent / 'hivelet'
FONTS = REPO / 'video' / 'public' / 'fonts'
CHROME = r'C:\Program Files\Google\Chrome\Application\chrome.exe'
NAME = 'Hivelet defense slides, 9 December 2026'

# Lucide icons (ISC licence), the set the app uses.
ICONS = {
    'search': '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    'code': '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>',
    'clip': '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>',
    'badge': '<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>',
    'home': '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
    'repeat': '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    'cash': '<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>',
    'sheet': '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M8 13h2M14 13h2M8 17h2M14 17h2"/>',
    'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>',
    'chat': '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'phone': '<rect width="14" height="20" x="5" y="2" rx="2"/><path d="M12 18h.01"/>',
    'server': '<rect width="20" height="8" x="2" y="2" rx="2"/><rect width="20" height="8" x="2" y="14" rx="2"/><path d="M6 6h.01M6 18h.01"/>',
    'db': '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>',
    'arrow': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    'users': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
    'cal': '<rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/><path d="m9 16 2 2 4-4"/>',
    'wallet': '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
    'card': '<rect width="20" height="14" x="2" y="5" rx="2"/><path d="M2 10h20"/>',
    'usercheck': '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/>',
    'devices': '<path d="M18 8V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h8"/><path d="M10 19v-3.96 3.15"/><path d="M7 19h5"/><rect width="6" height="10" x="16" y="12" rx="2"/>',
    'gauge': '<path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/>',
    'wifioff': '<path d="M12 20h.01"/><path d="M8.5 16.43a5 5 0 0 1 7 0"/><path d="M2 8.82a15 15 0 0 1 4.17-2.65"/><path d="M10.66 5c4.01-.36 8.14.9 11.34 3.76"/><path d="M16.85 11.25a10 10 0 0 1 2.22 1.68"/><path d="M5 13a10 10 0 0 1 5.24-2.76"/><path d="m2 2 20 20"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'alertc': '<circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>',
    'user': '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    'shield': '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
}

HEX = 'M217.89 34 Q256 12 294.11 34 L429.21 112 Q467.31 134 467.31 178 L467.31 334 Q467.31 378 429.21 400 L294.11 478 Q256 500 217.89 478 L82.79 400 Q44.69 378 44.69 334 L44.69 178 Q44.69 134 82.79 112 Z'


def mark(size):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 512 512"><path d="{HEX}" fill="#17603f"/>'
            '<g fill="none" stroke="#fff" stroke-width="36" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M146 216 L256 126 L366 216"/><path d="M186 244 V366 M326 244 V366 M186 304 H326"/></g></svg>')


def mark_light(size):
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 512 512"><path d="{HEX}" fill="#fff"/>'
            '<g fill="none" stroke="#0f1b15" stroke-width="36" stroke-linecap="round" stroke-linejoin="round">'
            '<path d="M146 216 L256 126 L366 216"/><path d="M186 244 V366 M326 244 V366 M186 304 H326"/></g></svg>')


def top(label):
    return f'<div class="top"><div class="word">{mark(46)}Hivelet</div><div class="where">{label}</div></div>'


# The four specific objectives, word for word from Section 1.2 (FINAL/_src/CHAPTER_1.md).
OBJ = {
    1: 'To analyze the existing apartment management practices of the Fe Galang Da Silva Boarding House to determine the challenges in tenant management, financial tracking, communication, and booking processes, and establish system requirements based on the identified operational gaps and user needs.',
    2: 'To develop the Hivelet system to feature tenant and room management, booking and reservation management, financial tracking with optional online payment recording, a maintenance ticketing and notification system, role-based access control for administrators and tenants, and Progressive Web Application (PWA) support for responsive cross-device accessibility.',
    3: 'To pilot test the developed Hivelet system for functionality, responsiveness, and operational performance.',
    4: 'To evaluate and optimize the system based on the ISO/IEC 25010 software quality model in terms of: Functional suitability, Performance efficiency, Compatibility, Usability, Reliability, Security, Maintainability, Portability.',
}


def obj(n):
    """Objective label in bold, then the objective itself in a formal serif."""
    return (f'<div class="objhd"><div class="olab"><span>Objective {n}</span>'
            f'<span class="word">{mark(40)}Hivelet</span></div><div class="ost">{OBJ[int(n)]}</div></div>')


# Commits each week, Monday to Sunday, counted with `git log --format=%ad --date=short` on main,
# 24 July to 19 November 2026. They sum to 2,137 (Table 3-5); 24 Jul to 28 Aug is 95 and
# 12 Sep to 31 Oct is 1,732, as Section 3.2.3 says. The same counts as Figure 3-10.
WEEKS = [('2026-07-20', 1), ('2026-07-27', 34), ('2026-08-03', 3), ('2026-08-10', 0), ('2026-08-17', 20),
         ('2026-08-24', 37), ('2026-08-31', 0), ('2026-09-07', 55), ('2026-09-14', 624), ('2026-09-21', 310),
         ('2026-09-28', 420), ('2026-10-05', 129), ('2026-10-12', 98), ('2026-10-19', 81), ('2026-10-26', 61),
         ('2026-11-02', 128), ('2026-11-09', 126), ('2026-11-16', 10)]


def commits(w=1620, h=470):
    """The iteration graph: one bar per week, the three periods shaded behind."""
    import datetime as dt
    d0, d1 = dt.date(2026, 7, 20), dt.date(2026, 11, 23)
    L, R, T, B = 70, 10, 120, 50
    X = lambda d: L + (d - d0).days / (d1 - d0).days * (w - L - R)
    Y = lambda v: T + (1 - v / 700) * (h - T - B)
    D = dt.date.fromisoformat
    o = [f'<svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" style="display:block;font-family:var(--jakarta)">']
    bands = [('2026-07-24', '2026-08-29', 'rgba(23,96,63,.07)', 'First working version', '24 Jul to 28 Aug &#183; 95 commits', '#17603f'),
             ('2026-09-12', '2026-11-01', 'rgba(23,96,63,.15)', 'Iteration 1', '12 Sep to 31 Oct &#183; 1,732 commits', '#17603f'),
             ('2026-11-01', '2026-11-23', 'rgba(252,228,180,.75)', 'Iteration 2', 'from 1 Nov', '#7a5616')]
    for a, b, fill, name, sub, col in bands:
        x0, x1 = X(D(a)), X(D(b))
        o.append(f'<rect x="{x0:.0f}" y="8" width="{x1 - x0:.0f}" height="{h - B - 8}" rx="14" fill="{fill}"/>')
        o.append(f'<text x="{x0 + 18:.0f}" y="46" font-family="Sora" font-weight="600" font-size="26" fill="{col}">{name}</text>')
        o.append(f'<text x="{x0 + 18:.0f}" y="84" font-size="26" fill="#45524a">{sub}</text>')
    gx = X(D('2026-08-29')); gm = gx + (X(D('2026-09-12')) - gx) / 2
    o.append(f'<text x="{gm:.0f}" y="46" text-anchor="middle" font-size="22" font-style="italic" fill="#5d6962">System design</text>'
             f'<text x="{gm:.0f}" y="72" text-anchor="middle" font-size="22" font-style="italic" fill="#5d6962">documents</text>')
    for v in (0, 200, 400, 600):
        o.append(f'<line x1="{L}" x2="{w - R}" y1="{Y(v):.0f}" y2="{Y(v):.0f}" stroke="rgba(16,23,19,.1)"/>'
                 f'<text x="{L - 12}" y="{Y(v) + 7:.0f}" text-anchor="end" font-size="24" fill="#5d6962">{v}</text>')
    bw = 6 / 7 * (X(d0 + dt.timedelta(days=7)) - X(d0))
    for day, n in WEEKS:
        x = X(D(day)) + .5 / 7 * (X(d0 + dt.timedelta(days=7)) - X(d0))
        o.append(f'<rect x="{x:.1f}" y="{Y(n):.1f}" width="{bw:.1f}" height="{Y(0) - Y(n):.1f}" rx="5" fill="#17603f"/>')
        if n >= 300:
            o.append(f'<text x="{x + bw / 2:.0f}" y="{Y(n) - 10:.0f}" text-anchor="middle" font-family="Sora" font-weight="700" font-size="26" fill="#101713">{n}</text>')
    for m, lab in (('2026-08-01', 'August'), ('2026-09-01', 'September'), ('2026-10-01', 'October'), ('2026-11-01', 'November')):
        o.append(f'<text x="{X(D(m)):.0f}" y="{h - 14}" font-size="26" fill="#45524a">{lab}</text>')
    o.append('</svg>')
    return ''.join(o)


def diagram(arg):
    key, title, lead, src = arg.split('|')
    return f'''<section class="slide" data-notes="Backup. {title}.">
  {top('Backup')}
  <div class="body" style="display:grid;grid-template-columns:430px 1fr;gap:44px;top:160px">
    <div><h1 style="font-size:56px">{title}</h1><p style="margin-top:20px">{lead}</p></div>
    <div class="shot" style="background:#fff"><img src="{{{{img:{key}}}}}" alt="{title}" style="object-fit:contain;object-position:center"></div>
  </div>
  <div class="foot"><span></span><div class="src"><span>Source: {src}</span><span class="pg"></span></div></div>
</section>'''


# Table 4-17, copied from FINAL/05_CHAPTER_4_RESULTS_AND_DISCUSSION.md. Never change a figure here.
T417 = [('Functional Suitability', '4.80', '4.93'), ('Performance Efficiency', '4.86', '4.89'),
        ('Compatibility', '4.79', '5.00'), ('Usability', '4.80', '4.87'), ('Reliability', '4.78', '4.83'),
        ('Security', '5.00', '4.93'), ('Maintainability', 'not rated', '4.73'), ('Portability', '4.83', '5.00'),
        ('Overall', '4.84', '4.90')]


def rows():
    out = []
    for name, u, t in T417:
        b = name == 'Overall'
        st = 'border-top:2px solid rgba(23,96,63,.25);font-weight:700' if b else 'border-top:1px solid rgba(23,96,63,.1)'
        uc = 'color:var(--ink-faint)' if u == 'not rated' else ''
        out.append(f'<tr style="{st}"><td style="padding:11px 0">{name}</td><td style="text-align:right;{uc}">{u}</td><td style="text-align:right">{t}</td></tr>')
    return ''.join(out)


def b64(p):
    return base64.b64encode(pathlib.Path(p).read_bytes()).decode()


def build_html():
    s = (HERE / 'deck.src.html').read_text(encoding='utf-8')
    s = re.sub(r'\{\{diagram:([^}]*)\}\}', lambda m: diagram(m[1]), s)
    s = re.sub(r'\{\{font:([\w-]+)\}\}', lambda m: b64(FONTS / f'{m[1]}.woff2'), s)
    s = re.sub(r'\{\{img:(\w+)\}\}', lambda m: 'data:image/jpeg;base64,' + b64(HERE / 'img' / f'{m[1]}.jpg'), s)
    s = re.sub(r'\{\{i:(\w+)\}\}', lambda m: f'<svg viewBox="0 0 24 24">{ICONS[m[1]]}</svg>', s)
    s = re.sub(r'\{\{mark:(\d+)\}\}', lambda m: mark(int(m[1])), s)
    s = re.sub(r'\{\{marklight:(\d+)\}\}', lambda m: mark_light(int(m[1])), s)
    s = re.sub(r'\{\{top:([^}]*)\}\}', lambda m: top(m[1]), s)
    s = re.sub(r'\{\{obj:(\d)\}\}', lambda m: obj(m[1]), s)
    s = re.sub(r'\{\{objtext:(\d)\}\}', lambda m: OBJ[int(m[1])], s)
    s = re.sub(r'\{\{svg:(\w+)\}\}', lambda m: 'data:image/svg+xml;base64,' + b64(HERE / 'img' / f'{m[1]}.svg'), s)
    s = s.replace('{{commits}}', commits())
    s = s.replace('{{rows}}', rows())
    left = re.findall(r'\{\{[^}]*\}\}', s)
    if left:
        sys.exit(f'Unfilled placeholders: {left[:5]}')
    out = OUT / f'{NAME}.html'
    out.write_text(s, encoding='utf-8')
    notes = [html.unescape(n) for n in re.findall(r'<section class="slide[^"]*" data-notes="([^"]*)"', s)]
    return out, notes


def render(htmlfile, count):
    d = OUT / 'slides (PNG)'
    d.mkdir(exist_ok=True)
    for old in d.glob('*.png'):
        old.unlink()
    url = htmlfile.as_uri()
    pngs = []
    for i in range(1, count + 1):
        png = d / f'{i:02d}.png'
        subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--window-size=1920,1080',
                        '--virtual-time-budget=4000', f'--screenshot={png}', f'{url}?s={i}'],
                       check=True, capture_output=True)
        pngs.append(png)
        print('rendered', i)
    return pngs


def pptx(pngs, notes):
    from pptx import Presentation
    from pptx.util import Emu
    p = Presentation()
    p.slide_width, p.slide_height = Emu(12192000), Emu(6858000)
    blank = p.slide_layouts[6]
    from PIL import Image
    tmp = OUT / 'slides (PNG)' / '_jpg'
    tmp.mkdir(exist_ok=True)
    for png, note in zip(pngs, notes):
        jpg = tmp / (png.stem + '.jpg')  # JPEG keeps the file small enough to email and upload
        Image.open(png).convert('RGB').save(jpg, quality=90)
        sl = p.slides.add_slide(blank)
        sl.shapes.add_picture(str(jpg), 0, 0, p.slide_width, p.slide_height)
        sl.notes_slide.notes_text_frame.text = note
    out = OUT / f'{NAME}.pptx'
    p.save(out)
    import shutil
    shutil.rmtree(tmp)
    return out


def pdf(pngs):
    from PIL import Image
    ims = [Image.open(x).convert('RGB') for x in pngs]
    out = OUT / f'{NAME}.pdf'
    ims[0].save(out, save_all=True, append_images=ims[1:], resolution=144)
    return out


if __name__ == '__main__':
    h, notes = build_html()
    print('html', h, len(notes), 'slides')
    if '--html' in sys.argv:
        sys.exit()
    pngs = render(h, len(notes))
    print(pptx(pngs, notes))
    print(pdf(pngs))
