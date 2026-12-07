// The demo film, scene by scene from timeline.json. Every scene starts on a bar of the score
// (120 bpm, a bar is 60 frames at the scenes' 30 fps). How one gives way to the next:
//   chapter   a green hexagon grows over the end of a scene and opens onto the next
//   hex       the next scene grows as a hexagon from the middle (out of the mark, for the title)
//   rise      the next scene rises into place while the last sinks back
// A scene starts LEAD frames before its place on the timeline so it is already moving as it
// comes into view; `sceneStart` gives the frame its own clock starts on, for the cue list.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, getStaticFiles, staticFile} from 'remotion';
import {C} from './theme';
import {STEP, easeOut, lerp, t01, useFrame} from './anim';
import {CHAPTER, ChapterCard, coverR, exitStyle, hexClip} from './motion';
import {MARK_R, Open, TITLE_LOCK, TitleCard} from './scenes/Open';
import {Income, Overview, Rooms} from './scenes/Landlady';
import {Guests, Tenant} from './scenes/People';
import {End, Proof} from './scenes/Proof';
import {Cues} from './Sfx';
import tl from './timeline.json';

type Enter = 'none' | 'hex' | 'iris' | 'rise' | 'chapter';
const SCENES: Record<string, {C: React.FC; enter: Enter}> = {
  open: {C: Open, enter: 'none'},
  title: {C: TitleCard, enter: 'iris'},
  overview: {C: Overview, enter: 'chapter'},
  rooms: {C: Rooms, enter: 'rise'},
  income: {C: Income, enter: 'rise'},
  tenant: {C: Tenant, enter: 'chapter'},
  guests: {C: Guests, enter: 'chapter'},
  proof: {C: Proof, enter: 'hex'},
  end: {C: End, enter: 'hex'},
};
const CHAPTERS: Record<string, {text: string; accent: string[]}> = {
  'ch-landlady': {text: 'For the landlady.', accent: ['landlady.']},
  'ch-tenants': {text: 'For the tenants.', accent: ['tenants.']},
  'ch-guests': {text: 'For guests.', accent: ['guests.']},
};
const LEAD: Record<Enter, number> = {none: 0, hex: 16, iris: 14, rise: 14, chapter: CHAPTER.len - CHAPTER.open + 2};

export const TOTAL = tl.scenes.reduce((s, x) => s + x.frames, 0);
export const SLOTS = (() => {
  let at = 0;
  return tl.scenes.map((s) => { const slot = {...s, start: at}; at += s.frames; return slot; });
})();
// The frame (30 fps) on which a scene's own clock reads 0.
export const sceneStart = (id: string) => {
  const s = SLOTS.find((x) => x.id === id)!;
  const sc = SCENES[id];
  return sc ? s.start - LEAD[sc.enter] : s.start;
};

// A scene, entering and (when the next one rises over it) leaving.
const Shot: React.FC<{id: string; len: number; exitRise: boolean}> = ({id, len, exitRise}) => {
  const f = useFrame();
  const {C: Scene, enter} = SCENES[id];
  const lead = LEAD[enter];
  const p = lead > 0 ? t01(f, 0, lead, easeOut) : 1;
  let style: React.CSSProperties = {};
  if (enter === 'hex' && p < 1) style = {clipPath: hexClip(960, 540, coverR() * p)};
  if (enter === 'iris' && p < 1) style = {clipPath: hexClip(960, 540, lerp(MARK_R * 0.96, coverR(), t01(f, 0, lead, (t) => t * t)))};
  if (enter === 'rise' && p < 1) style = {transform: `translateY(${(1 - p) * 90}px) scale(${lerp(1.03, 1, p)})`, opacity: Math.min(1, p * 1.5), filter: `blur(${((1 - p) * 12).toFixed(1)}px)`};
  if (exitRise) style = {...style, ...exitStyle(t01(f, len - 14, len))};
  return <AbsoluteFill style={style}><Scene /></AbsoluteFill>;
};

const files = getStaticFiles().map((x) => x.name);
const track = files.includes('score.wav') ? 'score.wav' : null;

export const Video: React.FC = () => (
  <AbsoluteFill style={{background: C.deep}}>
    {SLOTS.map((s, i) => {
      if (CHAPTERS[s.id]) return null;
      const next = SLOTS[i + 1];
      const lead = LEAD[SCENES[s.id].enter];
      // Kept on screen until whatever follows has covered it.
      const tail = !next ? 0 : CHAPTERS[next.id] ? CHAPTER.cover + 2 : LEAD[SCENES[next.id].enter];
      const exitRise = !!next && !CHAPTERS[next.id] && SCENES[next.id].enter === 'rise';
      const from = s.start - lead;
      const len = s.frames + lead + tail;
      return (
        <Sequence key={s.id} name={s.id} from={Math.round(from * STEP)} durationInFrames={Math.round(len * STEP)}>
          <Shot id={s.id} len={len} exitRise={exitRise} />
          <Cues scene={s.id} />
        </Sequence>
      );
    })}
    {SLOTS.filter((s) => CHAPTERS[s.id]).map((s) => (
      <Sequence key={s.id} name={s.id} from={Math.round(s.start * STEP)} durationInFrames={Math.round(s.frames * STEP)}>
        <ChapterCard {...CHAPTERS[s.id]} from={s.id === 'ch-landlady' ? TITLE_LOCK : undefined} />
        <Cues scene={s.id} />
      </Sequence>
    ))}
    {track ? <Audio src={staticFile(track)} volume={0.5} /> : null}
  </AbsoluteFill>
);
