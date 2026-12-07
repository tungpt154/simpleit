// check_center.mjs — ALG-10: tâm NÉT MỰC (actualBoundingBox) của mọi khối chữ/khung đã khai ctr=540 (tiêu đề, ô gộp, thẻ, phụ đề, outro, nhãn TTS, khung ô)
// so với x=540 trên MỌI khung (bước 0,05 s). Chữ đang gõ dở (tiền tố) không khai ctr nên không bị đo; chỉ chuỗi đủ. Thoát != 0 nếu lệch > 1 px.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const W = {}; let n = 0;
  for (let t = 0; t <= window.DUR; t += 0.05) { n++; if (window.MOVING && window.MOVING(t)) continue;
    for (const b of window.TEXTS(t) || []) { if (b.ctr !== 540 || b.x1 <= b.x0 || b.a < .95 || !b.done || b.y0 < 0 || b.y1 > 1920) continue;
      const kind = b.grp;
      const d = (b.x0 + b.x1) / 2 - 540, w = W[kind] = W[kind] || { max: 0, at: 0, id: '', n: 0 }; w.n++; if (Math.abs(d) > Math.abs(w.max)) { w.max = d; w.at = t; w.id = b.id + ':' + b.text; } } }
  return { W, n };
});
let bad = 0; console.log('frames', r.n);
for (const [g, w] of Object.entries(r.W)) { console.log(`${g.padEnd(6)} lệch lớn nhất ${w.max.toFixed(2)} px (id ${w.id} @ ${w.at.toFixed(2)}s, ${w.n} mẫu)`); if (Math.abs(w.max) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
