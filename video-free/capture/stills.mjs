// Stills of the film for checking, as one contact sheet: node capture/stills.mjs <from>-<to>/<step> [name]
// Frames are the film's own 30 fps frames (timeline.json), drawn at the rendered 60 fps.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import {mkdirSync, rmSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {readFileSync as readTl} from 'node:fs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SLOW = JSON.parse(readTl(join(root, 'src', 'timeline.json'), 'utf8')).slow ?? 1;
const [spec = '0-3900/150', name = 'stills'] = process.argv.slice(2);
const frames = spec.split(',').flatMap((part) => {
  const [range, step = '1'] = part.split('/');
  const [a, b = a] = range.split('-').map(Number);
  const out = [];
  for (let f = a; f <= b; f += Number(step)) out.push(f);
  return out;
});
const serveUrl = await bundle({entryPoint: join(root, 'src', 'index.ts')});
const composition = await selectComposition({serveUrl, id: 'HiveletDemo'});
const dir = join(root, 'out', 'stills-tmp');
rmSync(dir, {recursive: true, force: true});
mkdirSync(dir, {recursive: true});
let i = 0;
for (const f of frames) {
  await renderStill({composition, serveUrl, frame: Math.min(composition.durationInFrames - 1, Math.round(f * 2 * SLOW)), output: join(dir, `${String(i++).padStart(3, '0')}.png`), scale: 0.5});
}
const cols = Math.min(4, frames.length);
execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', join(dir, '%03d.png'), '-vf', `tile=${cols}x${Math.ceil(frames.length / cols)}:padding=4`, '-frames:v', '1', join(root, 'out', `${name}.png`)]);
console.log(`out/${name}.png: frames ${frames.join(' ')}`);
