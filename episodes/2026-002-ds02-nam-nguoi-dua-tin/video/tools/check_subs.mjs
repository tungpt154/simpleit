// Check: the subtitle chunks of each beat, joined, equal the voice-over text of that beat in vo.json (beat 13 is the red cartouche: TXT.closing_a + closing_b).
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const here = path.dirname(fileURLToPath(import.meta.url));
globalThis.fetch = async () => ({ json: async () => JSON.parse(fs.readFileSync(path.join(here, '..', 'vo.json'), 'utf8')) });
const { SUBS, TXT, BEAT } = await import('../story.js');
let bad = 0;
for (const n of Object.keys(BEAT)) {
  const got = n == 13 ? TXT.closing_a + ' ' + TXT.closing_b : SUBS.filter(s => s.beat == n).map(s => s.text).join(' ');
  const want = BEAT[n].text;
  if (got.replace(/\s+/g, ' ') !== want.replace(/\s+/g, ' ')) { bad++; console.log('MISMATCH beat', n, '\n  sub :', got, '\n  vo  :', want); }
}
console.log(bad ? bad + ' mismatches' : 'all 14 beats: on-screen text == voice-over text');
