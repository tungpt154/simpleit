// check_center.mjs — tâm nét mực (actualBoundingBox) của mọi khối chữ căn giữa (cờ, tiêu đề, ô đọc, thẻ, phụ đề) so với x=540 trên MỌI khung.
// Chạy: node tools/check_center.mjs   (thoát != 0 nếu lệch > 1 px). Phần tử trong beamWrite lấy theo advance (xấp xỉ ink ±1 px).
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const W = {}; let n = 0;
  for (let t = 0; t <= window.DUR; t += 0.05) { window.render(t); n++;
    for (const b of window.TEXTS(t) || []) { if (!['flag', 'sub', 'ro', 'ttl', 'card'].includes(b.grp) || b.x1 <= b.x0) continue;
      const d = (b.x0 + b.x1) / 2 - 540; const w = W[b.grp] = W[b.grp] || { max: 0, at: 0, id: '' }; if (Math.abs(d) > Math.abs(w.max)) { w.max = d; w.at = t; w.id = b.id; } } }
  return { W, n };
});
let bad = 0; console.log('frames', r.n);
for (const [g, w] of Object.entries(r.W)) { console.log(`${g.padEnd(5)} lệch lớn nhất ${w.max.toFixed(2)} px (id ${w.id} @ ${w.at.toFixed(2)}s)`); if (Math.abs(w.max) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
