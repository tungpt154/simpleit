// The two disclaimers of the tail as their own cues, on screen at the same instant as the outro line (SRT allows overlapping cues; core/render/srt.py would cut them, so build.sh appends them).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
globalThis.fetch = async () => ({ json: async () => JSON.parse(fs.readFileSync(path.join(here, '..', 'vo.json'), 'utf8')) });
const { Q, TXT, DUR } = await import('../story.js');
process.stdout.write(JSON.stringify([{ t0: Q.subOutroOff + .04, t1: DUR - .06, text: TXT.disclaimer_fiction + '\n' + TXT.disclaimer_tts }]));
