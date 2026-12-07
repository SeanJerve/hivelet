// The demo film's own motion language. fx.tsx and ui/ are the eighth cut's kit, kept so the
// app's screens stay exactly as rebuilt from the Vue source; this file is what makes the edit
// its own: headlines that land large and then tuck into a corner, a hexagon (the cell in the
// mark) as the shutter between chapters and acts, and app screens that sit back while a
// headline lands and come forward once it has.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, H, W, jakarta, sora} from './theme';
import {easeIn, easeInOut, expoOut, lerp, pop, t01, useFrame} from './anim';
import {Honeycomb} from './fx';

// A regular hexagon, pointy at the top like the mark.
export const hexPts = (cx: number, cy: number, r: number) => Array.from({length: 6}, (_, k) => {
  const a = (Math.PI / 180) * (60 * k - 90);
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as const;
});
// Everything inside the hexagon.
export const hexClip = (cx: number, cy: number, r: number) =>
  `polygon(${hexPts(cx, cy, Math.max(0.01, r)).map(([x, y]) => `${x.toFixed(1)}px ${y.toFixed(1)}px`).join(', ')})`;
// Everything outside it: the frame with a hexagonal hole.
export const hexHole = (cx: number, cy: number, r: number) => {
  const p = hexPts(cx, cy, Math.max(0.01, r)).map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  return `path(evenodd, "M-10 -10 H${W + 10} V${H + 10} H-10 Z ${p} Z")`;
};
// The radius at which a hexagon centred at (cx, cy) covers the frame.
export const coverR = (cx = 960, cy = 540) => {
  const dx = Math.max(cx, W - cx), dy = Math.max(cy, H - cy);
  return Math.hypot(dx, dy) / Math.cos(Math.PI / 6) + 40;
};

// A headline that lands large, holds, then tucks into its corner (`dockAt`) while the app comes
// forward; or (`docked`) one that arrives straight in the corner, after the last one has left.
// Words rise from behind their own masks and leave the same way, fast, so no half-word is held.
export type Dock = {x: number; y: number; size: number};
export const DOCK_TL: Dock = {x: 96, y: 74, size: 66};
export const Title: React.FC<{
  text: string; accent?: string[]; at: number; out?: number; dockAt?: number; docked?: boolean; sub?: string; dark?: boolean;
  size?: number; x?: number; y?: number; dock?: Dock; align?: 'left' | 'center'; width?: number; subSize?: number; accentColor?: string;
}> = ({text, accent = [], at, out, dockAt, docked, sub, dark, size = 150, x = 120, y = 330, dock = DOCK_TL, align = 'left', width = 1700, subSize = 30, accentColor}) => {
  const f = useFrame();
  const landed = docked ? dock.size : size;
  const d = docked ? 1 : dockAt === undefined ? 0 : t01(f, dockAt, dockAt + 22, easeInOut);
  const k = lerp(1, dock.size / landed, d);
  const px = docked ? dock.x : lerp(x, dock.x, d), py = docked ? dock.y : lerp(y, dock.y, d);
  const bare = (w: string) => w.replace(/[.,!?]/g, '');
  const acc = accent.map(bare);
  let n = 0;
  const sp = t01(f, at + 12, at + 28);
  const se = out === undefined ? 0 : t01(f, out - 2, out + 6);
  // A sub line keeps its own size when the headline tucks away (it is scaled back up).
  const subK = docked ? 1 : 1 / k;
  if (f < at - 1 || (out !== undefined && f > out + 20)) return null;
  return (
    <div style={{position: 'absolute', left: px, top: py, width, transformOrigin: '0 0', transform: `scale(${k})`, textAlign: align, pointerEvents: 'none'}}>
      <div style={{fontFamily: sora, fontSize: landed, fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.05em', color: dark ? '#ffffff' : C.ink}}>
        {text.split('\n').map((line, li) => (
          <div key={li}>
            {line.split(' ').map((w, i, arr) => {
              const m = n++;
              const p = pop(f, at + m * 2.5, {damping: 18, stiffness: 120});
              const e = out === undefined ? 0 : t01(f, out + m * 0.8, out + m * 0.8 + 7, easeIn);
              return (
                <React.Fragment key={i}>
                  <span style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'top', padding: '0.08em 0.04em 0.2em', margin: '-0.08em -0.04em -0.2em'}}>
                    <span style={{display: 'inline-block', whiteSpace: 'nowrap', transformOrigin: '0 100%',
                      transform: `translateY(${(1 - Math.min(p, 1.04)) * 115 - e * 125}%) scale(${lerp(1.12, 1, Math.min(1, p))})`,
                      color: acc.includes(bare(w)) ? (accentColor ?? (dark ? C.glow : C.brandBright)) : undefined}}>{w}</span>
                  </span>
                  {i < arr.length - 1 ? ' ' : null}
                </React.Fragment>
              );
            })}
          </div>
        ))}
      </div>
      {sub ? (
        <div style={{fontFamily: jakarta, fontSize: subSize, fontWeight: 500, lineHeight: 1.45, color: dark ? C.onNightSoft : C.inkSoft, marginTop: 20 * subK,
          transformOrigin: '0 0', transform: `scale(${subK}) translateY(${(1 - sp) * 14}px)`, opacity: sp * (1 - se), whiteSpace: 'nowrap'}}>{sub}</div>
      ) : null}
    </div>
  );
};

// The app's layer: set back and softened while a headline lands (`front` 0), forward and larger
// once it has tucked away (`front` 1), and moved left so the app sits nearer the middle.
export const Flow: React.FC<{front: number; shift?: number; s?: number; children: React.ReactNode}> = ({front, shift = 150, s = 1.1, children}) => {
  const k = lerp(0.9, s, front);
  return (
    <AbsoluteFill style={{transformOrigin: '1340px 560px', transform: `translateX(${lerp(80, -shift, front)}px) scale(${k})`,
      filter: front < 0.995 ? `blur(${((1 - front) * 9).toFixed(2)}px)` : undefined, opacity: lerp(0.45, 1, front)}}>
      {children}
    </AbsoluteFill>
  );
};
export const frontAt = (f: number, dockAt: number) => t01(f, dockAt - 2, dockAt + 24, easeInOut);

// A chapter: a green hexagon grows over the end of the last scene, the chapter's words land in
// white, and the hexagon opens from its middle onto the next scene.
export const CHAPTER = {len: 60, cover: 14, open: 42};
const GREEN = `radial-gradient(ellipse 80% 90% at 50% 45%, #1f7a50 0%, ${C.brand} 45%, ${C.brandStrong} 100%)`;
export const ChapterCard: React.FC<{text: string; accent: string[]; from?: {x: number; y: number; r: number}}> = ({text, accent, from = {x: 960, y: 540, r: 0}}) => {
  const f = useFrame();
  const R = coverR();
  const grow = t01(f, 0, CHAPTER.cover, expoOut);
  const open = t01(f, CHAPTER.open, CHAPTER.len, easeIn);
  const clip = open > 0 ? hexHole(960, 540, open * R) : hexClip(lerp(from.x, 960, grow), lerp(from.y, 540, grow), lerp(from.r, R, grow));
  return (
    <AbsoluteFill style={{clipPath: clip}}>
      <AbsoluteFill style={{background: GREEN}}><Honeycomb opacity={0.07} /></AbsoluteFill>
      <Title text={text} accent={accent} at={6} out={CHAPTER.open - 6} dark size={150} x={110} y={465} width={1700} align="center" />
    </AbsoluteFill>
  );
};

// A scene entering: rising into place over the last one (`rise`), or growing as a hexagon from
// the middle (`hex`). `p` is 0 to 1.
export const enterStyle = (kind: 'rise' | 'hex' | 'none', p: number): React.CSSProperties => {
  if (kind === 'none' || p >= 1) return {};
  if (kind === 'hex') return {clipPath: hexClip(960, 540, coverR() * p)};
  return {transform: `translateY(${(1 - p) * 70}px) scale(${lerp(1.04, 1, p)})`, opacity: Math.min(1, p * 1.4), filter: p < 0.9 ? `blur(${((1 - p) * 10).toFixed(2)}px)` : undefined};
};
// The scene being left behind a rising one: it sinks back and dims.
export const exitStyle = (p: number): React.CSSProperties =>
  p <= 0 ? {} : {transform: `scale(${lerp(1, 0.94, p)}) translateY(${-p * 30}px)`, filter: `blur(${(p * 8).toFixed(2)}px) brightness(${lerp(1, 0.97, p)})`};

// A big number counting up in place, never shown as zero: it appears on its first value.
export const Counter: React.FC<{to: number; at: number; dur?: number; decimals?: number; style?: React.CSSProperties}> = ({to, at, dur = 36, decimals = 0, style}) => {
  const f = useFrame();
  const p = t01(f, at, at + dur, expoOut);
  const v = to * p;
  const shown = decimals ? v.toFixed(decimals) : Math.max(1, Math.round(v)).toLocaleString('en-US');
  return <span style={{fontVariantNumeric: 'tabular-nums', opacity: f >= at ? 1 : 0, ...style}}>{shown}</span>;
};
