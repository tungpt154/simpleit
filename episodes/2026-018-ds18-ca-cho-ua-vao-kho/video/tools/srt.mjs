// Print the subtitle cues (story.js SUBS, same intervals as on screen) as JSON for core/render/srt.py. story.js fetches vo.json, so read it from disk here.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
globalThis.fetch = async () => ({ json: async () => JSON.parse(fs.readFileSync(path.join(here, '..', 'vo.json'), 'utf8')) });
const { SUBS, Q, TXT, BEAT, CLOSING } = await import('../story.js');
const cues = SUBS.map(s => ({ t0: s.t0, t1: s.t1, text: s.text }));

cues.push({ t0: Q.closing[0], t1: Q.closingOff, text: CLOSING[0] + ' ' + CLOSING[1] + '\n' + CLOSING[2] });   // two lines for the SRT (the picture prints three)
cues.sort((a, b) => a.t0 - b.t0);
process.stdout.write(JSON.stringify(cues));
