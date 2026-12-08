// check_center.mjs — ALG-12: tâm NÉT MỰC (actualBoundingBox) của mọi khối đã khai ctr=540 (tiêu đề, nhãn, khung, thẻ phụ đề, dòng gộp, outro)
// so với x=540 trên MỌI khung (bước 0,05 s; khung đang lướt/chuyển bị bỏ qua). Chữ đang viết dở không đo. Thoát != 0 nếu lệch > 1 px.
import path from 'path'; import { fileURLToPath } from 'url';
const LIB = process.env.LIB || '/Users/tungpt/lemo-opuscar';
const { openDemo, closeServer } = await import(LIB + '/core/render/page.mjs');
const here = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const { browser, page } = await openDemo(here, { w: 1080, h: 1920, q: '', gl: false });
const r = await page.evaluate(() => {
  const W = {}; let n = 0, mv = 0;
  for (let t = 0; t <= window.DUR; t += 0.05) { if (window.MOVING(t)) { mv++; continue; } n++;
    for (const b of window.TEXTS(t) || []) { if (b.ctr !== 540 || b.x1 <= b.x0 || !b.done || b.x1 < 0 || b.x0 > 1080) continue;
      const d = (b.x0 + b.x1) / 2 - 540, w = W[b.grp] = W[b.grp] || { max: 0, at: 0, id: '', n: 0 }; w.n++; if (Math.abs(d) > Math.abs(w.max)) { w.max = d; w.at = t; w.id = b.id + ':' + b.text; } } }
  return { W, n, mv };
});
let bad = 0; console.log('frames', r.n, '(bỏ qua', r.mv, 'khung đang lướt)');
for (const [g, w] of Object.entries(r.W)) { console.log(`${g.padEnd(8)} lệch lớn nhất ${w.max.toFixed(2)} px (id ${w.id} @ ${w.at.toFixed(2)}s, ${w.n} mẫu)`); if (Math.abs(w.max) > 1.01) bad++; }
await browser.close(); closeServer(); process.exit(bad ? 1 : 0);
