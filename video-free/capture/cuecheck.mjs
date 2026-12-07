// A still at every cue of the scenes named (all non-typing cues by default), labelled with what
// should be landing, sliding or arriving in it: node capture/cuecheck.mjs open,title,proof,end
// Read every still: the thing named under it must be moving or arriving in that frame.
import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import {mkdirSync, readFileSync, rmSync, writeFileSync} from 'node:fs';
import {join, dirname} from 'node:path';
import {fileURLToPath, pathToFileURL} from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const tl = JSON.parse(readFileSync(join(root, 'src', 'timeline.json'), 'utf8'));
const {CUES} = await import(pathToFileURL(join(root, 'src', 'cues.mjs')).href);
// Video.tsx LEAD: how long before its slot each scene starts.
const LEAD = {open: 0, title: 14, overview: 20, rooms: 14, income: 14, tenant: 20, guests: 20, proof: 16, end: 16};
const start = {};
let at = 0;
for (const s of tl.scenes) { start[s.id] = at - (LEAD[s.id] ?? 0); at += s.frames; }
const want = (process.argv[2] ?? Object.keys(CUES).join(',')).split(',');
const list = want.flatMap((id) => (CUES[id] ?? []).filter(([, n]) => !/^key\d/.test(n)).map(([t, n, v, what]) => ({id, f: start[id] + t, n, what})));

const serveUrl = await bundle({entryPoint: join(root, 'src', 'index.ts')});
const composition = await selectComposition({serveUrl, id: 'HiveletDemo'});
const dir = join(root, 'out', 'cues-tmp');
rmSync(dir, {recursive: true, force: true});
mkdirSync(dir, {recursive: true});
const font = 'C\\:/Windows/Fonts/arial.ttf';
let i = 0;
for (const c of list) {
  const raw = join(dir, `raw.png`);
  await renderStill({composition, serveUrl, frame: Math.round(c.f * 2), output: raw, scale: 0.4});
  const txt = join(dir, `t${i}.txt`);
  writeFileSync(txt, `${c.id} ${c.f}: ${c.n} - ${c.what}`.replace(/%/g, ' percent').slice(0, 95));
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', raw, '-vf', `pad=iw:ih+34:0:0:black,drawtext=fontfile='${font}':textfile='${txt.replace(/\\/g, '/').replace(':', '\\:')}':x=8:y=h-26:fontsize=15:fontcolor=white`, join(dir, `${String(i).padStart(3, '0')}.png`)]);
  i++;
}
const per = 16;
for (let s = 0; s * per < list.length; s++) {
  const n = Math.min(per, list.length - s * per);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-start_number', String(s * per), '-framerate', '1', '-i', join(dir, '%03d.png'), '-frames:v', '1', '-vf', `tile=4x${Math.ceil(n / 4)}:padding=4`, join(root, 'out', `cues-${s + 1}.png`)]);
}
console.log(`${list.length} cues in out/cues-*.png`);
