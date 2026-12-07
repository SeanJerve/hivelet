// The old way's props, from the eighth cut's Act 1 (video/src/scenes/Act1.tsx): her spreadsheet,
// her workbook and the drive it lived on, the invoices, the incomplete rows, the repairs in a
// chat, a tenant asking what they owe, and inquiries from everywhere. Drawings only; the cold
// open (Open.tsx) moves them. Sample names and amounts; the facts are Chapter 4 and 5's.
import React from 'react';
import {Footprints} from 'lucide-react';
import {C, jakarta, sora} from '../theme';
import {gentle, lerp, pop, t01} from '../anim';
import {doneOf, typedOf} from '../typing.mjs';

const hand = "'Segoe Print', 'Comic Sans MS', cursive";
const mono = 'ui-monospace, Consolas, monospace';
// ---- The props ------------------------------------------------------------------

const COLS = ['Unit', 'Name', 'Rent for', 'Date paid', 'Invoice', 'Rent', 'Water', 'Garbage', 'Total'];
const WIDTHS = [90, 230, 150, 150, 120, 150, 120, 130, 150];
const NAMES = ['Andrea Villanueva', 'Paolo Dimayuga', 'Kristine Salcedo', 'Mark Lorenzo', 'Bea Magbanua', 'Joshua Ramirez', 'Ella Cordero', 'Carlo Buenaflor', 'Nicole Ong', 'Renzo Abrenica', 'Trisha Delos Santos', 'Miguel Santiago', 'Angela Pascual', 'Jerome Taduran'];
const UNITS = ['1a', '1b', '1c', '1d', '1e', '1f', '1g', '1h', '2a', '2b', '2c', '2d', '2e', '2f'];
const RENT = [4500, 4500, 4800, 4800, 4500, 4500, 4800, 4500, 6000, 4800, 4500, 4800, 4500, 4800];

// Two rents typed into the sheet as plain digits; Enter formats each and moves
// the selection down a row, as a spreadsheet does.
export const SHEET_ENTER = [Math.round(doneOf('sheet1') + 7), Math.round(doneOf('sheet2') + 7)];
const SHEET_ROWS: [number, 'sheet1' | 'sheet2', string][] = [[4, 'sheet1', '4,800.00'], [5, 'sheet2', '4,500.00']];

export const Sheet: React.FC<{f: number}> = ({f}) => {
  const sel = f < SHEET_ENTER[0] ? 4 : f < SHEET_ENTER[1] ? 5 : 6;
  const cell = (r: number) => {
    const i = SHEET_ROWS.findIndex(([row]) => row === r);
    if (i < 0) return null;
    const [, key, formatted] = SHEET_ROWS[i];
    const typed = typedOf(key, f);
    return {text: f >= SHEET_ENTER[i] ? formatted : typed, editing: f < SHEET_ENTER[i] && typed.length > 0};
  };
  return (
    <div style={{width: 1500, height: 880, borderRadius: 18, background: '#132119', border: '1px solid rgba(255,255,255,0.08)', overflow: 'hidden', fontFamily: mono, fontSize: 17,
      color: 'rgba(238,245,240,0.62)', boxShadow: '0 80px 160px rgba(0,0,0,0.55)'}}>
      <div style={{display: 'flex', height: 38, background: '#1a2b22', borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'rgba(238,245,240,0.35)', alignItems: 'center'}}>
        <div style={{width: 50}} />
        {WIDTHS.map((w, i) => <div key={i} style={{width: w, textAlign: 'center'}}>{String.fromCharCode(65 + i)}</div>)}
      </div>
      {Array.from({length: 18}, (_, r) => {
        const header = r === 0;
        const d = r - 1;
        const vals = header ? COLS : [UNITS[d % 14], NAMES[d % 14], `Sep ${(d % 27) + 1}`, `Sep ${(d % 27) + 1}`, `${5070 + d}`, (RENT[d % 14]).toLocaleString('en-US') + '.00', ['200.00', '400.00'][d % 2], '50.00', (RENT[d % 14] + [200, 400][d % 2] + 50).toLocaleString('en-US') + '.00'];
        const typedCell = header ? null : cell(r);
        return (
          <div key={r} style={{display: 'flex', height: 45, alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.05)', color: header ? C.glow : undefined, fontWeight: header ? 700 : 400}}>
            <div style={{width: 50, textAlign: 'center', color: 'rgba(238,245,240,0.3)', fontSize: 14}}>{r + 1}</div>
            {vals.map((v, i) => {
              const here = i === 5 && typedCell !== null;
              const selected = !header && i === 5 && r === sel;
              return (
                <div key={i} style={{width: WIDTHS[i], padding: '0 12px', boxSizing: 'border-box', textAlign: i >= 5 ? 'right' : 'left', whiteSpace: 'nowrap', overflow: 'hidden',
                  height: 45, lineHeight: '45px', outline: selected ? `2.5px solid ${C.glow}` : 'none', outlineOffset: -2, background: selected ? 'rgba(95,194,142,0.10)' : 'transparent',
                  color: here ? '#fff' : undefined}}>
                  {here ? (
                    <>{typedCell!.text}{typedCell!.editing ? <span style={{display: 'inline-block', width: 2, height: 20, marginLeft: 2, verticalAlign: -3, background: C.glow}} /> : null}</>
                  ) : v}
                </div>
              );
            })}
          </div>
        );
      })}
      <div style={{display: 'flex', gap: 2, padding: '0 50px', height: 40, alignItems: 'flex-end', background: '#1a2b22', fontFamily: jakarta, fontSize: 16}}>
        <span style={{padding: '8px 22px', background: '#132119', color: C.glow, fontWeight: 700, borderRadius: '8px 8px 0 0'}}>Monthly Income</span>
        <span style={{padding: '8px 22px', color: 'rgba(238,245,240,0.5)'}}>Monthly Expenses</span>
      </div>
    </div>
  );
};

// Her workbook as a file: a spreadsheet page with a folded corner and an XLSX
// band. CardFace is its content alone, so the sheet can morph into it.
export const XlsxIcon: React.FC<{size?: number}> = ({size = 58}) => (
  <svg width={size * 0.82} height={size} viewBox="0 0 48 58">
    <path d="M4 2 H32 L44 14 V54 a2 2 0 0 1 -2 2 H4 a2 2 0 0 1 -2 -2 V4 a2 2 0 0 1 2 -2 Z" fill="#e8f3ec" />
    <path d="M32 2 V12 a2 2 0 0 0 2 2 H44" fill="#b9d9c5" />
    {[20, 27, 34].map((y) => <rect key={y} x={9} y={y} width={28} height={4} rx={1} fill="#9cc7ad" />)}
    <rect x={0} y={40} width={36} height={13} rx={3} fill="#1d7a4c" />
    <text x={18} y={49.6} textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontWeight={800} fontSize={8.4} fill="#fff" letterSpacing={0.6}>XLSX</text>
  </svg>
);
export const CardFace: React.FC = () => (
  <div style={{width: 300, height: 190, padding: 24, boxSizing: 'border-box', fontFamily: jakarta, color: C.onNight}}>
    <XlsxIcon />
    <div style={{fontSize: 20, fontWeight: 700, marginTop: 12}}>Her workbook.xlsx</div>
    <div style={{fontSize: 15, color: C.onNightSoft, marginTop: 4}}>Monthly Income · Monthly Expenses</div>
  </div>
);
const CARD_BOX: React.CSSProperties = {width: 300, height: 190, borderRadius: 22, background: '#1d2d24', border: '1px solid rgba(255,255,255,0.1)', boxSizing: 'border-box',
  boxShadow: '0 30px 60px rgba(0,0,0,0.45)', overflow: 'hidden'};
export const FileCard: React.FC = () => <div style={CARD_BOX}><CardFace /></div>;

export const Usb: React.FC<{led: number}> = ({led}) => (
  <div style={{display: 'flex', alignItems: 'center'}}>
    <div style={{width: 84, height: 60, background: 'linear-gradient(180deg, #c9d1cc, #9aa59f)', borderRadius: '8px 0 0 8px', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 12, padding: '0 16px', boxSizing: 'border-box'}}>
      <div style={{height: 8, background: '#6f7a74', borderRadius: 2}} /><div style={{height: 8, background: '#6f7a74', borderRadius: 2}} />
    </div>
    <div style={{width: 300, height: 110, borderRadius: 22, background: 'linear-gradient(180deg, #33453b, #1c2a22)', boxShadow: '0 40px 80px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.12)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', boxSizing: 'border-box'}}>
      <span style={{fontFamily: jakarta, fontSize: 17, fontWeight: 700, letterSpacing: '0.22em', color: 'rgba(238,245,240,0.55)'}}>REMOVABLE</span>
      <span style={{width: 12, height: 12, borderRadius: 6, background: led > 0.5 ? C.amber : '#4a5a51', boxShadow: led > 0.5 ? `0 0 16px ${C.amber}` : 'none'}} />
    </div>
  </div>
);

export const Receipt: React.FC<{no: string; amt: string; unit: string; style?: React.CSSProperties; ring?: number}> = ({no, amt, unit, style, ring = 0}) => (
  <div style={{width: 340, height: 226, borderRadius: 14, background: '#f6f1e4', padding: 26, boxSizing: 'border-box', boxShadow: '0 30px 60px rgba(0,0,0,0.45)', position: 'relative', ...style}}>
    <div style={{fontFamily: jakarta, fontWeight: 700, fontSize: 15, letterSpacing: '0.14em', color: '#7c735f'}}>INVOICE</div>
    <div style={{fontFamily: hand, fontSize: 31, color: '#b3261e', marginTop: 10, position: 'relative', display: 'inline-block'}}>
      No. {no}
      {ring > 0 ? (
        <svg width={170} height={74} viewBox="0 0 170 74" style={{position: 'absolute', left: -18, top: -14}}>
          <ellipse cx={85} cy={37} rx={80} ry={32} fill="none" stroke={C.coral} strokeWidth={4} strokeDasharray={520} strokeDashoffset={520 * (1 - ring)} transform="rotate(-4 85 37)" />
        </svg>
      ) : null}
    </div>
    <div style={{fontFamily: hand, fontSize: 24, color: '#27466e', marginTop: 6}}>Unit {unit}</div>
    <div style={{fontFamily: hand, fontSize: 27, color: '#27466e', textAlign: 'right'}}>₱{amt}</div>
  </div>
);

// Her rows, with the anniversary and deposit hatched where nothing was recorded -
// the same hatching the app uses for a missing figure.
const MISSING = [0, 1, 3, 4, 6, 8];
export const Rows: React.FC<{f: number; at: number}> = ({f, at}) => {
  const ring = t01(f, at + 30, at + 64, gentle);
  return (
    <div style={{width: 760, borderRadius: 24, background: '#16241c', border: '1px solid rgba(255,255,255,0.08)', padding: '26px 30px', boxSizing: 'border-box', position: 'relative',
      boxShadow: '0 50px 100px rgba(0,0,0,0.5)', fontFamily: jakarta, color: C.onNight}}>
      <div style={{display: 'flex', fontSize: 15, color: C.onNightSoft, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.1)'}}>
        {['Unit', 'Rent for', 'Anniversary', 'Deposit'].map((h, i) => <div key={h} style={{width: [110, 190, 190, 190][i]}}>{h}</div>)}
      </div>
      {Array.from({length: 9}, (_, r) => {
        const miss = MISSING.includes(r);
        const show = t01(f, at + 8 + r * 3, at + 20 + r * 3);
        return (
          <div key={r} style={{display: 'flex', alignItems: 'center', height: 42, fontSize: 17, borderBottom: '1px solid rgba(255,255,255,0.05)'}}>
            <div style={{width: 110, fontWeight: 600}}>{UNITS[r]}</div>
            <div style={{width: 190, color: C.onNightSoft}}>Sep 2025</div>
            {[0, 1].map((c) => (
              <div key={c} style={{width: 190}}>
                {miss ? (
                  <div style={{width: 150, height: 20, borderRadius: 6, opacity: show, border: `1px solid ${C.amber}55`,
                    backgroundImage: `repeating-linear-gradient(135deg, ${C.amber}99 0 1.5px, transparent 1.5px 7px)`}} />
                ) : <span style={{color: C.onNightSoft}}>{c ? '₱4,500' : 'Mar 12'}</span>}
              </div>
            ))}
          </div>
        );
      })}
      <div style={{position: 'absolute', right: -60, top: -60, width: 150, height: 150, borderRadius: 75, background: '#0f1b15', boxShadow: '0 20px 40px rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: t01(f, at + 30, at + 36)}}>
        <svg width={150} height={150} viewBox="0 0 150 150" style={{position: 'absolute', transform: 'rotate(-90deg)'}}>
          <circle cx={75} cy={75} r={60} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth={12} />
          <circle cx={75} cy={75} r={60} fill="none" stroke={C.amber} strokeWidth={12} strokeLinecap="round" strokeDasharray={`${2 * Math.PI * 60 * 0.43 * ring} 999`} />
        </svg>
        <span style={{fontFamily: sora, fontWeight: 700, fontSize: 36, color: C.amber}}>{Math.max(1, Math.round(43 * ring))}%</span>
      </div>
    </div>
  );
};

export const Bubble: React.FC<{text: string; me?: boolean; p: number; size?: number}> = ({text, me, p, size = 24}) => (
  <div style={{alignSelf: me ? 'flex-end' : 'flex-start', maxWidth: 470, padding: '16px 22px', borderRadius: me ? '24px 24px 6px 24px' : '24px 24px 24px 6px',
    background: me ? C.brand : '#26352d', color: '#fff', fontFamily: jakarta, fontSize: size, lineHeight: 1.38,
    transform: `translateY(${(1 - p) * 16}px) scale(${lerp(0.85, 1, p)})`, transformOrigin: me ? 'right bottom' : 'left bottom', opacity: Math.min(1, p * 1.6)}}>{text}</div>
);

export const Chat: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{width: 660, borderRadius: 30, background: 'rgba(22,36,28,0.96)', border: '1px solid rgba(255,255,255,0.08)', padding: 30, boxSizing: 'border-box',
    display: 'flex', flexDirection: 'column', gap: 16, boxShadow: '0 50px 100px rgba(0,0,0,0.5)'}}>
    <div style={{fontFamily: jakarta, fontSize: 15, color: C.onNightSoft, marginBottom: 4}}>Messages</div>
    <Bubble text="Ma'am, the faucet in 2c is leaking." p={pop(f, at + 12)} />
    <Bubble text="Noted po, I'll check later." me p={pop(f, at + 28)} />
    <Bubble text="Good evening po, the light in 3e is flickering." p={pop(f, at + 44)} />
  </div>
);

export const Ask: React.FC<{f: number; at: number}> = ({f, at}) => {
  const dots = (k: number) => 0.35 + 0.65 * Math.max(0, Math.sin((f - at) / 4 - k * 0.9));
  return (
    <div style={{width: 600, display: 'flex', flexDirection: 'column', gap: 16}}>
      <Bubble text="Good morning po! How much is my bill this month?" p={pop(f, at + 10)} size={28} />
      <div style={{alignSelf: 'flex-end', display: 'flex', gap: 8, padding: '18px 22px', borderRadius: '24px 24px 6px 24px', background: C.brand, opacity: t01(f, at + 30, at + 40)}}>
        {[0, 1, 2].map((k) => <span key={k} style={{width: 11, height: 11, borderRadius: 6, background: '#fff', opacity: dots(k)}} />)}
      </div>
    </div>
  );
};

// Inquiries arriving three different ways, none of them kept in one place.
const FacebookLogo: React.FC<{size?: number}> = ({size = 26}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx={12} cy={12} r={12} fill="#1877F2" />
    <path d="M16.2 15.47 16.73 12H13.4V9.75c0-.95.47-1.87 1.96-1.87h1.51V4.93s-1.37-.23-2.68-.23c-2.74 0-4.53 1.66-4.53 4.66V12H6.61v3.47h3.05V24h3.74v-8.53h2.8Z" fill="#fff" />
  </svg>
);
const MessagesLogo: React.FC<{size?: number}> = ({size = 26}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs><linearGradient id="imsg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5BF675" /><stop offset="1" stopColor="#0CBD2A" /></linearGradient></defs>
    <rect width={24} height={24} rx={5.4} fill="url(#imsg)" />
    <path d="M12 5.2c-4.2 0-7.5 2.7-7.5 6.1 0 1.9 1.1 3.6 2.8 4.7-.1.9-.6 1.9-1.5 2.6 1.6 0 3-.6 3.9-1.4.7.2 1.5.3 2.3.3 4.2 0 7.5-2.7 7.5-6.1S16.2 5.2 12 5.2Z" fill="#fff" />
  </svg>
);
const Source: React.FC<{logo: React.ReactNode; label: string; children: React.ReactNode; p: number; rot: number; style?: React.CSSProperties}> = ({logo, label, children, p, rot, style}) => (
  <div style={{position: 'absolute', width: 380, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 40}px) rotate(${rot * p}deg) scale(${lerp(0.9, 1, p)})`, ...style}}>
    <div style={{display: 'inline-flex', alignItems: 'center', gap: 9, padding: '5px 14px 5px 6px', borderRadius: 999, background: 'rgba(255,255,255,0.08)', color: C.onNightSoft,
      fontFamily: jakarta, fontSize: 16, fontWeight: 600, marginBottom: 10}}>{logo}{label}</div>
    {children}
  </div>
);
// The in-person one: a visitor walks up to the landlady and asks. It is only
// spoken, so it leaves nothing behind to look up later.
// Timings inside the Inquiries prop, from its `at`: the visitor walks in over
// WALK..WALK+20, a foot landing at +10 and +20; the question at SAY, her answer at REPLY.
export const IN_PERSON = {card: 38, walk: 40, say: 64, reply: 78};
const Person: React.FC<{x: number; y?: number; face: 1 | -1; skin: string; hair: string; top: string; kind: 'visitor' | 'landlady'}> = ({x, y = 0, face, skin, hair, top, kind}) => (
  <g transform={`translate(${x} ${y}) scale(${face} 1)`}>
    <rect x={-13} y={176} width={26} height={32} rx={6} fill={skin} />
    <path d="M -80 272 V 242 Q -80 206 -44 204 H 44 Q 80 206 80 242 V 272 Z" fill={top} />
    {kind === 'visitor' ? (
      // A student's backpack strap over the near shoulder.
      <path d="M 40 205 Q 52 236 46 272" fill="none" stroke="#7a5234" strokeWidth={11} strokeLinecap="round" />
    ) : (
      // Her cardigan's opening.
      <path d="M -10 206 L 0 232 L 10 206" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth={4} strokeLinejoin="round" strokeLinecap="round" />
    )}
    {kind === 'landlady' ? <circle cx={-30} cy={112} r={18} fill={hair} /> : null}
    <circle cx={4} cy={148} r={37} fill={skin} />
    {kind === 'visitor'
      ? <path d="M -34 166 Q -44 118 -6 110 Q 36 102 42 140 Q 20 128 -2 132 Q -18 136 -20 166 Z" fill={hair} />
      : <path d="M -34 184 Q -48 126 -8 110 Q 34 98 42 138 Q 18 124 -4 130 Q -18 150 -14 186 Z" fill={hair} />}
    <circle cx={25} cy={148} r={3.4} fill="#1a1411" />
  </g>
);
const Said: React.FC<{text: string; p: number; left: number; top: number; tail: number; her?: boolean}> = ({text, p, left, top, tail, her}) => (
  <div style={{position: 'absolute', left, top, opacity: Math.min(1, p * 1.6), transform: `translateY(${(1 - p) * 12}px) scale(${lerp(0.8, 1, p)})`, transformOrigin: `${tail}px 100%`}}>
    <div style={{position: 'relative', padding: '11px 17px', borderRadius: 20, background: her ? C.brand : C.onNight, color: her ? '#fff' : C.ink,
      fontFamily: jakarta, fontSize: 20, fontWeight: 500, whiteSpace: 'nowrap', boxShadow: '0 14px 30px rgba(0,0,0,0.35)'}}>
      {text}
      <span style={{position: 'absolute', left: tail - 7, bottom: -6, width: 14, height: 14, background: her ? C.brand : C.onNight, transform: 'rotate(45deg)', borderRadius: 2}} />
    </div>
  </div>
);
export const InPerson: React.FC<{f: number; at: number}> = ({f, at}) => {
  const walk = t01(f, at + IN_PERSON.walk, at + IN_PERSON.walk + 20, (t) => t);
  const eased = 1 - Math.pow(1 - walk, 1.6);
  const bob = -9 * Math.abs(Math.sin(Math.PI * 2 * walk));
  return (
    <div style={{position: 'relative', width: 470, height: 272, borderRadius: 24, overflow: 'hidden', background: '#1d2d24', border: '1px solid rgba(255,255,255,0.08)',
      boxShadow: '0 30px 60px rgba(0,0,0,0.45)'}}>
      <svg width={470} height={272} viewBox="0 0 470 272" style={{position: 'absolute', inset: 0}}>
        <Person x={342} y={16} face={-1} kind="landlady" skin="#b3774d" hair="#1c1512" top={C.brandBright} />
        <Person x={lerp(-110, 128, eased)} y={16 + bob} face={1} kind="visitor" skin="#c68a5c" hair="#2a211c" top="#e7dcc6" />
      </svg>
      <Said text="Any vacant room po?" p={pop(f, at + IN_PERSON.say)} left={18} top={14} tail={112} />
      <Said text="Yes! Come back later." her p={pop(f, at + IN_PERSON.reply)} left={214} top={64} tail={124} />
    </div>
  );
};

export const Inquiries: React.FC<{f: number; at: number}> = ({f, at}) => (
  <div style={{position: 'relative', width: 720, height: 560}}>
    <Source logo={<FacebookLogo />} label="Facebook" p={pop(f, at + 10)} rot={-3} style={{left: 0, top: 0}}>
      <div style={{borderRadius: 18, background: '#26352d', padding: '16px 18px', display: 'flex', gap: 12, fontFamily: jakarta, color: '#fff', boxShadow: '0 30px 60px rgba(0,0,0,0.4)'}}>
        <span style={{width: 40, height: 40, borderRadius: 20, background: C.brandBright, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 15}}>KO</span>
        <div><div style={{fontSize: 15, fontWeight: 700}}>Kaye O.</div><div style={{fontSize: 20, marginTop: 2}}>Is this still available?</div></div>
      </div>
    </Source>
    <Source logo={<MessagesLogo />} label="Text" p={pop(f, at + 24)} rot={2} style={{left: 340, top: 118}}>
      <div style={{borderRadius: '22px 22px 22px 6px', background: '#26352d', padding: '16px 20px', fontFamily: jakarta, color: '#fff', fontSize: 21, boxShadow: '0 30px 60px rgba(0,0,0,0.4)'}}>Hi po, how much is a studio?</div>
    </Source>
    <Source logo={<span style={{width: 26, height: 26, borderRadius: 13, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Footprints size={15} /></span>} label="In person" p={pop(f, at + IN_PERSON.card)} rot={-2} style={{left: 24, top: 236, width: 470}}>
      <InPerson f={f} at={at} />
    </Source>
  </div>
);

// Blend two #rrggbb colours.
