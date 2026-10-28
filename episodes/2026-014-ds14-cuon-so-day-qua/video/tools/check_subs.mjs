// Check: the subtitle chunks of each beat, joined, equal the voice-over text of that beat in vo.json (beat 13 is the red cartouche: TXT.closing_line = its four lines joined).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
globalThis.fetch = async () => ({ json: async () => JSON.parse(fs.readFileSync(path.join(here, '..', 'vo.json'), 'utf8')) });
const { SUBS, TXT, BEAT } = await import('../story.js');
let bad = 0;
for (const n of Object.keys(BEAT)) {
  const got = n == 13 ? TXT.closing.join(' ') : SUBS.filter(s => s.beat == n).map(s => s.text).join(' ');
  const want = BEAT[n].text;
  if (got.replace(/\s+/g, ' ') !== want.replace(/\s+/g, ' ')) { bad++; console.log('MISMATCH beat', n, '\n  sub :', got, '\n  vo  :', want); }
}
if (TXT.closing_line !== BEAT[13].text) { bad++; console.log('MISMATCH closing_line'); }
if (TXT.outro_line !== BEAT[15].text) { bad++; console.log('MISMATCH outro_line'); }
const long = SUBS.filter(s => s.text.length > 66); long.forEach(s => console.log('TOO LONG', s.id, s.text.length));
console.log(bad || long.length ? bad + ' mismatches' : 'all 15 beats: on-screen text == voice-over text; every chunk <= 66 characters');
