import React from 'react';
import {Audio, Sequence, staticFile} from 'remotion';
import {CUES} from './cues.mjs';
import {STEP} from './anim';

// One sound at one frame of the scene it belongs to (the scene's own 30 fps clock, placed at the
// rendered rate). The files are made by capture/sfx.mjs; the list is cues.mjs.
export const Sfx: React.FC<{at: number; name: string; vol?: number}> = ({at, name, vol = 0.3}) => (
  <Sequence from={Math.max(0, Math.round(at * STEP))} durationInFrames={Math.round(100 * STEP)} name={`sfx ${name}`} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={Math.min(1, vol * 0.85)} />
  </Sequence>
);
const LIST = CUES as unknown as Record<string, [number, string, number, string][]>;
export const Cues: React.FC<{scene: string}> = ({scene}) => (
  <>{(LIST[scene] ?? []).map(([at, name, vol], i) => <Sfx key={`${scene}-${i}`} at={at} name={name} vol={vol} />)}</>
);
