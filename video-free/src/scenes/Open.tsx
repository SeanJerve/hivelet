// The cold open and the title. Same story, cut to the beat (7 Dec 2026, after Sean's notes on the
// first render: slower, the workbook goes into the drive, the ring is revealed as the camera pulls
// back, and the problems become the mark the way the first film's hive did):
//   0     Her spreadsheet, typed into by hand. "33 units." "Every peso. Every tenant."
//   92    "One spreadsheet. One flash drive." The sheet folds into her workbook file, which slides
//         into the drive's connector and is gone; the drive's light comes on.
//   P     The five problems, one a bar each, hard cuts: duplicates nobody caught, rows left
//         incomplete, repairs lost in a chat, tenants having to ask what they owe, inquiries from
//         everywhere.
//   RING  The camera pulls back from the last problem: all six already sit on a ring round
//         "Nothing connected." (each at its own depth, so they part as the camera moves); the
//         links between neighbours reach for each other slowly, stop short, and break.
//   HIVE  Each bends into a hexagon with its icon and flies into a hive; twelve more cells gather;
//         the cells close up into one piece and its outline straightens into the mark (BRAAM).
// Then the title, in the light: the mark, the name, "Demo" behind; the first chapter's hexagon
// grows out of the mark where it stands.
// Facts: Chapter 4 and 5 (two sheets on removable storage, invoice numbers used twice, 402 of
// 937 rows with no anniversary date and no deposit, requests by message). How prospects asked
// before (social media, text, walk-in) is from Sean, 29 Sep 2026.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CircleHelp, FileSpreadsheet, Inbox, MessageCircle, ReceiptText, Table2} from 'lucide-react';
import {C, jakarta, sora} from '../theme';
import {camera, easeIn, easeInOut, easeOut, expoOut, gentle, lerp, pop, t01, useFrame} from '../anim';
import {Bg, Honeycomb, Stage} from '../fx';
import {Mark} from '../ui/Kit';
import {Title} from '../motion';
import {Ask, Chat, FileCard, Inquiries, Receipt, Rows, Sheet, Usb} from './Props';

// cues.mjs and capture/score.mjs repeat these numbers.
export const OPEN = {one: 92, problems: [212, 272, 332, 392, 452], ring: 512, reveal: 48, reach: 566, snap: 612, hive: 664, centre: 774, braam: 856, len: 900};
const FUSE = {s0: OPEN.braam - 52, s1: OPEN.braam - 26, m0: OPEN.braam - 26, m1: OPEN.braam + 2, green: '#3f9a6b'};
// The mark's size where the open hands over to the title: circumradius MARK_R, centred.
export const MARK_R = 150;
const markSize = (r: number) => (r * 512) / 244;

type Key = 'usb' | 'receipts' | 'rows' | 'chat' | 'ask' | 'inquiries';
const ORDER: Key[] = ['usb', 'receipts', 'rows', 'chat', 'ask', 'inquiries'];
// Each prop's box, the size it is drawn at in its own problem.
const BOX: Record<Key, [number, number]> = {usb: [520, 300], receipts: [640, 380], rows: [820, 520], chat: [700, 380], ask: [640, 260], inquiries: [740, 580]};
const ICON = {usb: FileSpreadsheet, receipts: ReceiptText, rows: Table2, chat: MessageCircle, ask: CircleHelp, inquiries: Inbox};
// Where each sits on the ring round "Nothing connected." (degrees, 0 is right), and how far in
// front of or behind the ring it stands while the camera pulls back (the parallax).
const RING_ANG: Record<Key, number> = {usb: 180, receipts: 240, rows: 300, chat: 360, ask: 420, inquiries: 480};
const DEPTH: Record<Key, number> = {usb: 0.16, receipts: -0.12, rows: 0.08, chat: -0.16, ask: 0.12, inquiries: 0};
const RX = 640, RY = 330, RING_S = 0.34;
const rad = (d: number) => (d * Math.PI) / 180;
const ringAt = (k: Key) => ({x: 960 + RX * Math.cos(rad(RING_ANG[k])), y: 540 + RY * Math.sin(rad(RING_ANG[k]))});
// The last problem's place and size on screen, where the pull-back starts from.
const LAST = {x: 1330, y: 540, s: 1.3 * 1.05};

// ---- The hive (the first film's, in screen pixels) ------------------------------------------
// Flat-topped cells, so the hive as a whole stands point-up, as the mark does.
const HR = 46;
const SQ3 = Math.sqrt(3);
const axial = (q: number, r: number) => ({x: 960 + HR * 1.5 * q, y: 540 + HR * SQ3 * (r + q / 2)});
// Each problem goes to the ring-one cell just clockwise of it, so no two paths cross.
const TARGET: Record<Key, [number, number]> = {usb: [-1, 0], receipts: [0, -1], rows: [1, -1], chat: [1, 0], ask: [0, 1], inquiries: [-1, 1]};
const RING2 = (() => {
  const out: [number, number][] = [];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) === 2) out.push([q, r]);
  const a = ([q, r]: [number, number]) => { const p = axial(q, r); return Math.atan2(p.y - 540, p.x - 960); };
  return out.sort((m, n) => a(m) - a(n));
})();
const SHADES = [C.brand, '#1f7048', C.brandStrong, '#2a8a5c', C.brandBright, '#236b47'];
const CELL_R = 0.95 * HR;
const HEX_W = 2 * CELL_R, HEX_H = SQ3 * CELL_R;
// A rectangle whose corners slide to a flat-topped hexagon as m goes 0 to 1.
const morphClip = (m: number, pad: number) => {
  const x1 = `calc(${25 * m}% - ${pad}px)`, x2 = `calc(${100 - 25 * m}% + ${pad}px)`;
  const T = `${-pad}px`, B = `calc(100% + ${pad}px)`;
  return `polygon(${x1} ${T}, ${x2} ${T}, calc(100% + ${pad}px) 50%, ${x2} ${B}, ${x1} ${B}, ${-pad}px 50%)`;
};
const HEX_CLIP = morphClip(1, 0);
const hexPoints = (cx: number, cy: number, r: number) => Array.from({length: 6}, (_, k) => `${(cx + r * Math.cos(rad(60 * k))).toFixed(2)},${(cy + r * Math.sin(rad(60 * k))).toFixed(2)}`).join(' ');

// The whole hive's outline (the edges no two cells share) and the mark's own rounded hexagon
// (HEX_PATH in ui/Kit.tsx), cut into the same number of steps, so the one can move point by point
// into the other: the hive's six blunt ends land on the mark's six corners.
type Pt = {x: number; y: number};
const MORPH_N = 720;
const resample = (loop: Pt[], n: number): Pt[] => {
  const pts = [...loop, loop[0]];
  const cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y));
  const total = cum[cum.length - 1];
  const out: Pt[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const d = (k * total) / n;
    while (cum[j + 1] < d) j++;
    const u = (d - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push({x: lerp(pts[j].x, pts[j + 1].x, u), y: lerp(pts[j].y, pts[j + 1].y, u)});
  }
  return out;
};
const HIVE_OUTLINE: Pt[] = (() => {
  const cells: [number, number][] = [];
  for (let q = -2; q <= 2; q++) for (let r = -2; r <= 2; r++) if (Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r)) <= 2) cells.push([q, r]);
  const key = (p: Pt) => `${Math.round(p.x * 1000)},${Math.round(p.y * 1000)}`;
  const edges: [Pt, Pt][] = [];
  const count = new Map<string, number>();
  for (const [q, r] of cells) {
    const c = {x: 1.5 * q, y: SQ3 * (r + q / 2)};
    const v = Array.from({length: 6}, (_, k) => ({x: c.x + Math.cos(rad(60 * k)), y: c.y + Math.sin(rad(60 * k))}));
    for (let k = 0; k < 6; k++) {
      const a = v[k], b = v[(k + 1) % 6];
      edges.push([a, b]);
      const u = [key(a), key(b)].sort().join('|');
      count.set(u, (count.get(u) ?? 0) + 1);
    }
  }
  const outer = edges.filter(([a, b]) => count.get([key(a), key(b)].sort().join('|')) === 1);
  const next = new Map(outer.map((e) => [key(e[0]), e]));
  let e = outer.find(([a, b]) => Math.abs(a.y - b.y) < 1e-6 && a.y < -4 && a.x < 0)!;
  const loop: Pt[] = [{x: 0, y: e[0].y}];
  for (let i = 0; i < outer.length; i++) { loop.push(e[1]); e = next.get(key(e[1]))!; }
  return resample(loop, MORPH_N);
})();
const MARK_OUTLINE: Pt[] = (() => {
  const Q = (a: Pt, c: Pt, b: Pt, n = 24) => Array.from({length: n}, (_, i) => { const t = (i + 1) / n; return {x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t * t * b.y}; });
  const P = (x: number, y: number) => ({x, y});
  const top = Q(P(217.89, 34), P(256, 12), P(294.11, 34), 48);
  const loop: Pt[] = [P(256, 23), ...top.slice(24),
    P(429.21, 112), ...Q(P(429.21, 112), P(467.31, 134), P(467.31, 178)),
    P(467.31, 334), ...Q(P(467.31, 334), P(467.31, 378), P(429.21, 400)),
    P(294.11, 478), ...Q(P(294.11, 478), P(256, 500), P(217.89, 478)),
    P(82.79, 400), ...Q(P(82.79, 400), P(44.69, 378), P(44.69, 334)),
    P(44.69, 178), ...Q(P(44.69, 178), P(44.69, 134), P(82.79, 112)),
    P(217.89, 34), ...top.slice(0, 23)];
  return resample(loop.map((p) => ({x: (p.x - 256) / 244, y: (p.y - 256) / 244})), MORPH_N);
})();
const outlinePath = (pts: Pt[]) => 'M' + pts.map((p) => `${p.x.toFixed(2)} ${p.y.toFixed(2)}`).join(' L') + ' Z';
const mix = (a: string, b: string, t: number) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');

// ---- The links along the ring ------------------------------------------------------------
// The stretch of the ellipse between two neighbours, outside both of their boxes.
const slice = (pts: Pt[], a: number, b: number) => {
  if (b <= a) return '';
  const at = (t: number) => { const i = Math.min(pts.length - 2, Math.floor(t)); const u = t - i; return {x: lerp(pts[i].x, pts[i + 1].x, u), y: lerp(pts[i].y, pts[i + 1].y, u)}; };
  const out = [at(a)];
  for (let i = Math.ceil(a); i < b; i++) out.push(pts[i]);
  out.push(at(b));
  return out.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
};
const LINKS = ORDER.map((a, i) => {
  const b = ORDER[(i + 1) % ORDER.length];
  const N = 90;
  const pts = Array.from({length: N + 1}, (_, n) => { const t = rad(RING_ANG[a] + (60 * n) / N); return {x: 960 + RX * Math.cos(t), y: 540 + RY * Math.sin(t)}; });
  const box = (k: Key) => ({...ringAt(k), hw: (BOX[k][0] / 2) * RING_S + 18, hh: (BOX[k][1] / 2) * RING_S + 18});
  const inside = (p: Pt, k: Key) => { const q = box(k); return Math.abs(p.x - q.x) < q.hw && Math.abs(p.y - q.y) < q.hh; };
  const i0 = pts.findIndex((p) => !inside(p, a));
  let i1 = N;
  while (i1 > 0 && inside(pts[i1], b)) i1--;
  return {pts, i0, i1};
});

const Prop: React.FC<{k: Key; f: number; at: number}> = ({k, f, at}) => {
  if (k === 'usb') return <div style={{display: 'flex', alignItems: 'center', gap: 0}}><Usb led={1} /></div>;
  if (k === 'receipts') {
    const a = pop(f, at + 4, {damping: 16, stiffness: 120}), b = pop(f, at + 12, {damping: 16, stiffness: 120});
    return (
      <div style={{position: 'relative', width: 640, height: 380}}>
        <Receipt no="5074" amt="4,500" unit="1e" ring={t01(f, at + 24, at + 44)} style={{position: 'absolute', left: 20, top: 90, transform: `rotate(${lerp(-18, -7, a)}deg) translateX(${(1 - a) * -200}px)`, opacity: Math.min(1, a * 2)}} />
        <Receipt no="5074" amt="4,800" unit="2b" ring={t01(f, at + 28, at + 48)} style={{position: 'absolute', left: 280, top: 40, transform: `rotate(${lerp(16, 6, b)}deg) translateX(${(1 - b) * 200}px)`, opacity: Math.min(1, b * 2)}} />
      </div>
    );
  }
  if (k === 'rows') return <Rows f={f} at={at - 8} />;
  if (k === 'chat') return <Chat f={at + (f - at) * 1.3} at={at - 6} />;
  if (k === 'ask') return <Ask f={f} at={at - 4} />;
  return <Inquiries f={at + (f - at) * 1.4} at={at - 4} />;
};

export const Open: React.FC = () => {
  const f = useFrame();
  const P = OPEN.problems;

  // ---- The sheet, then the file going into the drive ----------------------------------
  const cam = camera(f, [
    {at: 0, x: 980, y: 380, s: 1.18, rx: 34, rz: -12},
    {at: 0, x: 760, y: 470, s: 0.96, rx: 22, rz: -7, dur: 110},
    {at: 100, x: 750, y: 440, s: 0.5, rx: 0, rz: 0, dur: 40},
  ], 2, 1200, 560);
  const fold = t01(f, 112, 138, easeInOut);
  const sheetOn = f < 140;
  const card = t01(f, 128, 140);
  const drive = pop(f, 136, {damping: 20, stiffness: 110});
  // The file rests, then slides into the drive's connector and narrows to it; the drive stands
  // in front, so the file goes in rather than across it. Then the light comes on.
  const DRIVE = {x: 1420, y: 485};
  const MOUTH = DRIVE.x + 4;
  const slide = t01(f, 152, 188, easeInOut);
  const shrink = t01(f, 152, 176, easeInOut);
  const sc = lerp(1, 0.28, shrink);
  const cardCX = lerp(1170, MOUTH + 150 * 0.28 + 8, slide);
  const ledOn = f >= 192 ? 1 : 0;
  const fileOut = t01(f, P[0] - 8, P[0], easeIn);

  // ---- The problems: each on a hard cut, its prop arriving from depth ------------------
  const beat = (i: number) => {
    const at = P[i], next = i < P.length - 1 ? P[i + 1] : OPEN.ring;
    const inP = pop(f, at, {damping: 18, stiffness: 110});
    // The last one is not cut away: the camera pulls back from it onto the ring.
    const out = i < P.length - 1 ? t01(f, next - 6, next + 2, easeIn) : 0;
    return {at, inP, out, on: f >= at - 1 && f < (i < P.length - 1 ? next + 2 : OPEN.ring)};
  };

  // ---- The ring: revealed by the camera pulling back from the last problem ------------
  const pull = t01(f, OPEN.ring, OPEN.ring + OPEN.reveal, easeInOut);
  const F = ringAt('inquiries');
  const S0 = LAST.s / RING_S;
  const S = lerp(S0, 1, pull);
  const A = {x: lerp(LAST.x, F.x, pull), y: lerp(LAST.y, F.y, pull)};
  const bob = (i: number) => Math.sin((f + i * 23) / 30) * 8 * t01(f, OPEN.ring + OPEN.reveal - 10, OPEN.ring + OPEN.reveal + 30);
  const ringScreen = (k: Key, i: number) => {
    const p = ringAt(k);
    const par = 1 + DEPTH[k] * (1 - pull) * 1.6;
    return {x: A.x + (p.x - F.x) * S * par, y: A.y + (p.y - F.y) * S * par + bob(i), s: RING_S * S * par};
  };
  const reach = t01(f, OPEN.reach, OPEN.reach + 40, gentle);
  const snap = t01(f, OPEN.snap, OPEN.snap + 8);

  // ---- The hive becoming the mark ------------------------------------------------------
  const H = OPEN.hive;
  const fused = f >= FUSE.s0;
  const centre = pop(f, OPEN.centre);
  const close = t01(f, FUSE.s0 + 4, FUSE.s1, easeInOut);
  const oneColour = t01(f, FUSE.s0, FUSE.s1 - 4, easeInOut);
  const iconsOut = t01(f, FUSE.s0, FUSE.s0 + 16, easeInOut);
  const morph = t01(f, FUSE.m0, FUSE.m1, easeInOut);
  const glow = t01(f, FUSE.s0, OPEN.braam - 6) * (1 - t01(f, OPEN.braam, OPEN.braam + 24));
  const give = 1 + 0.035 * Math.sin(Math.PI * t01(f, OPEN.braam, OPEN.braam + 22));
  const hexCol = mix(FUSE.green, C.brand, t01(f, OPEN.braam - 4, OPEN.braam + 30));
  const spacing = lerp(1, 0.95, close);
  const CELL_ICON = 30;
  const cells = [
    {q: 0, r: 0, shade: FUSE.green, Icon: null as null | typeof Inbox},
    ...ORDER.map((k, i) => ({q: TARGET[k][0], r: TARGET[k][1], shade: SHADES[i], Icon: ICON[k]})),
    ...RING2.map(([q, r], j) => ({q, r, shade: SHADES[(j + 2) % 6], Icon: null})),
  ].map((c) => {
    const a = axial(c.q, c.r);
    return {...c, x: 960 + (a.x - 960) * spacing, y: 540 + (a.y - 540) * spacing};
  });
  const outline = (k: number) => outlinePath(HIVE_OUTLINE.map((p, i) => {
    const q = MARK_OUTLINE[i];
    return {x: 960 + lerp(p.x * CELL_R, q.x * MARK_R, k) * give, y: 540 + lerp(p.y * CELL_R, q.y * MARK_R, k) * give};
  }));

  return (
    <AbsoluteFill style={{background: C.deep}}>
      <Bg mood="night" glowX={56} />
      <AbsoluteFill style={{opacity: t01(f, 0, 14)}}>
        {/* The sheet, folding into her workbook. */}
        {sheetOn ? (
          <Stage cam={cam} w={1500} h={880} persp={2400}>
            <div style={{transformOrigin: '750px 440px', transform: `scale(${lerp(1, 0.2, fold)})`, opacity: 1 - t01(f, 126, 138)}}><Sheet f={f} /></div>
          </Stage>
        ) : null}
        {/* The file, then the drive in front of it: the file is drawn only left of the
            connector's mouth, so it disappears into the drive. */}
        {f >= 124 && f < P[0] + 2 ? (
          <AbsoluteFill style={{clipPath: `polygon(0 0, ${MOUTH}px 0, ${MOUTH}px 1080px, 0 1080px)`, opacity: 1 - fileOut}}>
            <div style={{position: 'absolute', left: cardCX - 150, top: 540 - 95, opacity: card * (1 - t01(slide, 0.9, 1)), transformOrigin: '100% 50%',
              transform: `scale(${lerp(1.15, 1, card) * sc})`}}><FileCard /></div>
          </AbsoluteFill>
        ) : null}
        {f >= 132 && f < P[0] + 2 ? (
          <div style={{position: 'absolute', left: DRIVE.x, top: DRIVE.y, opacity: Math.min(1, drive * 1.6) * (1 - fileOut), transform: `translateX(${(1 - drive) * 160}px)`}}><Usb led={ledOn} /></div>
        ) : null}
        {/* A shade behind the words on the left while the sheet is up. */}
        <AbsoluteFill style={{background: `linear-gradient(90deg, ${C.deep} 0%, rgba(8,17,12,0.82) 36%, rgba(8,17,12,0) 62%)`, opacity: 1 - t01(f, 120, 140)}} />
        <Title dark text="33 units." accent={['units.']} at={10} out={88} size={200} x={120} y={330} />
        <Title dark text="Every peso. Every tenant." at={40} out={88} size={60} x={128} y={560} />
        <Title dark text={'One spreadsheet.\nOne flash drive.'} accent={['drive.']} at={OPEN.one} out={P[0] - 8} size={110} x={120} y={360} width={1100} />

        {/* The problems. */}
        {P.map((_, i) => {
          const b = beat(i);
          if (!b.on) return null;
          const k = ORDER[i + 1];
          const [w, h] = BOX[k];
          const push = lerp(1, 1.05, t01(f, b.at, b.at + 60, (t) => t));
          return (
            <div key={k} style={{position: 'absolute', left: 1330 - w / 2, top: 540 - h / 2, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
              opacity: Math.min(1, b.inP * 1.8) * (1 - b.out), filter: b.inP < 0.6 || b.out > 0 ? `blur(${((1 - Math.min(1, b.inP)) * 12 + b.out * 14).toFixed(1)}px)` : undefined,
              transform: `translateY(${b.out * -140}px) scale(${lerp(0.7, 1, Math.min(1, b.inP)) * push * 1.3})`}}>
              <Prop k={k} f={f} at={b.at} />
            </div>
          );
        })}
        <Title dark text={'Duplicates,\nunnoticed.'} accent={['unnoticed.']} at={P[0]} out={P[1] - 8} size={120} x={120} y={380} width={800} />
        <Title dark text={'Rows left\nincomplete.'} accent={['incomplete.']} sub="402 of 937 with no anniversary date and no deposit." at={P[1]} out={P[2] - 8} size={120} x={120} y={340} width={800} subSize={28} />
        <Title dark text={'Repairs,\nlost in chat.'} accent={['chat.']} at={P[2]} out={P[3] - 8} size={120} x={120} y={380} width={800} />
        <Title dark text={'Tenants had\nto ask.'} accent={['ask.']} at={P[3]} out={P[4] - 8} size={120} x={120} y={380} width={800} />
        <Title dark text={'Inquiries,\neverywhere.'} accent={['everywhere.']} sub="Social media, texts, walk-ins." at={P[4]} out={OPEN.ring - 2} size={120} x={120} y={340} width={800} subSize={28} />

        {/* Nothing connected: the six on their ring, revealed by the pull-back; the links reach
            for each other, stop short, and break. Then the hive. */}
        {f >= OPEN.ring ? (
          <>
            {f < H + 30 ? (
              <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 0.9 * (1 - t01(f, H, H + 20))}}>
                {LINKS.map(({pts, i0, i1}, n) => {
                  const mid = (i0 + i1) / 2;
                  const s = reach * (1 - snap * 0.7) * 0.86;
                  return (
                    <g key={n} fill="none" stroke={snap > 0 ? C.coral : 'rgba(238,245,240,0.5)'} strokeWidth={2.5} strokeDasharray="10 8" strokeLinecap="round">
                      <polyline points={slice(pts, i0, i0 + (mid - i0) * s)} />
                      <polyline points={slice(pts, i1 - (i1 - mid) * s, i1)} />
                    </g>
                  );
                })}
              </svg>
            ) : null}
            {!fused ? ORDER.map((k, i) => {
              const [w, h] = BOX[k];
              const rp = ringScreen(k, i);
              const m = t01(f, H + i * 4, H + 44 + i * 4, easeInOut);
              const g = t01(f, H + 30 + i * 4, H + 84 + i * 4, easeInOut);
              const tg = axial(...TARGET[k]);
              const cx = lerp(rp.x, tg.x, g), cy = lerp(rp.y, tg.y, g);
              const bw = lerp(w * rp.s, HEX_W, m), bh = lerp(h * rp.s, HEX_H, m);
              const inner = rp.s * lerp(1, Math.min(HEX_W / (w * rp.s), HEX_H / (h * rp.s)) * 1.15, m);
              const pad = 200 * (1 - t01(m, 0, 0.5, easeOut));
              const Icon = ICON[k];
              if (cx + bw / 2 < -50 || cx - bw / 2 > 1970 || cy + bh / 2 < -50 || cy - bh / 2 > 1130) return null;
              return (
                <div key={k} style={{position: 'absolute', left: cx - bw / 2, top: cy - bh / 2, width: bw, height: bh}}>
                  <div style={{position: 'absolute', inset: 0, clipPath: m > 0 ? morphClip(m, pad) : undefined}}>
                    <div style={{position: 'absolute', left: bw / 2 - w / 2, top: bh / 2 - h / 2, width: w, height: h, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transform: `scale(${inner})`, opacity: 1 - t01(m, 0.35, 0.8)}}><Prop k={k} f={f} at={k === 'inquiries' ? P[4] : -200} /></div>
                    {m > 0 ? <div style={{position: 'absolute', inset: 0, background: SHADES[i], opacity: t01(m, 0.25, 0.75)}} /> : null}
                    {m > 0.5 ? (
                      <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: t01(m, 0.55, 0.95) * 0.92,
                        transform: `scale(${lerp(0.8, 1, t01(m, 0.55, 1))})`}}><Icon size={CELL_ICON} color="#fff" strokeWidth={1.8} /></div>
                    ) : null}
                  </div>
                </div>
              );
            }) : null}
            {/* The rest of the hive: twelve more cells gathering from the dark. */}
            {!fused ? RING2.map(([q, r], j) => {
              const t = axial(q, r);
              const ang = Math.atan2(t.y - 540, t.x - 960);
              const g = t01(f, H + 64 + j * 2, H + 100 + j * 2, easeInOut);
              if (g <= 0) return null;
              const x = lerp(t.x + Math.cos(ang) * 700, t.x, g), y = lerp(t.y + Math.sin(ang) * 420, t.y, g);
              return (
                <div key={j} style={{position: 'absolute', left: x - HEX_W / 2, top: y - HEX_H / 2, width: HEX_W, height: HEX_H,
                  opacity: Math.min(1, g * 2), transform: `rotate(${(1 - g) * 60}deg) scale(${lerp(0.4, 1, g)})`}}>
                  <div style={{position: 'absolute', inset: 0, clipPath: HEX_CLIP, background: SHADES[(j + 2) % 6]}} />
                </div>
              );
            }) : null}
            <Title dark text={'Nothing\nconnected.'} accent={['connected.']} accentColor={C.coral} at={OPEN.ring + 22} out={H - 4} size={120} x={110} y={420} width={1700} align="center" />

            {/* The centre cell arrives; the whole hive closes up into one piece and its outline
                straightens into the mark, whole on the brass hit. */}
            {f >= OPEN.centre ? (
              f < FUSE.m1 ? (
                <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible',
                  filter: glow > 0 ? `drop-shadow(0 0 ${30 * glow}px rgba(95,194,142,${0.6 * glow}))` : undefined}}>
                  {f < FUSE.m0 ? (
                    <>
                      {close > 0.8 ? <path d={outline(0)} fill={FUSE.green} opacity={t01(close, 0.8, 1)} /> : null}
                      {cells.map((c, n) => {
                        if (n > 0 && !fused) return null;
                        const col = mix(c.shade, FUSE.green, oneColour);
                        const s = n === 0 && !fused ? lerp(0.6, 1, centre) : 1;
                        const Icon = c.Icon;
                        const icon = CELL_ICON * lerp(1, 0.5, iconsOut);
                        return (
                          <g key={n} opacity={n === 0 ? Math.min(1, centre * 1.6) : 1}>
                            <polygon points={hexPoints(c.x, c.y, CELL_R * s)} fill={col} stroke={col} strokeWidth={1.6 * close} strokeLinejoin="round" />
                            {Icon && iconsOut < 1 ? <Icon x={c.x - icon / 2} y={c.y - icon / 2} width={icon} height={icon} color="#fff" strokeWidth={1.8} opacity={0.92 * (1 - iconsOut)} /> : null}
                          </g>
                        );
                      })}
                    </>
                  ) : <path d={outline(morph)} fill={hexCol} />}
                </svg>
              ) : (
                <div style={{position: 'absolute', left: 960 - markSize(MARK_R * give) / 2, top: 540 - markSize(MARK_R * give) / 2,
                  filter: glow > 0 ? `drop-shadow(0 0 ${30 * glow}px rgba(95,194,142,${0.6 * glow}))` : undefined}}>
                  <Mark size={markSize(MARK_R * give)} hex={hexCol} draw={t01(f, FUSE.m1 - 2, OPEN.len - 6, easeInOut)} />
                </div>
              )
            ) : null}
          </>
        ) : null}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---- The title ---------------------------------------------------------------------
// The light comes in through the mark (Video.tsx grows this scene as a hexagon from it). The
// mark steps left and the name wipes in beside it; "Demo" stands behind, enormous and faint.
// The mark stays where it is: the first chapter's green hexagon grows out of it there.
export const TITLE = {len: 180, lock: 14, demo: 26};
const LOCK_R = 112, NAME_W = 560, GAP = 44;
const LOCK_X = 960 - (2 * LOCK_R * 0.93 + GAP + NAME_W) / 2 + LOCK_R * 0.93;
const LOCK_Y = 500;
export const TITLE_LOCK = {x: LOCK_X, y: LOCK_Y, r: LOCK_R};
export const TitleCard: React.FC = () => {
  const f = useFrame();
  const lock = t01(f, TITLE.lock, TITLE.lock + 22, easeInOut);
  const r = lerp(MARK_R, LOCK_R, lock);
  const mx = lerp(960, LOCK_X, lock);
  const my = lerp(540, LOCK_Y, lock);
  const name = t01(f, TITLE.lock + 10, TITLE.lock + 34, expoOut);
  const demo = t01(f, TITLE.demo, TITLE.demo + 40, expoOut);
  const drift = lerp(60, -60, t01(f, 0, TITLE.len, (t) => t));
  return (
    <AbsoluteFill>
      <Bg mood="light" />
      <Honeycomb opacity={0.45} color="#cfe0d6" />
      {/* DEMO, behind everything, in outline. */}
      <AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', opacity: demo}}>
        <div style={{fontFamily: sora, fontWeight: 800, fontSize: 560, letterSpacing: '-0.06em', lineHeight: 1, color: 'transparent', WebkitTextStroke: `3px rgba(23,96,63,${0.2 * demo})`,
          transform: `translateX(${drift}px) scale(${lerp(1.18, 1, demo)})`, marginTop: 10}}>DEMO</div>
      </AbsoluteFill>
      <div style={{position: 'absolute', left: mx - markSize(r) / 2, top: my - markSize(r) / 2, filter: `drop-shadow(0 ${30}px 50px rgba(15,60,40,0.22))`}}>
        <Mark size={markSize(r)} />
      </div>
      {/* The name, wiped in from the mark. */}
      <div style={{position: 'absolute', left: LOCK_X + LOCK_R * 0.93 + GAP, top: LOCK_Y - 100, height: 200, width: NAME_W, overflow: 'hidden'}}>
        <div style={{fontFamily: sora, fontSize: 168, fontWeight: 700, letterSpacing: '-0.055em', lineHeight: '200px', color: C.ink, transform: `translateX(${(1 - name) * -NAME_W}px)`}}>Hivelet</div>
      </div>
    </AbsoluteFill>
  );
};
void jakarta;
