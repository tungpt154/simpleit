// Print the subtitle cues (story.js SUBS, same intervals as on screen) as JSON for core/render/srt.py. story.js fetches vo.json, so read it from disk here.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
globalThis.fetch = async () => ({ json: async () => JSON.parse(fs.readFileSync(path.join(here, '..', 'vo.json'), 'utf8')) });
const { SUBS, Q, warp } = await import('../story.js');
const cues = SUBS.map(s => ({ t0: warp(s.t0), t1: warp(s.t1), text: s.text }));
// beat 13 is shown as the red closing cartouche (same words as the voice-over); the SRT carries it as one cue
cues.push({ t0: warp(67.36), t1: warp(72.16), text: 'Hệ thống không chậm vì người trong làng làm việc chậm. Nó chậm vì tất cả đều phải đi qua cùng một người.' });
process.stdout.write(JSON.stringify(cues));
