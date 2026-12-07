// check_center.mjs — tâm nét mực (actualBoundingBox) của mọi khối chữ căn giữa (tiêu đề, cờ, phụ đề, câu trả lời, ghi chú, outro, TTS, code) so với x=540 trên MỌI khung. Thoát != 0 nếu lệch > 1 px.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: 'nopen=1', gl: false });
const r = await page.evaluate(() => {
  const W = {}; let n = 0;
  for (let t = 0; t <= window.DUR; t += 0.05) { n++;
    for (const b of window.TEXTS(t) || []) { if (!['ttl', 'flag', 'sub', 'ans', 'note', 'ro', 'tts'].includes(b.grp) || b.x1 <= b.x0 || b.a < .95) continue;
      const d = (b.x0 + b.x1) / 2 - 540, w = W[b.grp] = W[b.grp] || { max: 0, at: 0, id: '', n: 0 }; w.n++; if (Math.abs(d) > Math.abs(w.max)) { w.max = d; w.at = t; w.id = b.id; } } }
  return { W, n };
});
let bad = 0; console.log('frames', r.n);
for (const [g, w] of Object.entries(r.W)) { console.log(`${g.padEnd(5)} lệch lớn nhất ${w.max.toFixed(2)} px (id ${w.id} @ ${w.at.toFixed(2)}s, ${w.n} mẫu)`); if (Math.abs(w.max) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
