// The results, one number a beat, each filling the frame as it counts, then the four together;
// and the end card. The study's own results (Chapter 4: Table 11E and Table 23A for the tests,
// Section 4.4.3 and Table 4-17 for the ratings). The ratings are the second round's, on the
// redesigned system: 4.84 from its users (the landlady, 10 tenants and 3 prospective tenants)
// and 4.90 from three IT evaluators, each on its own, never averaged. Nothing reads zero
// before it is counted: each number appears on its first value.
import React from 'react';
import {AbsoluteFill, Img, staticFile} from 'remotion';
import {C, GL, jakarta, sora} from '../theme';
import {easeIn, expoOut, lerp, pop, t01, useFrame} from '../anim';
import {Bg, Honeycomb} from '../fx';
import {Mark} from '../ui/Kit';
import {Title, hexClip} from '../motion';

// 7 Dec 2026 (Sean): the four on one page from the start, counting together, not one a beat.
export const PROOF = {land: 6, count: 22, foot: 104, len: 240};
type Stat = {big: (f: number) => React.ReactNode; label: string; sub: string};
const num = (f: number, from: number, to: number, dec = 0) => {
  const v = lerp(from, to, t01(f, PROOF.count, PROOF.count + 64, expoOut));
  return dec ? v.toFixed(dec) : Math.round(v).toLocaleString('en-US');
};
const STATS: Stat[] = [
  {big: (f) => num(f, 1, 937), label: 'income records', sub: 'carried over from her workbook'},
  {big: (f) => <>{num(f, 1, 82)}<span style={{opacity: 0.55, fontSize: '0.5em', letterSpacing: '-0.03em'}}>/83</span></>, label: 'tests passed',
    sub: '98.8%, none critical. The one failure was fixed and passed when re-tested.'},
  {big: (f) => num(f, 1, 4.84, 2), label: 'rated by its users', sub: 'the landlady, 10 tenants and 3 prospective tenants'},
  {big: (f) => num(f, 1, 4.9, 2), label: 'rated by IT evaluators', sub: 'three of them, on the live system'},
];

export const Proof: React.FC = () => {
  const f = useFrame();
  const foot = t01(f, PROOF.foot, PROOF.foot + 16);
  return (
    <AbsoluteFill>
      <Bg mood="green" />
      <Honeycomb opacity={0.06} />
      {STATS.map((s, i) => {
        const inP = pop(f, PROOF.land + i * 3, {damping: 20, stiffness: 110});
        return (
          <div key={s.label} style={{position: 'absolute', left: 240 + i * 480 - 230, top: 450 - 128 * 0.62, width: 460, textAlign: 'center', opacity: Math.min(1, inP * 1.6),
            transform: `translateY(${(1 - Math.min(1, inP)) * 50}px)`}}>
            <div style={{fontFamily: sora, fontWeight: 800, fontSize: 128, letterSpacing: '-0.06em', color: '#fff', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{s.big(f)}</div>
            <div style={{fontFamily: jakarta, fontWeight: 600, fontSize: 30, color: '#fff', marginTop: 22}}>{s.label}</div>
            <div style={{fontFamily: jakarta, fontSize: 22, lineHeight: 1.4, color: 'rgba(255,255,255,0.74)', marginTop: 8, marginLeft: 'auto', marginRight: 'auto', maxWidth: 400}}>{s.sub}</div>
          </div>
        );
      })}
      {[1, 2, 3].map((i) => (
        <div key={i} style={{position: 'absolute', left: i * 480, top: 330, width: 1, height: 300, background: 'rgba(255,255,255,0.2)', opacity: t01(f, PROOF.land, PROOF.land + 20)}} />
      ))}
      <Title dark text="Real records. Real results." accent={['results.']} at={PROOF.land} size={70} x={110} y={150} width={1700} align="center" />
      <div style={{position: 'absolute', left: 0, right: 0, top: 880, textAlign: 'center', fontFamily: jakarta, fontSize: 28, color: 'rgba(255,255,255,0.88)', opacity: foot,
        transform: `translateY(${(1 - foot) * 14}px)`}}>
        Both ratings out of 5: <b style={{color: C.amber, fontWeight: 700}}>Very High Quality</b> on ISO/IEC 25010.
      </div>
    </AbsoluteFill>
  );
};

// The end card, back in the light: the boarding house in a hexagon, the mark and the name, the
// one sentence, the address, and the team.
export const END = {len: 240};
export const End: React.FC = () => {
  const f = useFrame();
  const photo = t01(f, 0, 40, expoOut);
  const lock = t01(f, 18, 44, expoOut);
  const name = t01(f, 30, 56, expoOut);
  const team = t01(f, 84, 108);
  const R = lerp(300, 330, t01(f, 0, END.len, (t) => t));
  return (
    <AbsoluteFill>
      <Bg mood="light" />
      <Honeycomb opacity={0.4} color="#cfe0d6" />
      <AbsoluteFill style={{clipPath: hexClip(1420, 500, R * photo), opacity: 0.9}}>
        <Img src={staticFile('fe-galang-building.webp')} style={{position: 'absolute', left: 1420 - 340, top: 500 - 340, width: 680, height: 680, objectFit: 'cover',
          transform: `scale(${lerp(1.12, 1, photo)})`}} />
      </AbsoluteFill>
      <div style={{position: 'absolute', left: 140, top: 300, display: 'flex', alignItems: 'center', gap: 34}}>
        <div style={{transform: `scale(${lerp(0.6, 1, lock)})`, opacity: Math.min(1, lock * 1.5), filter: 'drop-shadow(0 24px 40px rgba(15,60,40,0.22))'}}><Mark size={150} /></div>
        <div style={{overflow: 'hidden', height: 170}}>
          <div style={{fontFamily: sora, fontSize: 150, fontWeight: 700, letterSpacing: '-0.055em', lineHeight: '170px', color: C.ink, transform: `translateY(${(1 - name) * 100}%)`}}>Hivelet</div>
        </div>
      </div>
      <div style={{position: 'absolute', left: 146, top: 510, width: 820, fontFamily: jakarta, fontSize: 36, lineHeight: 1.4, color: C.inkSoft, opacity: t01(f, 50, 70), transform: `translateY(${(1 - t01(f, 50, 74, expoOut)) * 18}px)`}}>
        One connected system for the<br /><b style={{color: C.ink}}>Fe Galang Da Silva Boarding House.</b>
      </div>
      <div style={{position: 'absolute', left: 146, top: 640, fontFamily: jakarta, fontWeight: 700, fontSize: 30, color: C.brand, opacity: t01(f, 66, 84)}}>hivelet.vercel.app</div>
      <div style={{position: 'absolute', left: 146, bottom: 96, opacity: team, transform: `translateY(${(1 - team) * 20}px)`}}>
        <div style={{fontFamily: jakarta, fontSize: 22, color: GL.inkFaint}}>Group 4 · Bicol University · IT 124 Capstone Project 2</div>
        <div style={{display: 'flex', gap: 44, marginTop: 14, fontFamily: sora, fontWeight: 600, fontSize: 32, color: C.ink, letterSpacing: '-0.02em'}}>
          {['Lloyd', 'Sean', 'Eljohn', 'Vince', 'Kiel'].map((n, i) => <span key={n} style={{opacity: t01(f, 90 + i * 4, 104 + i * 4)}}>{n}</span>)}
        </div>
      </div>
      <AbsoluteFill style={{background: '#000', opacity: t01(f, END.len - 16, END.len)}} />
    </AbsoluteFill>
  );
};
void easeIn;
